# MELODY - Premium Music Experience

A modern, high-end music player UI built with React, Vite, and Tailwind CSS.

## ✨ Features

- **Premium Design**: Dark-mode aesthetic with glassmorphism and smooth transitions.
- **Dynamic Search**: Real-time filtering for songs, artists, and albums.
- **Integrated Player**: YouTube-based video player for a seamless listening experience.
- **Responsive Layout**: Optimized for both desktop and mobile devices.

## 🚀 Deployment on Render

This project is configured for easy deployment on [Render](https://render.com/).

### Option 1: Using Blueprint (render.yaml)
1. Connect your GitHub/GitLab repository to Render.
2. Render will automatically detect the `render.yaml` file.
3. Confirm the deployment.

### Option 2: Manual Setup
1. Create a **Static Site** on Render.
2. **Build Command**: `npm run build`
3. **Publish Directory**: `dist`
4. **Environment Variables**:
   - `VITE_SONGS_ENDPOINT`: `https://song-api-h76m.onrender.com/yabut/songs`

## 🛠️ Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## 🎨 Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4 + Material UI 9
- **Icons**: MUI Icons
