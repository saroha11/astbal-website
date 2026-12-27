# ASTBAL — Farm & Retreat

Next.js 16 (App Router) site with a booking flow backed by Supabase.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL (server-side) |
| `SUPABASE_SERVICE_ROLE_KEY` | Service-role key, used only by API routes. **Never** expose it as `NEXT_PUBLIC_*`. |
| `ADMIN_PASSWORD` | Password for the `/admin/login` page. `/admin` returns 503 if unset. |
| `ADMIN_USER` | Admin username (default `admin`) |
| `SESSION_SECRET` | Optional; signs the login cookie (defaults to `ADMIN_PASSWORD`). Use a long random string. |

### Chat assistant (optional)

The "Ask the ASTBAL assistant" button appears when at least one of these keys is set. Claude is used if its key is set; otherwise free models, tried in this order, so when one runs out for the day the next answers:

| Variable | Where to get it (free unless noted) |
| --- | --- |
| `ANTHROPIC_API_KEY` | console.anthropic.com (paid). Takes priority over the free ones. |
| `OPENROUTER_API_KEY` | openrouter.ai: free models allow 50 requests a day (1,000 after a one-time $10 credit purchase). |
| `GROQ_API_KEY` | console.groq.com, no card needed. |
| `GEMINI_API_KEY` | aistudio.google.com → Get API key, no card needed. |

Optional model overrides, comma-separated: `OPENROUTER_MODEL`, `GROQ_MODEL`, `GEMINI_MODEL`. After adding or changing a key in Vercel, redeploy so it takes effect. `GET /api/chat` shows which providers are set up (never the keys).

Common guest questions use the published FAQs directly. The weekend shortcut checks the next Saturday night in India against the booking calendar for the default guest count. Other questions can use OpenRouter, which tries up to two configured `:free` preferences and defaults to `openrouter/free`. A provider failure falls back to booking guidance or a WhatsApp handoff.

To verify the live chat, check the `X-Astbal-Reply` response header on `POST /api/chat`. Expect `faq` for "Can we bring our dog?", `calendar` for "Is this weekend free?" and `model` for a successful free model reply. A `help-*` response indicates a fallback.

## Database

Run `supabase-schema.sql` in the Supabase SQL editor. RLS is enabled with no
policies, so the public anon key cannot read or write bookings; all access goes
through `/api/*` using the service-role key.

## Deploying (Vercel)

1. Import the repo, framework preset **Next.js**, production branch `main`.
2. Add the four environment variables above for **Production**.
3. Enable **Analytics** in the Vercel project for visitor stats.
4. Deploy, then check: `/` loads, `/book` calendar loads, a test booking appears
   in `/admin` after logging in at `/admin/login`.

See `LAUNCH_PLAN.md` for the full plan.

## Before going live — owner content to confirm

Placeholder values still in the code: `src/data/siteConfig.ts` (phone, WhatsApp
number, map embed, social links, domain), `src/data/testimonials.json`, and the
"4.9/5 (127 reviews)" / "127 Happy Guests" claims in `src/components/home/Hero.tsx`.
