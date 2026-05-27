import React from "react";
import { Alert, CircularProgress, Typography, Box, Chip, IconButton } from "@mui/material";
import { Layout } from "./components/Layout";
import { SongGrid } from "./components/SongGrid";
import { VideoPlayer } from "./components/VideoPlayer";
import type { Song } from "./api/types";
import { fetchSongs } from "./api/api";
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export default function App() {
  const [query, setQuery] = React.useState("");
  const [songs, setSongs] = React.useState<Song[]>([]);
  const [selected, setSelected] = React.useState<Song | undefined>(undefined);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const ac = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchSongs(ac.signal);
        setSongs(data);
        setSelected((prev) => prev ?? data[0]);
      } catch (e) {
        if ((e as any)?.name === "AbortError") return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setLoading(false);
      }
    })();

    return () => ac.abort();
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter((s) => `${s.title} ${s.artist} ${s.album} ${s.genre}`.toLowerCase().includes(q));
  }, [songs, query]);

  return (
    <Layout query={query} onQueryChange={setQuery}>
      <div className="mesh-bg" />
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-40 gap-6">
          <div className="relative">
            <CircularProgress size={60} thickness={4} sx={{ color: "var(--accent-primary)" }} />
            <div className="absolute inset-0 animate-ping opacity-20 bg-purple-500 rounded-full" />
          </div>
          <Typography sx={{ color: "var(--text-secondary)", fontWeight: 700, letterSpacing: "0.05em" }}>LOADING VIBES...</Typography>
        </div>
      ) : error ? (
        <div className="glass p-8 rounded-3xl border-red-500/20 bg-red-500/5 text-center">
           <Alert 
            severity="error" 
            variant="outlined" 
            sx={{ 
              border: "none",
              backgroundColor: "transparent",
              color: "#f87171",
              "& .MuiAlert-icon": { color: "#f87171" }
            }}
          >
            {error}
          </Alert>
        </div>
      ) : (
        <div className="space-y-16">
          {/* Hero Section */}
          <section className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 items-center">
              <Box className="video-container relative rounded-[40px] overflow-hidden aspect-video">
                <VideoPlayer song={selected} />
              </Box>

              <div className="space-y-8">
                {selected && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Chip 
                        label={selected.genre} 
                        size="small" 
                        sx={{ 
                          background: "rgba(139, 92, 246, 0.1)", 
                          color: "var(--accent-primary)",
                          fontWeight: 800,
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          border: "1px solid rgba(139, 92, 246, 0.2)"
                        }} 
                      />
                      <Typography variant="h1" sx={{ fontWeight: 900, fontSize: { xs: "3rem", lg: "4.5rem" }, lineHeight: 1, letterSpacing: "-0.04em" }}>
                        {selected.title}
                      </Typography>
                      <Typography variant="h5" sx={{ color: "var(--text-secondary)", fontWeight: 500 }}>
                        {selected.artist} — {selected.album}
                      </Typography>
                    </div>

                    <div className="flex items-center gap-4">
                      <button className="px-8 py-4 rounded-2xl bg-white text-black font-black flex items-center gap-2 hover:bg-zinc-200 transition-all active:scale-95">
                        <PlayArrowRoundedIcon /> PLAY NOW
                      </button>
                      <IconButton className="glass" sx={{ p: 2, borderRadius: "20px", color: "white" }}>
                        <ShareOutlinedIcon />
                      </IconButton>
                      <IconButton className="glass" sx={{ p: 2, borderRadius: "20px", color: "white" }}>
                        <MoreHorizIcon />
                      </IconButton>
                    </div>
                  </div>
                )}

                <div className="pt-8 border-t border-white/5">
                   <Typography variant="body2" sx={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1rem" }}>
                     Experience the next generation of music streaming. Crystal clear audio, seamless transitions, and a curated collection just for you.
                   </Typography>
                </div>
              </div>
            </div>
          </section>

          {/* Recommendations Section */}
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: "-0.02em" }}>Recommended for You</Typography>
                <Typography variant="body2" sx={{ color: "var(--text-secondary)" }}>Based on your recent listening activity</Typography>
              </div>
              <div className="flex gap-2">
                 <div className="px-4 py-2 rounded-full glass text-xs font-bold cursor-pointer hover:bg-white/5 transition-colors">ALL</div>
                 <div className="px-4 py-2 rounded-full glass text-xs font-bold cursor-pointer hover:bg-white/5 transition-colors text-[var(--text-secondary)]">SONGS</div>
                 <div className="px-4 py-2 rounded-full glass text-xs font-bold cursor-pointer hover:bg-white/5 transition-colors text-[var(--text-secondary)]">ARTISTS</div>
              </div>
            </div>

            <Box sx={{ 
              "& .MuiGrid-container": { spacing: 4 }
            }}>
              <SongGrid songs={filtered} selectedSongId={selected?.id} onSelect={setSelected} />
            </Box>
          </section>
        </div>
      )}
    </Layout>
  );
}