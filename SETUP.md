# Setup Instructions

## First-time setup

Run these commands after cloning:

```bash
# Install dependencies (generates pnpm-lock.yaml)
pnpm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local — at minimum set:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/civil_platform
# DIRECT_DATABASE_URL=postgresql://postgres:password@localhost:5432/civil_platform
# JWT_ACCESS_SECRET=<generate with: openssl rand -hex 32>
# JWT_REFRESH_SECRET=<generate with: openssl rand -hex 32>
# REVALIDATE_SECRET=<generate with: openssl rand -hex 16>

# Generate Prisma client
pnpm db:generate

# Run database migrations
pnpm db:migrate

# Seed sample data
pnpm db:seed

# Start development server
pnpm dev
```

## Quick credential generation

```bash
# Generate secrets (run in terminal)
openssl rand -hex 32  # Use twice for JWT_ACCESS_SECRET and JWT_REFRESH_SECRET
openssl rand -hex 16  # Use for REVALIDATE_SECRET
```

## Demo Login

After seeding:
- URL: http://localhost:3000/login
- Super Admin: admin@structurepro.com / Admin@123456
- Editor: editor@structurepro.com / Editor@123456
