import type { Song } from "../api/types";

function isYouTubeUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be");
  } catch {
    return false;
  }
}

function toYouTubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);

    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }

    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`;
      if (u.pathname.startsWith("/embed/")) return `${url}?autoplay=1&rel=0`;
    }

    return null;
  } catch {
    return null;
  }
}

export function VideoPlayer(props: { song?: Song }) {
  if (!props.song) {
    return (
      <div className="aspect-video w-full flex items-center justify-center bg-zinc-900/50 rounded-[40px] border border-white/5">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
             <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
          </div>
          <p className="text-zinc-500 font-bold tracking-widest text-xs">SELECT A TRACK TO BEGIN</p>
        </div>
      </div>
    );
  }

  const { song } = props;
  const ytEmbed = isYouTubeUrl(song.videoUrl) ? toYouTubeEmbedUrl(song.videoUrl) : null;

  return (
    <div className="aspect-video w-full overflow-hidden bg-black group relative">
      {ytEmbed ? (
        <iframe
          className="h-full w-full border-0"
          src={ytEmbed}
          title={song.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video className="h-full w-full" src={song.videoUrl} controls autoPlay />
      )}
    </div>
  );
}