---
name: Admin CMS architecture
description: Portfolio admin panel — auth, project reordering, content overrides, DB schema, and how all pieces connect
---

## Auth
- Cookie-based: `admin_session=true` signed with `SESSION_SECRET` via `cookie-parser`
- Password stored in `ADMIN_PASSWORD` env secret; checked server-side on POST `/api/admin/login`
- 30-day cookie expiry; `httpOnly`, `sameSite: lax`
- No session store — just a signed cookie value

## API routes (all under `/api`)
- `POST /admin/login` — password check → set signed cookie
- `POST /admin/logout` — clear cookie
- `GET /admin/me` — auth check (returns 401 if not authed)
- `GET/PUT /admin/project-order` — load/save project sort order (auth required)
- `GET/PUT /admin/overrides` — load/save per-project field overrides (auth required)
- `GET /projects/config` — **public** — returns `{ order, overrides }` for the portfolio frontend

## Database (`portfolio_settings` table)
- Schema: `key TEXT PK, value JSONB, updated_at TIMESTAMP`
- Two rows used: `project_order` (array of project IDs) and `project_overrides` (object keyed by project ID)
- Drizzle schema in `lib/db/src/schema/index.ts`

## Frontend hooks
- `useProjects()` in `artifacts/portfolio/src/hooks/use-projects.ts`
  - Fetches `/api/projects/config` via React Query (5-min stale time)
  - Falls back to hardcoded default order if API unreachable
  - Returns projects sorted by saved order + field overrides merged on top
- Used in both `home.tsx` and `work.tsx` (`const projects = useProjects()`)

## Admin page
- Route: `/admin` — uses standalone layout (no portfolio Navbar/Footer)
- File: `artifacts/portfolio/src/pages/admin.tsx`
- Two tabs: Reorder (dnd-kit drag-and-drop) and Edit Content (per-project form fields)
- Editable fields per project: title, description, impact, category, year, heroImage path
- Case study prose (the custom TSX components) is NOT editable via admin — requires code change

## Resume page
- Route: `/resume` — standalone layout
- File: `artifacts/portfolio/src/pages/resume.tsx`
- PDF at `artifacts/portfolio/public/resume.pdf` → served at `/resume.pdf`
- Shows placeholder card if PDF is missing; downloads as `Sachin_Raj_Resume.pdf`

## What's NOT yet in the admin
- Homepage text (hero copy, pull quote, stats)
- About page bio
- Contact information
- Case study prose/images

**Why:** These require either a generic content model or inline editing, which is a larger phase 2 effort.
