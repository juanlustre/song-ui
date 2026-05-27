import React from "react";
import {
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

const drawerWidth = 280;

export function Layout(props: {
  query: string;
  onQueryChange: (q: string) => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const drawer = (
    <div className="h-full flex flex-col bg-[#050507] border-r border-white/5">
      <div className="px-8 py-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <LibraryMusicIcon sx={{ color: "white" }} />
          </div>
          <Typography 
            variant="h5" 
            className="text-gradient"
            sx={{ fontWeight: 900, letterSpacing: "-0.04em" }}
          >
            MELODY
          </Typography>
        </div>
      </div>

      <div className="px-4 space-y-1">
        <Typography variant="caption" sx={{ px: 4, mb: 2, display: "block", color: "var(--text-secondary)", fontWeight: 700, letterSpacing: "0.1em" }}>
          MENU
        </Typography>
        <List sx={{ px: 0 }}>
          {[
            { icon: <HomeIcon />, label: "Discover", active: true },
            { icon: <WhatshotIcon />, label: "Trending" },
            { icon: <LibraryMusicIcon />, label: "Library" },
          ].map((item, i) => (
            <ListItemButton 
              key={i}
              className={`sidebar-item ${item.active ? 'active' : ''}`}
              sx={{ 
                borderRadius: "14px", 
                py: 1.5, 
                px: 4,
                mb: 0.5,
                color: item.active ? "var(--accent-primary)" : "var(--text-secondary)",
                "&:hover": { background: "rgba(255,255,255,0.03)" }
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={<Typography sx={{ fontWeight: 600, fontSize: "0.95rem" }}>{item.label}</Typography>} />
            </ListItemButton>
          ))}
        </List>
      </div>

      <div className="mt-10 px-4 space-y-1">
        <Typography variant="caption" sx={{ px: 4, mb: 2, display: "block", color: "var(--text-secondary)", fontWeight: 700, letterSpacing: "0.1em" }}>
          YOUR COLLECTION
        </Typography>
        <List sx={{ px: 0 }}>
          {["Liked Songs", "Favorite Artists", "Recent Plays"].map((label, i) => (
            <ListItemButton 
              key={i}
              className="sidebar-item"
              sx={{ 
                borderRadius: "14px", 
                py: 1.5, 
                px: 4,
                mb: 0.5,
                color: "var(--text-secondary)",
                "&:hover": { background: "rgba(255,255,255,0.03)" }
              }}
            >
              <ListItemText primary={<Typography sx={{ fontWeight: 500, fontSize: "0.95rem" }}>{label}</Typography>} />
            </ListItemButton>
          ))}
        </List>
      </div>

      <div className="mt-auto p-6">
        <div className="glass p-5 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Upgrade to Pro</Typography>
          <Typography variant="caption" sx={{ color: "var(--text-secondary)", display: "block", mb: 2 }}>Get unlimited skips and high-quality audio.</Typography>
          <button className="w-full py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors">
            GO PREMIUM
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Box sx={{ display: "flex" }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, border: "none" }
          }}
        >
          {drawer}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              border: "none"
            }
          }}
          open
        >
          {drawer}
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, minHeight: "100vh" }}>
          <header className="sticky top-0 z-50 px-8 py-6 flex items-center justify-between bg-[var(--bg-main)]/80 backdrop-blur-md">
            <div className="flex items-center gap-4 flex-1">
              <IconButton
                edge="start"
                onClick={() => setMobileOpen(true)}
                sx={{ display: { md: "none" }, color: "white" }}
              >
                <MenuIcon />
              </IconButton>
              
              <div className="max-w-md w-full relative">
                <TextField
                  variant="outlined"
                  fullWidth
                  size="small"
                  placeholder="Search music, artists..."
                  value={props.query}
                  onChange={(e) => props.onQueryChange(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: "var(--text-secondary)", fontSize: 18 }} />
                        </InputAdornment>
                      )
                    }
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      backgroundColor: "rgba(255,255,255,0.03)",
                      borderRadius: "14px",
                      border: "1px solid rgba(255,255,255,0.05)",
                      "&:hover": { borderColor: "rgba(255,255,255,0.1)" },
                      "&.Mui-focused": { borderColor: "var(--accent-primary)" }
                    },
                    "& fieldset": { border: "none" },
                    "& input": { color: "white", py: 1, fontSize: "0.9rem" }
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <IconButton sx={{ color: "var(--text-secondary)" }}><NotificationsNoneIcon /></IconButton>
              <IconButton sx={{ color: "var(--text-secondary)" }}><SettingsOutlinedIcon /></IconButton>
              <div className="h-8 w-[1px] bg-white/10 mx-2" />
              <div className="flex items-center gap-3 pl-2">
                <Avatar sx={{ width: 36, height: 36, background: "linear-gradient(45deg, #8b5cf6, #d946ef)" }}>LY</Avatar>
                <div className="hidden lg:block">
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>Lley Yabut</Typography>
                  <Typography variant="caption" sx={{ color: "var(--text-secondary)", display: "block", mt: -0.5 }}>Premium</Typography>
                </div>
              </div>
            </div>
          </header>

          <div className="p-8 lg:p-12">
            {props.children}
          </div>
        </Box>
      </Box>
    </div>
  );
}
