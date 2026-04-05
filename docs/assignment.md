# Next.js Developer – Take-Home Assignment

## Deadline
72 Hours

## Stack
Next.js + Gemini | Database: Your choice | Hosting: Your choice

## Overview
Build a **Business Intelligence Tool** — a web app where users look up any business by URL, enrich its profile using the Gemini API (with web search enabled), and manage those profiles in a dashboard.

> **Design is the most important part.** Every screen should feel polished, intentional, and production-ready — good spacing, clean typography, smooth interactions.

## Tech Requirements
- Next.js 14+
- Tailwind CSS
- Gemini API (free tier) — model: `gemini-2.0-flash` with Google Search grounding
- Any database (Supabase / MongoDB / SQLite / other)
- TypeScript or JavaScript

## Screens

### 1. Landing Page
Max 3 sections. Hero with headline, short description, CTA to login/signup.

### 2. Auth
Login & Register screens. Handle validation and sessions your way.

### 3. Dashboard (3 screens)

**Screen 1 – Business Lookup**
- Input: business URL
- On submit: call Gemini (web search grounded) to extract name, industry, location, description, services, contact info
- Show results clearly; let user save the profile

**Screen 2 – Profiles List**
- List/grid of saved profiles
- Each card shows key info
- Click → detail page; option to delete

**Screen 3 – Profile Detail** *(most important)*
- Full enriched profile view
- Inline edit and save for any field
- Make it look exceptional

## Gemini API Note
- Get key at aistudio.google.com
- Enable **Grounding with Google Search**
- Store key in `.env.local`; include `.env.example` in repo

## Submission
- Public GitHub repo
- Live deployment link (Vercel / Netlify / Render / Railway)
- README with setup instructions

## Design References (inspiration bar)
- notion.com
- apollo.io
- linear.app
- chroniclehq.com
- coda.io
