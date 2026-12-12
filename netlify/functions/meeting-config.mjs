// Netlify Function: serves the public Zoom join link for /meeting.
//
// The link is read from the NEXT_PUBLIC_CAI_ZOOM_MEETING_URL environment
// variable (Netlify → Site configuration → Environment variables, scope:
// Functions), so no meeting link is committed to this repository. The site
// has no build step, so this endpoint is how the static page reads the value.
//
// Only https links on Zoom domains are returned. Never put a host key here:
// whatever this variable holds is shown to every visitor who joins.

const ALLOWED_HOSTS = ['zoom.us', 'zoom.com', 'zoomgov.com'];

function isZoomUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    return ALLOWED_HOSTS.some((h) => host === h || host.endsWith('.' + h));
  } catch {
    return false;
  }
}

export default async () => {
  const raw = (process.env.NEXT_PUBLIC_CAI_ZOOM_MEETING_URL || '').trim();
  const configured = raw !== '' && isZoomUrl(raw);
  return new Response(JSON.stringify(configured ? { configured: true, url: raw } : { configured: false }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
};

export const config = { path: '/api/meeting-config' };
