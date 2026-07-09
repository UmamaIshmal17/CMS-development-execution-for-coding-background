# Northline CMS

A full-stack content management system with:

- **backend/** — Node.js + Express REST API, PostgreSQL via Prisma ORM, JWT + bcrypt auth
- **admin/** — React (Vite) + Material UI admin panel for managing content, role-based access
- **frontend/** — Next.js public-facing site that consumes the CMS API

Content modules: **Blog**, **Services**, **Careers** — each with full CRUD, draft/published/archived
status, and image uploads.

---

## 1. Prerequisites

- Node.js 18+ and npm
- A PostgreSQL 14+ database (local install, Docker, or a hosted service like Supabase/Railway/RDS)

---

## 2. Backend setup

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set `DATABASE_URL` to your PostgreSQL connection string, e.g.:

```
DATABASE_URL="postgresql://cms_user:cms_password@localhost:5432/cms_db?schema=public"
```

Set `JWT_SECRET` and `REFRESH_TOKEN_SECRET` to two different long random strings
(e.g. `openssl rand -hex 32`).

Install dependencies and run migrations:

```bash
npm install
npx prisma migrate dev --name init
npm run seed        # creates an initial admin user (see console output for credentials)
npm run dev          # starts the API on http://localhost:4000
```

The seed script prints the generated admin email/password — **log in and change it immediately.**
You can override the seeded credentials by setting `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
before running `npm run seed`.

### API overview

| Method | Route | Auth | Notes |
|---|---|---|---|
| POST | `/api/auth/login` | — | Returns access + refresh tokens |
| POST | `/api/auth/register` | ADMIN | Creates a new staff user |
| GET | `/api/auth/me` | any | Current user profile |
| GET/POST/PATCH/DELETE | `/api/blog`, `/api/services`, `/api/careers` | staff (role-gated) | Full CRUD |
| GET | `/api/blog/public`, `/.../public/:slug` | — | Published-only, used by the Next.js site |
| POST | `/api/media/upload` | staff | Image upload, returns a public URL |
| GET/PATCH/DELETE | `/api/users` | ADMIN | User & role management |

Roles (least → most privileged): `VIEWER < AUTHOR < EDITOR < ADMIN`.
- **AUTHOR** can create/edit their own content.
- **EDITOR** can additionally delete content and edit others' content.
- **ADMIN** can additionally manage users and roles.

---

## 3. Admin panel setup

```bash
cd admin
cp .env.example .env    # points VITE_API_URL at your backend
npm install
npm run dev              # starts on http://localhost:5173
```

Log in with the seeded admin credentials. From **Users** (admin-only) you can invite additional
staff and assign roles.

---

## 4. Public frontend setup

```bash
cd frontend
cp .env.example .env    # points NEXT_PUBLIC_API_URL at your backend
npm install
npm run dev               # starts on http://localhost:3000
```

The homepage, `/blog`, `/services`, and `/careers` pull live data from the CMS's public API
endpoints and only ever display `PUBLISHED` content.

---

## 5. Production notes

- Set `NODE_ENV=production` on the backend and put it behind HTTPS (e.g. via a reverse proxy).
- Serve uploaded images from persistent storage — the default setup writes to
  `backend/src/uploads`; for production consider swapping this for S3/Cloud Storage.
- Update `CLIENT_ORIGIN` / `FRONTEND_ORIGIN` in the backend `.env` to your real domains (used for CORS).
- Update `next.config.mjs` `images.remotePatterns` to your production API/CDN hostname so
  Next.js's image optimizer is allowed to load uploaded images.
- Rotate `JWT_SECRET` / `REFRESH_TOKEN_SECRET` and store them in a secrets manager, not in source control.
- Run `npx prisma migrate deploy` (not `migrate dev`) when deploying schema changes to production.

---

## 6. Project structure

```
cms-project/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # User, BlogPost, Service, Career, Media models
│   │   └── seed.js
│   ├── src/
│   │   ├── config/db.js       # Prisma client
│   │   ├── middleware/        # auth, upload, error handling, validation
│   │   ├── controllers/       # auth, blog, service, career, user, media
│   │   ├── routes/            # Express routers (incl. shared CRUD factory)
│   │   ├── utils/             # slug generation, error class, CRUD factory
│   │   └── index.js           # app entry point
│   └── .env.example
├── admin/
│   ├── src/
│   │   ├── api/                # axios client + typed API helpers
│   │   ├── components/         # Layout, ProtectedRoute, ContentListPage, editors
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/               # Login, Dashboard, Blog/Services/Careers, Users
│   │   └── theme/theme.js
│   └── .env.example
├── frontend/
│   ├── app/
│   │   ├── blog/, services/, careers/   # index + [slug] pages
│   │   └── layout.jsx, page.jsx
│   ├── components/             # Header, Footer, PostCard, EmptyState
│   ├── lib/api.js              # fetch helpers against the public API
│   └── .env.example
└── README.md
```

---

## 7. Known limitations / next steps

This is a working MVP scaffold, not a hardened production system. Before going live, consider:

- Adding automated tests (unit + integration) for the API and both frontends
- Adding pagination controls in the admin DataGrid UI (server pagination is already supported by the API)
- Adding a password-reset flow (currently an ADMIN must reset a user's password manually)
- Moving image storage to a CDN/object store instead of local disk
- Adding CSRF protection if you introduce cookie-based auth (current setup uses bearer tokens, which are not CSRF-vulnerable by default)
- Adding audit logging for content changes
