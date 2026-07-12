# JobHub AI — AI-Powered Job Aggregator Platform

A production-ready, full-stack web application that aggregates job listings from multiple platforms and uses an AI matching engine to surface the best opportunities for each user.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat-square&logo=prisma)

---

## Features

- 🤖 **AI Match Engine** — scores every job against your preferences (title 40%, skills 25%, salary 15%, setup 10%, experience 5%, location 5%)
- 🔍 **Aggregated Search** — results across Indeed, LinkedIn, JobStreet (extensible to any provider)
- 🔖 **Bookmarks & Hidden Jobs** — persisted locally via Zustand, synced to DB for authenticated users
- 🔔 **Notifications** — new job alerts, application views, salary updates, weekly digest
- 📊 **Dashboard** — salary trends, skills heatmap, provider breakdown, work-setup pie chart
- 🔐 **Auth** — Google, GitHub, Email Magic Link via Auth.js v5
- 📱 **Mobile-first** — responsive dark-mode UI matching the design mockups
- ⚡ **Performance** — Server Components, PPR, React Suspense, infinite scroll, virtualized lists
- 🛡️ **Security** — rate limiting, CSRF protection, input validation via Zod, CSP headers

---

## Tech Stack

| Layer      | Tech                                        |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 15+ (App Router)                    |
| Language   | TypeScript 5                                |
| Styling    | Tailwind CSS v4, shadcn/ui, Radix UI        |
| Animations | Framer Motion                               |
| State      | Zustand (client) + TanStack Query (server)  |
| Forms      | React Hook Form + Zod                       |
| Charts     | Recharts                                    |
| Auth       | Auth.js v5 (NextAuth)                       |
| ORM        | Prisma 5                                    |
| Database   | PostgreSQL                                  |
| Testing    | Vitest + React Testing Library + Playwright |
| Deployment | Vercel + Neon/Supabase                      |

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+ (or use Docker)
- npm / pnpm

### 1. Clone & Install

```bash
git clone https://github.com/your-org/jobhub.git
cd jobhub
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill in the required values in `.env.local`:

| Variable             | Description                               |
| -------------------- | ----------------------------------------- |
| `DATABASE_URL`       | PostgreSQL connection string              |
| `AUTH_SECRET`        | Random secret (`openssl rand -base64 32`) |
| `AUTH_GOOGLE_ID`     | Google OAuth client ID                    |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret                |
| `AUTH_GITHUB_ID`     | GitHub OAuth App client ID                |
| `AUTH_GITHUB_SECRET` | GitHub OAuth App client secret            |
| `AUTH_RESEND_KEY`    | Resend API key (magic link emails)        |

> **Note:** The app runs with mock data without any provider API keys.

### 3. Database Setup

```bash
# Run migrations
npm run db:migrate

# Seed with demo data
npm run db:seed

# Optional: Open Prisma Studio
npm run db:studio
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:2026](http://localhost:2026).

---

## Docker

```bash
# Start the full stack (app + mysql)
docker-compose up -d

# Apply migrations
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npx tsx prisma/seed.ts
```

---

## Project Structure

```
jobhub/
├── app/
│   ├── (auth)/            # Login, register pages (no sidebar)
│   ├── (main)/            # Authenticated pages (with sidebar)
│   │   ├── home/          # Dashboard landing page
│   │   ├── search/        # Job search with filters
│   │   ├── saved/         # Bookmarked jobs
│   │   ├── alerts/        # Notifications
│   │   ├── dashboard/     # Analytics charts
│   │   ├── profile/       # User profile & settings
│   │   ├── settings/      # App settings
│   │   ├── onboarding/    # Multi-step preference setup
│   │   └── jobs/[id]/     # Job detail (opens original URL)
│   └── api/               # Route handlers
├── components/
│   ├── ui/                # Base UI primitives (button, card, badge…)
│   ├── jobs/              # JobCard, JobCardSkeleton, EmptyState
│   ├── search/            # SearchBar
│   ├── filters/           # FilterChips, FilterDrawer
│   ├── dashboard/         # StatsCard
│   ├── layout/            # Sidebar, BottomNav
│   └── shared/            # CompanyCard
├── lib/
│   ├── matching.ts        # AI match scoring engine
│   ├── mock-data.ts       # Seed/mock jobs (no API keys needed)
│   ├── prisma.ts          # Prisma client singleton
│   ├── utils.ts           # Shared utilities
│   ├── validations.ts     # Zod schemas
│   └── rate-limit.ts      # In-memory rate limiter
├── services/
│   └── providers/         # Job provider adapters
│       ├── base.ts        # IJobProvider interface
│       ├── indeed/        # Indeed adapter (mock-first)
│       ├── linkedin/      # LinkedIn adapter
│       └── jobstreet/     # JobStreet adapter
├── store/                 # Zustand stores (jobs, search, prefs, UI)
├── types/                 # Shared TypeScript interfaces
├── prisma/
│   ├── schema.prisma      # DB schema
│   └── seed.ts            # Demo data seeder
└── __tests__/             # Vitest unit + Playwright e2e
```

---

## API Reference

| Method         | Endpoint              | Description          |
| -------------- | --------------------- | -------------------- |
| GET            | `/api/jobs`           | List/filter jobs     |
| GET            | `/api/jobs/search?q=` | Instant search       |
| GET            | `/api/jobs/[id]`      | Job detail           |
| GET/POST/PATCH | `/api/preferences`    | User job preferences |
| GET/POST       | `/api/bookmarks`      | Manage bookmarks     |
| DELETE         | `/api/bookmarks/[id]` | Remove bookmark      |
| GET/POST       | `/api/hidden`         | Manage hidden jobs   |
| DELETE         | `/api/hidden/[id]`    | Restore hidden job   |
| GET            | `/api/dashboard`      | Dashboard stats      |
| GET/PATCH      | `/api/profile`        | User profile         |

---

## Adding a New Job Provider

1. Create `services/providers/<name>/index.ts` extending `BaseJobProvider`
2. Implement `searchJobs()`, `normalizeJob()`, `fetchDetails()`
3. Register in `services/aggregator.ts`

```typescript
// services/providers/glassdoor/index.ts
export class GlassdoorProvider extends BaseJobProvider {
    readonly name = "glassdoor";

    async searchJobs(filters: SearchFilters): Promise<Job[]> {
        // call Glassdoor API / scraper
    }

    normalizeJob(data: unknown): Job {
        // map Glassdoor fields → Job interface
    }

    async fetchDetails(id: string): Promise<JobDetails> {
        // ...
    }
}
```

---

## AI Matching Engine

Located in `lib/matching.ts`. Weights:

| Signal     | Weight |
| ---------- | ------ |
| Job Title  | 40%    |
| Skills     | 25%    |
| Salary     | 15%    |
| Work Setup | 10%    |
| Experience | 5%     |
| Location   | 5%     |

Excluded keywords score `0` immediately.

---

## Deployment

### Vercel

```bash
vercel --prod
```

Set all environment variables in the Vercel dashboard.

### Environment for Production

```bash
AUTH_SECRET=$(openssl rand -base64 32)
DATABASE_URL=mysql://user:password@host:3306/jobhub    # PlanetScale or managed MySQL
AUTH_TRUST_HOST=true
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## Testing

```bash
# Unit tests
npm test

# UI mode
npm run test:ui

# E2E tests (requires running dev server)
npm run test:e2e
```

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit with conventional commits: `git commit -m "feat: add glassdoor provider"`
4. Push and open a PR

---

## License

MIT
