# Creative Intelligence — Personal AI Portfolio (Maryam Jamil)

A multi-page personal portfolio website built for **Maryam Jamil**, BS Artificial Intelligence student at **Bahauddin Zakariya University (BZU), Multan**, pre-configured for **Vercel** deployment.

## Project Structure

```text
├── api/
│   ├── assistant.ts                  # Vercel Serverless Function (POST /api/assistant)
│   └── assistant/
│       └── status.ts                 # Vercel Serverless Function (GET /api/assistant/status)
├── index.html                        # HTML entry point & Google Fonts
├── metadata.json                     # App metadata
├── package.json                      # Dependencies & npm scripts
├── server.ts                         # Local Express + Vite dev server
├── vercel.json                       # Vercel Vite build & SPA rewrite config
├── vite.config.ts                    # Vite build config + asset copy plugin
└── src/
    ├── main.tsx                      # React root mount
    ├── index.css                     # Tailwind CSS v4 theme tokens
    ├── App.tsx                       # Multi-page view router with URL hash sync
    ├── data/
    │   └── portfolioData.ts          # Editable portfolio content, projects & links
    ├── lib/
    │   └── assistantHandler.ts       # Shared server-side Gemini assistant handler
    └── components/
        ├── Navbar.tsx                # Floating navigation bar
        ├── Hero.tsx                  # Landing hero view
        ├── ConnectedSystemsVisual.tsx# Hero sculptural AI artwork
        ├── AboutAndEducation.tsx     # Academic profile & core interests
        ├── SkillsSection.tsx         # Technical skills & learning domains
        ├── ProjectsSection.tsx       # Academic & ERP learning projects
        ├── ArtifactsSection.tsx      # 8 coursework artifacts
        ├── AiExplorationSection.tsx  # AI exploration & AI Mind Lab (concept)
        ├── AiAssistantSection.tsx    # Ask AI (Live when key set, Demo Mode otherwise)
        └── ContactFooter.tsx         # LinkedIn, GitHub & Email
```

## Customizing Your Links & Content

Edit `src/data/portfolioData.ts` to replace the LinkedIn and GitHub placeholders with your real profile URLs before deploying.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploying on Vercel (via GitHub)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Deploy Maryam Jamil portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repository.
   - Vercel automatically reads `vercel.json` (`vite` framework, `npm run build`, output directory `dist`, and `/api/*` serverless functions).
3. **Configure AI Assistant (Optional)**:
   - To enable live Ask AI replies on Vercel, open **Project Settings → Environment Variables**, add `GEMINI_API_KEY` with your Gemini API key, and redeploy.
   - Without `GEMINI_API_KEY`, `/api/assistant/status` safely returns `configured: false` and the Ask AI page automatically shows the clearly labelled Demo Preview mode.
