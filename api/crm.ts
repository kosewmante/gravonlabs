interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(data: unknown): void;
  setHeader(name: string, value: string): void;
}

interface CrmBody {
  kind?: string;
  email?: string;
  name?: string;
  role?: string;
  subject?: string;
  message?: string;
  sourceTag?: string;
  resourceSlug?: string;
  page?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}

interface HubSpotContactResponse {
  id?: string;
}

interface HubSpotSearchResponse {
  results?: Array<{ id?: string }>;
}

interface HubSpotErrorBody {
  message?: string;
}

const HUBSPOT_API = 'https://api.hubapi.com';
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

async function readHubSpotError(res: Response): Promise<{ status: number; message: string }> {
  let message = res.statusText || 'HubSpot API error';
  try {
    const text = await res.text();
    if (text) {
      try {
        const data = JSON.parse(text) as HubSpotErrorBody;
        if (typeof data?.message === 'string' && data.message.trim()) {
          message = data.message.trim();
        } else {
          message = text.slice(0, 300);
        }
      } catch {
        message = text.slice(0, 300);
      }
    }
  } catch {
    // Fall back to statusText.
  }
  return { status: res.status, message };
}

function parseBody(raw: unknown): CrmBody | null {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as CrmBody) : null;
    } catch {
      return null;
    }
  }
  return typeof raw === 'object' ? (raw as CrmBody) : null;
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function splitName(fullName: string): { firstname?: string; lastname?: string } {
  const parts = fullName.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  if (parts.length === 1) return { firstname: parts[0] };
  return { firstname: parts[0], lastname: parts.slice(1).join(' ') };
}

function buildNoteBody(body: CrmBody, kind: string): string {
  const kindLabel =
    kind === 'contact'
      ? 'Contact Enquiry'
      : kind === 'workshop'
        ? 'Workshop Registration'
        : 'Free Resource / Lead';

  const lines: string[] = [`GravonLabs Website — ${kindLabel}`];

  const entries: Array<[string, string]> = [
    ['Source', clean(body.sourceTag)],
    ['Role', clean(body.role)],
    ['Resource', clean(body.resourceSlug)],
    ['Subject', clean(body.subject)],
    ['Message', clean(body.message)],
    ['Page', clean(body.page)],
    ['Referrer', clean(body.referrer)],
    ['UTM Source', clean(body.utm_source)],
    ['UTM Medium', clean(body.utm_medium)],
    ['UTM Campaign', clean(body.utm_campaign)],
    ['UTM Content', clean(body.utm_content)],
  ];

  for (const [label, value] of entries) {
    if (value) {
      lines.push(`${label}: ${value}`);
    }
  }

  return lines.map((line) => escapeHtml(line)).join('<br>');
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const token = process.env.HUBSPOT_ACCESS_TOKEN?.trim().replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    res.status(200).json({ ok: true, skipped: true });
    return;
  }

  const body = parseBody(req.body);
  const email = clean(body?.email).toLowerCase();

  if (!body || !EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'A valid email address is required' });
    return;
  }

  const rawKind = clean(body.kind);
  const kind = rawKind === 'contact' || rawKind === 'workshop' ? rawKind : 'lead';
  const fullName = clean(body.name);
  const role = clean(body.role);
  const { firstname, lastname } = splitName(fullName);

  const profileProps: Record<string, string> = {};
  if (firstname) profileProps.firstname = firstname;
  if (lastname) profileProps.lastname = lastname;
  if (role) profileProps.jobtitle = role;

  const createProps: Record<string, string> = {
    email,
    ...profileProps,
    lifecyclestage: 'lead',
    hs_lead_status: 'NEW',
  };

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  let contactId: string | undefined;

  try {
    let createRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/contacts`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ properties: createProps }),
    });

    if (createRes.status === 400) {
      const firstErr = await readHubSpotError(createRes);
      console.error('[api/crm] create contact 400, retrying with minimal properties:', firstErr);
      createRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/contacts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ properties: { email, ...profileProps } }),
      });
    }

    if (createRes.ok) {
      const created = (await createRes.json()) as HubSpotContactResponse;
      contactId = created.id;
    } else if (createRes.status === 409) {
      const searchRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/contacts/search`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          filterGroups: [
            {
              filters: [{ propertyName: 'email', operator: 'EQ', value: email }],
            },
          ],
          limit: 1,
        }),
      });

      if (!searchRes.ok) {
        const err = await readHubSpotError(searchRes);
        console.error('[api/crm] search contact failed:', err);
        res.status(502).json({
          ok: false,
          error: 'Failed to look up existing HubSpot contact',
          hubspotStatus: err.status,
          hubspotMessage: err.message,
        });
        return;
      }

      const searchData = (await searchRes.json()) as HubSpotSearchResponse;
      contactId = searchData.results?.[0]?.id;

      if (contactId && Object.keys(profileProps).length > 0) {
        const updateRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/contacts/${encodeURIComponent(contactId)}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ properties: profileProps }),
        });

        if (!updateRes.ok) {
          const err = await readHubSpotError(updateRes);
          console.error('[api/crm] update contact failed:', err);
          res.status(502).json({
            ok: false,
            error: 'Failed to update existing HubSpot contact',
            hubspotStatus: err.status,
            hubspotMessage: err.message,
          });
          return;
        }
      }
    } else {
      const err = await readHubSpotError(createRes);
      console.error('[api/crm] create contact failed:', err);
      res.status(502).json({
        ok: false,
        error: 'Failed to create HubSpot contact',
        hubspotStatus: err.status,
        hubspotMessage: err.message,
      });
      return;
    }
  } catch (err) {
    console.error('[api/crm] HubSpot request threw:', err instanceof Error ? err.message : err);
    res.status(502).json({ ok: false, error: 'HubSpot request failed' });
    return;
  }

  let noteAdded = false;

  if (contactId) {
    try {
      const noteRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/notes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          properties: {
            hs_timestamp: new Date().toISOString(),
            hs_note_body: buildNoteBody(body, kind),
          },
          associations: [
            {
              to: { id: contactId },
              types: [
                {
                  associationCategory: 'HUBSPOT_DEFINED',
                  associationTypeId: 202,
                },
              ],
            },
          ],
        }),
      });
      if (!noteRes.ok) {
        const err = await readHubSpotError(noteRes);
        console.error('[api/crm] create note failed:', err);
      }
      noteAdded = noteRes.ok;
    } catch (err) {
      console.error('[api/crm] create note threw:', err instanceof Error ? err.message : err);
      noteAdded = false;
    }
  }

  res.status(200).json({ ok: true, contactId, noteAdded });
}
