# Kavy Meet — Video Meet App

**Original project by Kavy Soni**  
GitHub: https://github.com/connectwithKavyXCyber024-lab  
LinkedIn: https://www.linkedin.com/in/kavy-soni-s2401/

A responsive video meeting app built with **Next.js + React**. It includes:

- Landing page with laptop/phone meeting mockup
- Lobby page with email/name and room number
- Optional camera preview before joining
- Live meeting room powered by Jitsi Meet embed
- Copy invite link
- Responsive UI for desktop and mobile
- Visible creator branding throughout the app
- No backend and no API keys required

## Tech Stack

Next.js, React, TypeScript, CSS, Jitsi Meet iframe embed.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Create a GitHub repository.
2. Upload/push this project folder.
3. Go to Vercel and click **New Project**.
4. Import your GitHub repository.
5. Click **Deploy**.

No environment variables are required.

## Ownership Notice

This project was designed and developed by **Kavy Soni**.

The project is public for portfolio and demonstration purposes, but copying, redistributing, selling, or submitting it as someone else's work is not permitted without written permission from the author. Keep the creator attribution visible if you reference or review this project.

## Important Note

This app uses Jitsi Meet for the real video room. That makes it deployable on Vercel without creating a custom WebSocket/WebRTC signaling server.
