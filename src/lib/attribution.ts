export type Attribution = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
  landingPage: string;
};

const KEY = 'kinetiq_attr_v1';

const empty: Attribution = { utmSource: '', utmMedium: '', utmCampaign: '', referrer: '', landingPage: '' };

function readCampaign(): Attribution {
  try {
    const params = new URLSearchParams(window.location.search);
    const externalReferrer =
      document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : '';
    return {
      utmSource: params.get('utm_source')?.trim().slice(0, 120) ?? '',
      utmMedium: params.get('utm_medium')?.trim().slice(0, 120) ?? '',
      utmCampaign: params.get('utm_campaign')?.trim().slice(0, 160) ?? '',
      referrer: externalReferrer.slice(0, 300),
      landingPage: `${window.location.pathname}${window.location.search}`,
    };
  } catch {
    return empty;
  }
}

/** First-touch attribution, captured once per browser session. */
export function captureAttribution() {
  try {
    const incoming = readCampaign();
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) {
      window.sessionStorage.setItem(KEY, JSON.stringify(incoming));
      return;
    }
    const existing = JSON.parse(raw) as Attribution;
    const hasNewCampaign = Boolean(incoming.utmSource || incoming.utmMedium || incoming.utmCampaign);
    if (hasNewCampaign) {
      window.sessionStorage.setItem(
        KEY,
        JSON.stringify({
          ...incoming,
          referrer: incoming.referrer || existing.referrer,
          landingPage: existing.landingPage || incoming.landingPage,
        }),
      );
    }
  } catch {
    /* sessionStorage can be unavailable; attribution is best-effort */
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) return { ...empty, ...(JSON.parse(raw) as Partial<Attribution>) };
  } catch {
    /* ignore */
  }
  return readCampaign();
}
