export function getYoutubeVideoId(url: string) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      return parsedUrl.pathname.split('/').filter(Boolean)[0] ?? null;
    }

    if (hostname === 'youtube.com' || hostname === 'm.youtube.com') {
      if (parsedUrl.pathname === '/watch') return parsedUrl.searchParams.get('v');

      const [pathType, videoId] = parsedUrl.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live'].includes(pathType)) return videoId ?? null;
    }
  } catch {
    return null;
  }

  return null;
}

export function youtubeEmbedUrl(url: string) {
  const id = getYoutubeVideoId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0` : null;
}

// Vídeo de fondo: sin sonido, en bucle, sin controles.
export function youtubeBackgroundUrl(url: string, start = 0) {
  const id = getYoutubeVideoId(url);
  if (!id) return null;
  const safeId = encodeURIComponent(id);
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: safeId,
    controls: '0',
    playsinline: '1',
    rel: '0',
    disablekb: '1',
    iv_load_policy: '3',
    start: String(start),
  });
  return `https://www.youtube-nocookie.com/embed/${safeId}?${params}`;
}
