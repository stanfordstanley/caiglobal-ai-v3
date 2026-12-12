// CAI Meetings — enables the Join button only when a Zoom link is configured.
// The link comes from /api/meeting-config (Netlify Function reading
// NEXT_PUBLIC_CAI_ZOOM_MEETING_URL). Without it, the fallback message stays.
(function () {
  const panel = document.querySelector('[data-meeting-join]');
  if (!panel) return;
  const button = panel.querySelector('[data-meeting-button]');
  const fallback = panel.querySelector('[data-meeting-fallback]');

  fetch('/api/meeting-config', { headers: { accept: 'application/json' }, cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !data.configured || typeof data.url !== 'string') return;
      let url;
      try { url = new URL(data.url); } catch { return; }
      if (url.protocol !== 'https:') return;
      button.href = url.href;
      button.hidden = false;
      fallback.hidden = true;
    })
    .catch(() => { /* keep the fallback message */ });
})();
