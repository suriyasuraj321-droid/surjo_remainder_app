<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Surjo's Reminder App

Production-ready React + Vite reminder application with forced dark mode and Supabase-backed tasks (no local static data). Optional Gemini-powered smart title suggestions.

## Prerequisites

- Node.js 18+
- npm

## Environment Variables

- Copy `.env.example` to `.env.local`
- Set these:
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`
  - `GEMINI_API_KEY` (optional)

## Install

- `npm install`

## Run (Localhost)

- `npm run dev`
- Open `http://localhost:3000`

## Build

- `npm run build`
- `npm run preview`

## Deploy to Vercel

- Push this repository to GitHub
- Import the project in Vercel
- In Vercel Project Settings → Environment Variables, add:
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`
  - `GEMINI_API_KEY` (optional)
- Vercel detects Vite (`dist` output). `vercel.json` is included.

## Folder Structure

- `/src` application code
- `/components` under `/src` UI components
- `/hooks` under `/src` custom React hooks
- `/services` under `/src` external API integration
- `/types`, `/constants` under `/src`
- `/public` static assets
- `/api` Vercel serverless functions

## Notes

- Dark mode only; theme toggle removed
- No console logs in production paths
- Responsive and cross-browser-friendly UI using Tailwind CDN
- Environment variables injected via Vite `define`
