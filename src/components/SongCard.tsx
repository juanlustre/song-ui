import { Card, CardActionArea, CardContent, CardMedia, Typography, Box } from "@mui/material";
import type { Song } from "../api/types";
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

export function SongCard(props: {
  song: Song;
  selected?: boolean;
  onSelect: (song: Song) => void;
}) {
  const { song } = props;

  return (
    <Card 
      elevation={0} 
      className="premium-card"
      sx={{ 
        backgroundColor: "transparent", 
        borderRadius: "24px",
        overflow: "visible"
      }}
    >
      <CardActionArea
        onClick={() => props.onSelect(song)}
        sx={{
          borderRadius: "24px",
          p: 1.5,
          "&:hover .play-btn": { transform: "scale(1) translate(-50%, -50%)", opacity: 1 },
          "&:hover .thumb-container": { transform: "scale(1.02)" }
        }}
      >
        <Box 
          className="thumb-container"
          sx={{ 
            position: "relative", 
            pt: "100%", 
            overflow: "hidden", 
            borderRadius: "18px",
            transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)"
          }}
        >
          <CardMedia
            component="img"
            image={song.thumbnailUrl}
            alt={song.title}
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <Box 
            sx={{ 
              position: "absolute", 
              inset: 0, 
              background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
              opacity: props.selected ? 1 : 0,
              transition: "opacity 0.3s ease"
            }} 
          />
          
          <Box 
            className="play-btn"
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "scale(0.8) translate(-50%, -50%)",
              transformOrigin: "0 0",
              opacity: 0,
              width: 54,
              height: 54,
              borderRadius: "50%",
              background: "var(--accent-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 20px rgba(139, 92, 246, 0.4)",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              zIndex: 2
            }}
          >
            <PlayArrowRoundedIcon sx={{ color: "white", fontSize: 36 }} />
          </Box>

          {props.selected && (
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <div className="flex gap-[2px] items-end h-3">
                <div className="w-[3px] bg-white animate-[bounce_0.6s_infinite] h-full" />
                <div className="w-[3px] bg-white animate-[bounce_0.8s_infinite] h-[70%]" />
                <div className="w-[3px] bg-white animate-[bounce_0.7s_infinite] h-[85%]" />
              </div>
              <Typography variant="caption" sx={{ color: "white", fontWeight: 800, fontSize: "0.65rem", letterSpacing: "0.1em" }}>
                PLAYING
              </Typography>
            </div>
          )}
        </Box>

        <CardContent sx={{ px: 1, pt: 2, pb: 0.5 }}>
          <Typography 
            variant="subtitle1" 
            sx={{ 
              fontWeight: 800, 
              color: props.selected ? "var(--accent-primary)" : "white",
              lineHeight: 1.3,
              mb: 0.5,
              fontSize: "1rem"
            }} 
            noWrap 
          >
            {song.title}
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: "var(--text-secondary)", 
              fontWeight: 500,
              fontSize: "0.85rem"
            }} 
            noWrap 
          >
            {song.artist}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}