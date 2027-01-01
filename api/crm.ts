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
const RESEND_API = 'https://api.resend.com/emails';
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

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

function formatUkTimestamp(): string {
  return `${new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Europe/London',
  }).format(new Date())} UK`;
}

async function readApiError(res: Response): Promise<{ status: number; message: string }> {
  let message = res.statusText || 'External API error';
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

function buildContactEmail(
  body: CrmBody,
  email: string,
  contactId?: string
): { subject: string; html: string; text: string } {
  const fullName = clean(body.name);
  const { firstname } = splitName(fullName);
  const displayName = fullName || email;
  const enquirySubject = clean(body.subject) || 'Project enquiry — GravonLabs';
  const message = clean(body.message) || '(No message provided)';
  const page = clean(body.page) || '/';
  const referrer = clean(body.referrer);
  const utmSource = clean(body.utm_source);
  const utmCampaign = clean(body.utm_campaign);
  const received = formatUkTimestamp();

  const subject = `New GravonLabs Enquiry: ${enquirySubject} — ${displayName}`;
  const replyHref = escapeHtml(
    `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${enquirySubject}`)}`
  );
  const replyLabel = firstname ? `Reply to ${escapeHtml(firstname)}` : 'Reply to sender';

  const metaRows: Array<[string, string]> = [
    ['From', displayName],
    ['Email', email],
    ['Page', page],
    ['Received', received],
  ];
  if (referrer) metaRows.push(['Referrer', referrer]);
  if (utmSource) metaRows.push(['Campaign Source', utmSource]);
  if (utmCampaign) metaRows.push(['Campaign', utmCampaign]);

  const metaRowsHtml = metaRows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 0;width:130px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;color:#5A6270;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;color:#14171C;vertical-align:top;">${
            label === 'Email'
              ? `<a href="mailto:${escapeHtml(encodeURIComponent(email))}" style="color:#0B7A57;text-decoration:none;font-weight:500;">${escapeHtml(value)}</a>`
              : escapeHtml(value)
          }</td>
        </tr>`
    )
    .join('');

  const messageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const crmFooter = contactId
    ? 'This enquiry was also synced automatically to HubSpot CRM with an activity note.'
    : 'Sent directly from the GravonLabs website contact form.';

  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F2ED;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F4F2ED;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border:1px solid #E3DFD5;border-radius:16px;overflow:hidden;">
          <!-- Dark ink header -->
          <tr>
            <td style="background-color:#0D1117;padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;letter-spacing:0.12em;color:#FFFFFF;">
                    GRAVONLABS
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:5px 10px;border-radius:999px;background-color:rgba(43,212,160,0.14);border:1px solid rgba(43,212,160,0.35);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;font-weight:600;letter-spacing:0.08em;color:#2BD4A0;">
                      NEW WEBSITE ENQUIRY
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td style="padding:28px 28px 8px 28px;">
              <h1 style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:22px;line-height:1.25;font-weight:700;color:#14171C;">
                ${escapeHtml(enquirySubject)}
              </h1>
              <p style="margin:8px 0 0 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;color:#5A6270;">
                Submitted by <strong style="color:#14171C;">${escapeHtml(displayName)}</strong> &middot; ${escapeHtml(received)}
              </p>
            </td>
          </tr>

          <!-- Message box -->
          <tr>
            <td style="padding:18px 28px 8px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8F7F4;border-left:4px solid #0B7A57;border-radius:8px;">
                <tr>
                  <td style="padding:16px 18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#14171C;">
                    ${messageHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details table -->
          <tr>
            <td style="padding:16px 28px 8px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #E3DFD5;padding-top:8px;">
                ${metaRowsHtml}
              </table>
            </td>
          </tr>

          <!-- Actions -->
          <tr>
            <td style="padding:20px 28px 28px 28px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-right:10px;padding-bottom:8px;">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 20px;background-color:#0B7A57;border-radius:8px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">
                      ${replyLabel}
                    </a>
                  </td>
                  <td style="padding-bottom:8px;">
                    <a href="https://app.hubspot.com/contacts/" style="display:inline-block;padding:12px 18px;background-color:#FFFFFF;border:1px solid #D3CDBF;border-radius:8px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;color:#14171C;text-decoration:none;">
                      Open HubSpot Contacts
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8F7F4;border-top:1px solid #E3DFD5;padding:14px 28px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;color:#5A6270;">
              ${escapeHtml(crmFooter)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textLines = [
    'GRAVONLABS — New Website Enquiry',
    '',
    `Subject: ${enquirySubject}`,
    ...metaRows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    message,
    '',
    'Open HubSpot Contacts: https://app.hubspot.com/contacts/',
    crmFooter,
  ];

  return {
    subject,
    html,
    text: textLines.join('\n'),
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim().replace(/^Bearer\s+/i, '').trim();
  const resendKey = process.env.RESEND_API_KEY?.trim().replace(/^Bearer\s+/i, '').trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'info@gravonlabs.com';
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'GravonLabs Website <onboarding@resend.dev>';

  const body = parseBody(req.body);
  const email = clean(body?.email).toLowerCase();

  if (!body || !EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'A valid email address is required' });
    return;
  }

  const rawKind = clean(body.kind);
  const kind = rawKind === 'contact' || rawKind === 'workshop' ? rawKind : 'lead';
  const shouldSendEmail = kind === 'contact' && Boolean(resendKey);

  if (!hubspotToken && !shouldSendEmail) {
    res.status(200).json({ ok: true, skipped: true, emailSent: false });
    return;
  }

  let contactId: string | undefined;
  let noteAdded = false;
  let hubspotError: { status: number; message: string } | undefined;

  if (hubspotToken) {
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
      Authorization: `Bearer ${hubspotToken}`,
      'Content-Type': 'application/json',
    };

    try {
      let createRes = await fetch(`${HUBSPOT_API}/crm/v3/objects/contacts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ properties: createProps }),
      });

      if (createRes.status === 400) {
        const firstErr = await readApiError(createRes);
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
          const err = await readApiError(searchRes);
          console.error('[api/crm] search contact failed:', err);
          hubspotError = err;
        } else {
          const searchData = (await searchRes.json()) as HubSpotSearchResponse;
          contactId = searchData.results?.[0]?.id;

          if (contactId && Object.keys(profileProps).length > 0) {
            const updateRes = await fetch(
              `${HUBSPOT_API}/crm/v3/objects/contacts/${encodeURIComponent(contactId)}`,
              {
                method: 'PATCH',
                headers,
                body: JSON.stringify({ properties: profileProps }),
              }
            );

            if (!updateRes.ok) {
              const err = await readApiError(updateRes);
              console.error('[api/crm] update contact failed:', err);
              hubspotError = err;
            }
          }
        }
      } else {
        const err = await readApiError(createRes);
        console.error('[api/crm] create contact failed:', err);
        hubspotError = err;
      }
    } catch (err) {
      console.error('[api/crm] HubSpot request threw:', err instanceof Error ? err.message : err);
      hubspotError = { status: 502, message: 'HubSpot request failed' };
    }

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
          const err = await readApiError(noteRes);
          console.error('[api/crm] create note failed:', err);
        }
        noteAdded = noteRes.ok;
      } catch (err) {
        console.error('[api/crm] create note threw:', err instanceof Error ? err.message : err);
        noteAdded = false;
      }
    }
  }

  let emailSent = false;

  if (shouldSendEmail && resendKey) {
    try {
      const emailPayload = buildContactEmail(body, email, contactId);
      const resendRes = await fetch(RESEND_API, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: emailPayload.subject,
          html: emailPayload.html,
          text: emailPayload.text,
        }),
      });

      if (!resendRes.ok) {
        const err = await readApiError(resendRes);
        console.error('[api/crm] Resend failed:', err.status, err.message);
      } else {
        emailSent = true;
      }
    } catch (err) {
      console.error('[api/crm] Resend threw:', err instanceof Error ? err.message : err);
    }
  }

  if (hubspotError && !emailSent) {
    res.status(502).json({
      ok: false,
      error: 'Failed to sync with HubSpot CRM',
      hubspotStatus: hubspotError.status,
      hubspotMessage: hubspotError.message,
      emailSent,
    });
    return;
  }

  res.status(200).json({ ok: true, contactId, noteAdded, emailSent });
}
