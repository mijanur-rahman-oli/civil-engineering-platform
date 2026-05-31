# StructurePro Civil Engineering Platform

A production-ready, full-stack web application for a civil engineering firm. Built with Next.js 15, TypeScript, PostgreSQL (Prisma), Tailwind CSS, and shadcn/ui.

## 🏗️ Features

### Public Website
- **Homepage** — Hero, services, featured projects, stats, CTA
- **Projects Portfolio** — Filterable by category, individual project pages
- **Blog / CMS** — MDX-based articles with reading time, author attribution
- **Careers** — Job listings with full application form
- **Services** — Detailed service descriptions
- **About** — Team, timeline, certifications
- **Contact** — Lead capture form with validation

### Admin Dashboard
- **Dashboard** — KPI stats, recent leads, quick actions
- **Projects CRUD** — Create, edit, publish, archive projects
- **Leads CRM** — Pipeline management, activity tracking
- **Blog CMS** — Post editor with status management
- **Careers** — Job postings and application tracking
- **Media Library** — Asset management with S3 integration
- **User Management** — Role-based access control
- **Site Settings** — Global configuration

### Infrastructure
- 🔐 **JWT Auth** — Access + refresh tokens, httpOnly cookies
- 🛡️ **RBAC** — SUPER_ADMIN / ADMIN / EDITOR / VIEWER
- 📊 **Prisma ORM** — Type-safe PostgreSQL access
- ⚡ **Caching** — Next.js Data Cache + Redis (Upstash)
- 📧 **Email** — Resend for transactional emails
- 🗃️ **S3 Storage** — AWS S3 + CloudFront CDN
- 📈 **SEO** — Metadata, sitemap, robots, OpenGraph
- 🐳 **Docker** — Multi-stage production build
- 🔄 **CI/CD** — GitHub Actions → Vercel

---

## 🚀 Quick Start

### Prerequisites
- Node.js 22+
- pnpm 9+
- PostgreSQL 16+

### 1. Install
```bash
git clone <repo-url>
cd civil-engineering-platform
pnpm install
```

### 2. Environment
```bash
cp .env.example .env.local
# Edit .env.local with your database and secret values
```

### 3. Database
```bash
pnpm db:generate        # Generate Prisma client
pnpm db:migrate         # Run migrations
pnpm db:seed            # Seed with sample data
```

### 4. Run Dev Server
```bash
pnpm dev
# Open http://localhost:3000
```

### 5. Admin Login
After seeding:
- **Super Admin:** `admin@structurepro.com` / `Admin@123456`
- **Editor:** `editor@structurepro.com` / `Editor@123456`
- Admin panel: `http://localhost:3000/login`

---

## 🐳 Docker

```bash
cp .env.example .env.local
# Fill in required env vars

docker-compose -f infrastructure/docker/docker-compose.yml up -d
```

---

## 🧪 Testing

```bash
pnpm test              # Unit tests (Vitest)
pnpm test:coverage     # Coverage report
pnpm e2e               # End-to-end (Playwright)
```

---

## 📁 Project Structure

```
├── apps/web/            # Next.js 15 application
│   ├── app/             # App Router pages & API routes
│   │   ├── (marketing)/ # Public pages
│   │   ├── (auth)/      # Login / Register
│   │   ├── (dashboard)/ # Admin panel
│   │   └── api/         # API routes
│   ├── components/      # React components
│   │   ├── ui/          # shadcn/ui primitives
│   │   ├── common/      # Header, Footer, Sidebar
│   │   └── features/    # Feature-specific components
│   └── lib/             # Utilities, services, validation
├── packages/
│   ├── db/              # Prisma schema + seed
│   └── types/           # Shared TypeScript types
├── infrastructure/
│   ├── docker/          # Dockerfile + compose
│   └── nginx/           # Reverse proxy config
└── tests/               # Unit + E2E tests
```

---

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy — zero-config with Next.js

### AWS ECS / Self-hosted
1. Build Docker image: `docker build -f infrastructure/docker/Dockerfile -t civil-platform .`
2. Push to ECR
3. Deploy via ECS Fargate with RDS Aurora + ElastiCache

---

## 🔑 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection (via PgBouncer) | ✅ |
| `DIRECT_DATABASE_URL` | Direct PostgreSQL (for migrations) | ✅ |
| `JWT_ACCESS_SECRET` | 64+ char secret for access tokens | ✅ |
| `JWT_REFRESH_SECRET` | 64+ char secret for refresh tokens | ✅ |
| `REVALIDATE_SECRET` | Secret for cache revalidation endpoint | ✅ |
| `AWS_S3_BUCKET` | S3 bucket for media uploads | ⚡ |
| `CLOUDFRONT_DOMAIN` | CDN domain for media serving | ⚡ |
| `RESEND_API_KEY` | Resend API key for emails | ⚡ |
| `UPSTASH_REDIS_REST_URL` | Redis URL for API caching | ⚡ |
| `SENTRY_DSN` | Sentry DSN for error tracking | ⚡ |

✅ = Required · ⚡ = Optional/Recommended for production

---

## 🛡️ Security

- All passwords hashed with bcrypt (cost 12)
- JWT tokens stored in httpOnly cookies
- CSRF protection via SameSite cookies
- SQL injection prevention via Prisma parameterized queries
- XSS protection via DOMPurify + CSP headers
- Rate limiting on API routes and contact form
- Security headers set in Next.js middleware

---

## 📝 License

MIT — Built to 2026 production standards.
