# Xcellence BI — Business Intelligence Tool

A full-stack Next.js 15 application that enriches any business URL into a structured profile using the Gemini 2.0 Flash API with Google Search grounding.

## 🚀 Features

- 🔍 **Business Lookup** — Enter any URL, get AI-enriched data (name, industry, location, services, contacts)
- 🗂 **Profile Management** — Save, list, search, and delete profiles
- ✏️ **Inline Editing** — Every field on the profile detail page is individually editable
- 🔐 **Authentication** — Register/login with email + password (NextAuth.js + JWT)
- 🎨 **Premium UI** — Dark theme inspired by linear.app and apollo.io

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Auth | NextAuth.js v5 |
| Database | MongoDB + Mongoose |
| AI | Google Gemini 2.0 Flash + Search Grounding |
| Animations | Framer Motion |

## 📦 Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd virtual-xcellence
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | [MongoDB Atlas](https://cloud.mongodb.com) — free M0 cluster |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com) |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `http://localhost:3000` for local dev |

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/register` | Create an account |
| `/login` | Sign in |
| `/lookup` | AI business lookup (protected) |
| `/profiles` | Saved profiles grid (protected) |
| `/profiles/[id]` | Profile detail + inline edit (protected) |

## 🚢 Deploy

### Vercel (recommended)

1. Push to GitHub
2. Import into [Vercel](https://vercel.com)
3. Add all env vars in Vercel dashboard
4. Deploy

**Live URL:** _https://your-app.vercel.app_
