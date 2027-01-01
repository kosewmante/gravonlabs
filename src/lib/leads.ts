const DEFAULT_BOOKING_URL = 'https://cal.com/gravonlabs/30min';

export const SITE_LINKS = {
  email: 'info@gravonlabs.com',
  youtube: 'https://www.youtube.com/@gravonlabs',
  linkedin: 'https://www.linkedin.com/in/kwadwomante/',
  bookingUrl:
    (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim() ||
    DEFAULT_BOOKING_URL,
};

const DEFAULT_KIT_FORM_URL = 'https://app.kit.com/forms/10385305/subscriptions';
const DEFAULT_WORKSHOP_FORM_URL = 'https://app.kit.com/forms/10424642/subscriptions';
const DEFAULT_CONTACT_FORM_URL = 'https://formspree.io/f/xoewynkv';

const ENDPOINTS = {
  lead:
    (import.meta.env.VITE_LEAD_ENDPOINT as string | undefined)?.trim() ||
    DEFAULT_KIT_FORM_URL,
  workshop:
    (import.meta.env.VITE_WORKSHOP_ENDPOINT as string | undefined)?.trim() ||
    DEFAULT_WORKSHOP_FORM_URL,
  contact:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ||
    DEFAULT_CONTACT_FORM_URL,
};

export interface LeadPayload {
  name?: string;
  email: string;
  sourceTag: string;
  role?: string;
  subject?: string;
  message?: string;
  resourceSlug?: string;
}

export interface LeadResult {
  ok: boolean;
  mode: 'endpoint' | 'fallback';
  error?: string;
}

/** Reads UTM tracking parameters so every lead records which LinkedIn post or YouTube video sent it. */
export function getUtmMeta(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const utms: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const val = params.get(key);
    if (val) utms[key] = val;
  }
  if (document.referrer) utms.referrer = document.referrer;
  utms.page = window.location.pathname;
  return utms;
}

export function hasConfiguredEndpoint(kind: 'lead' | 'workshop' | 'contact'): boolean {
  return Boolean(ENDPOINTS[kind]);
}

interface CrmSyncResult {
  ok: boolean;
  emailSent?: boolean;
}

async function syncToCrm(
  kind: 'lead' | 'workshop' | 'contact',
  payload: LeadPayload,
  utms: Record<string, string>
): Promise<CrmSyncResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch('/api/crm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind,
        ...payload,
        ...utms,
      }),
      keepalive: true,
      signal: controller.signal,
    });
    if (!res.ok) return { ok: false, emailSent: false };
    const data = (await res.json()) as CrmSyncResult;
    return {
      ok: Boolean(data?.ok),
      emailSent: Boolean(data?.emailSent),
    };
  } catch {
    // Non-blocking: never interfere with Kit or Formspree submissions.
    return { ok: false, emailSent: false };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Submits a lead cleanly to Kit (ConvertKit), Formspree, Web3Forms, or a custom JSON endpoint.
 * For contact forms, tries /api/crm (HubSpot + branded Resend email) first to avoid duplicates,
 * and falls back cleanly to Formspree whenever RESEND_API_KEY isn't configured yet.
 */
export async function submitLead(
  kind: 'lead' | 'workshop' | 'contact',
  payload: LeadPayload
): Promise<LeadResult> {
  const endpoint = ENDPOINTS[kind];
  const utms = getUtmMeta();

  if (kind === 'contact') {
    const crm = await syncToCrm('contact', payload, utms);
    if (crm.emailSent) {
      return { ok: true, mode: 'endpoint' };
    }
    if (!endpoint) {
      return { ok: true, mode: 'fallback' };
    }
    try {
      const isFormspree = /formspree\.io\/f\//i.test(endpoint);
      const requestBody = isFormspree
        ? {
            _subject: `New GravonLabs Enquiry: ${payload.subject || 'Website Contact'} — ${payload.name || payload.email}`,
            Name: payload.name || '(not provided)',
            email: payload.email,
            Subject: payload.subject || 'Project enquiry — GravonLabs',
            Message: payload.message || '',
            'Submitted from': utms.page || '/',
            Received: `${new Intl.DateTimeFormat('en-GB', {
              dateStyle: 'medium',
              timeStyle: 'short',
              timeZone: 'Europe/London',
            }).format(new Date())} UK`,
            ...(utms.referrer ? { Referrer: utms.referrer } : {}),
            ...(utms.utm_source ? { 'Campaign Source': utms.utm_source } : {}),
            ...(utms.utm_campaign ? { Campaign: utms.utm_campaign } : {}),
          }
        : {
            ...payload,
            ...utms,
            submittedAt: new Date().toISOString(),
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!res.ok) {
        return {
          ok: false,
          mode: 'endpoint',
          error: 'Something went wrong while sending. Please try again or email info@gravonlabs.com.',
        };
      }

      return { ok: true, mode: 'endpoint' };
    } catch {
      return {
        ok: false,
        mode: 'endpoint',
        error: 'Network hiccup — please try again or email info@gravonlabs.com directly.',
      };
    }
  }

  if (!endpoint) {
    return { ok: true, mode: 'fallback' };
  }

  try {
    // Kit (ConvertKit) public form subscription endpoint expects form-data with email_address / first_name
    const isKitForm = /kit\.com\/forms\/|convertkit\.com\/forms\//i.test(endpoint);

    if (isKitForm) {
      const formData = new FormData();
      formData.append('email_address', payload.email);
      if (payload.name) formData.append('fields[first_name]', payload.name);
      formData.append('fields[lead_source]', payload.sourceTag);
      if (payload.role) formData.append('fields[role]', payload.role);
      if (payload.resourceSlug) formData.append('fields[resource]', payload.resourceSlug);
      if (utms.utm_source) formData.append('fields[utm_source]', utms.utm_source);
      if (utms.utm_campaign) formData.append('fields[utm_campaign]', utms.utm_campaign);

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });

      if (!res.ok) {
        return {
          ok: false,
          mode: 'endpoint',
          error: 'Could not save your details right now. Please try again in a moment.',
        };
      }
      await syncToCrm(kind, payload, utms);
      return { ok: true, mode: 'endpoint' };
    }

    // Standard JSON endpoint (Formspree, Brevo proxy, Zapier/Make webhook, Vercel API, etc.)
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        ...utms,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        mode: 'endpoint',
        error: 'Something went wrong while sending. Please try again or email info@gravonlabs.com.',
      };
    }

    await syncToCrm(kind, payload, utms);
    return { ok: true, mode: 'endpoint' };
  } catch {
    return {
      ok: false,
      mode: 'endpoint',
      error: 'Network hiccup — please try again or email info@gravonlabs.com directly.',
    };
  }
}
