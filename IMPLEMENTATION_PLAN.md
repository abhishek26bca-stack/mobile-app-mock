# React Native + Expo + TypeScript Application Implementation Plan

## 1. Goal

Build a mobile rainwater-calculation and collection-planning application using React Native, Expo, and TypeScript, with an offline-first mobile experience and a FastAPI REST backend.

The application will:

- Calculate estimated rainwater collection from catchment area, rainfall, runoff coefficient, and optional system losses.
- Let authenticated users save, view, edit, and delete plans and calculations.
- Store a local SQLite copy for offline use.
- Synchronize local changes to Supabase PostgreSQL through FastAPI.
- Support a small role model for regular users and administrators.
- Preserve the existing Flutter app as a reference and migration source, not as runtime code to import into React Native.

## 2. System Architecture

```text
Expo / React Native + TypeScript
  -> Expo Router navigation
  -> Zustand or Redux Toolkit state
  -> React Query server cache
  -> SQLite local database
  -> REST API client
       -> FastAPI
          -> Supabase Auth JWT validation
          -> Supabase PostgreSQL
          -> FastAPI service/repository layer
```

Recommended libraries:

- Expo SDK, Expo Router, React Native, TypeScript
- Supabase Auth through the mobile client or delegated FastAPI token validation
- `expo-sqlite` for local storage
- `@tanstack/react-query` for server state
- Zustand or Redux Toolkit for local UI/session state
- `expo-network` or `@react-native-community/netinfo` for connectivity
- `expo-secure-store` for sensitive local session data
- `react-hook-form` and `zod` for validated forms
- FastAPI, Pydantic, SQLAlchemy or SQLModel, Alembic, async PostgreSQL driver, PyJWT, HTTPX, pytest

The mobile app may use Supabase Auth directly for sign-in and obtain the access token, but every backend request must carry that token. FastAPI validates the token and uses PostgreSQL service rules. The client must not trust or receive a service-role key.

## 3. Repository and Folder Structure

The React Native app should live in `mobile/`; FastAPI should live in `backend/`. The Flutter app remains under `Source-Code/` for reference and migration only.

```text
.
├── mobile/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── sign-in.tsx
│   │   │   ├── sign-up.tsx
│   │   │   └── reset-password.tsx
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   ├── calculator.tsx
│   │   │   ├── history.tsx
│   │   │   └── guide.tsx
│   │   ├── plan/
│   │   │   └── [id].tsx
│   │   ├── profile.tsx
│   │   └── _layout.tsx
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── plans.ts
│   │   │   └── calculations.ts
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── forms/
│   │   │   └── calculations/
│   │   ├── database/
│   │   │   ├── client.ts
│   │   │   ├── schema.ts
│   │   │   ├── migrations/
│   │   │   └── repositories/
│   │   ├── domain/
│   │   │   ├── calculation.ts
│   │   │   ├── plan.ts
│   │   │   └── sync.ts
│   │   ├── hooks/
│   │   ├── providers/
│   │   ├── state/
│   │   ├── sync/
│   │   │   ├── engine.ts
│   │   │   ├── queue.ts
│   │   │   └── conflict-resolution.ts
│   │   ├── theme/
│   │   ├── types/
│   │   └── utils/
│   ├── assets/
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── e2e/
│   ├── app.config.ts
│   ├── eas.json
│   ├── package.json
│   └── tsconfig.json
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── auth.py
│   │   │       ├── plans.py
│   │   │       ├── calculations.py
│   │   │       ├── sync.py
│   │   │       └── admin.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── dependencies.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── db/
│   │   └── main.py
│   ├── alembic/
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── security/
│   ├── requirements/
│   └── pyproject.toml
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── docs/
└── IMPLEMENTATION_PLAN.md
```

## 4. Screens and Navigation

Use Expo Router with authentication-gated route groups.

### Route groups

- `(auth)`: sign-in, sign-up, password reset
- `(tabs)`: home/dashboard, calculator, history, guide
- `plan/[id]`: plan details and editing
- `profile`: account and data-management controls

### Screen responsibilities

| Screen | Responsibility |
|---|---|
| Sign in / sign up | Supabase Auth sign-in, sign-up, password reset, validation, and error handling |
| Home | Summary, recent plans, quick calculation entry point, offline status |
| Calculator | Enter catchment area, rainfall, runoff coefficient, losses, and optionally storage target |
| Plan detail | View/edit saved plan and its calculations |
| History | Browse, search, filter, and delete locally cached or synced calculations |
| Guide | Explain rainwater calculations, assumptions, runoff coefficients, and limitations |
| Profile | Account state, sync status, local cache controls, logout |

### Navigation behavior

- Signed-out users are redirected to sign-in.
- Signed-in users enter the tab navigator.
- Offline access remains available for local data and unsynced drafts.
- Auth-required writes are queued when offline and sent after authentication and connectivity return.
- Deep links use Expo Router route conventions and require authorization checks.

## 5. Data Model

Supabase PostgreSQL tables:

### `profiles`

- `id`: UUID, primary key, references `auth.users(id)` with cascade delete
- `display_name`: text, nullable
- `role`: enum/text (`user`, `admin`)
- `created_at`: timestamptz
- `updated_at`: timestamptz

### `plans`

- `id`: UUID, primary key
- `user_id`: UUID, references `profiles(id)` with cascade delete
- `name`: text
- `location_text`: text, nullable
- `notes`: text, nullable
- `created_at`: timestamptz
- `updated_at`: timestamptz
- `deleted_at`: timestamptz, nullable for soft delete

### `calculations`

- `id`: UUID, primary key
- `plan_id`: UUID, nullable references `plans(id)`
- `user_id`: UUID, references `profiles(id)` with cascade delete
- `roof_area_m2`: numeric, positive
- `rainfall_mm`: numeric, positive
- `runoff_coefficient`: numeric, between 0 and 1
- `system_loss_fraction`: numeric, between 0 and 1, default `0`
- `estimated_litres`: numeric, positive
- `calculation_version`: integer
- `created_at`: timestamptz
- `updated_at`: timestamptz
- `deleted_at`: timestamptz, nullable

### `sync_outbox` / server audit

The mobile SQLite outbox should contain local operation records. PostgreSQL should not expose the mobile outbox by default.

Recommended server-side audit fields:

- `created_by`
- `updated_by`
- `created_at`
- `updated_at`

Relationships:

- One auth user owns one profile.
- One user owns many plans.
- One plan may contain many calculations.
- Standalone calculations are allowed by nullable `plan_id`.
- Soft-deleted records are excluded from normal queries and retained for synchronization/audit.

Indexes:

- `plans(user_id, updated_at DESC)`
- `calculations(user_id, created_at DESC)`
- `calculations(plan_id, created_at DESC)`
- unique or partial indexes for active records as needed

## 6. REST API

All authenticated endpoints use `/api/v1` and require `Authorization: Bearer <Supabase access token>` unless explicitly public.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Public liveness/readiness response |
| `POST` | `/auth/session-check` | Validate token and return profile/role |
| `GET` | `/plans` | List the authenticated user's plans |
| `POST` | `/plans` | Create a plan |
| `GET` | `/plans/{id}` | Get one owned plan |
| `PATCH` | `/plans/{id}` | Update one owned plan |
| `DELETE` | `/plans/{id}` | Soft-delete a plan |
| `GET` | `/calculations` | List calculations for the user |
| `POST` | `/calculations` | Create a calculation |
| `GET` | `/calculations/{id}` | Get one calculation |
| `PATCH` | `/calculations/{id}` | Update one calculation |
| `DELETE` | `/calculations/{id}` | Soft-delete a calculation |
| `POST` | `/sync/push` | Accept an idempotent batch of local create/update/delete operations |
| `GET` | `/sync/pull` | Return server changes after a client cursor/timestamp |
| `GET` | `/admin/users` | Admin-only user/profile listing |
| `PATCH` | `/admin/users/{id}/role` | Admin-only role update |

API behavior:

- Pydantic models validate all request and response shapes.
- Server calculates `estimated_litres`; clients cannot set it.
- Mutation responses include the canonical server record and updated timestamp.
- All mutations are idempotent using an operation ID or client record ID.
- Pagination uses cursor or keyset pagination.
- Error responses use a stable problem-details shape.
- Rate limiting and request-size limits are configured at the gateway or FastAPI layer.

## 7. Security and Roles

Roles:

- `user`: read/write only their own plans and calculations
- `admin`: operational read access and role-management capabilities

Security rules:

- Never bundle Supabase service-role keys or database passwords in the Expo app.
- Validate Supabase JWT signature, issuer, audience, expiry, and subject in FastAPI.
- Enforce ownership in every repository query, even if a row-level security rule exists.
- Use Supabase RLS as defense in depth for direct database access.
- Restrict CORS to explicitly configured origins.
- Store refresh tokens securely and avoid logging bearer tokens or sensitive form data.
- Encrypt or protect sensitive local session values with `expo-secure-store`.
- Use HTTPS in every environment.
- Add input limits, SQL parameterization, and strict numeric bounds.
- Never accept a `user_id` or `role` supplied by a normal user mutation.
- Admin role changes require a protected admin endpoint and audit trail.

Suggested RLS:

- Profiles: users select/update only their own row.
- Plans/calculations: users select/insert/update/delete only rows whose `user_id` matches `auth.uid()`.
- Admin policies are separate and narrowly scoped.

## 8. Offline Storage and Synchronization

SQLite tables:

- `profiles_cache`
- `plans`
- `calculations`
- `sync_outbox`
- `sync_metadata`
- `conflict_records`

The local schema mirrors server fields plus:

- `sync_state`: `clean`, `pending_create`, `pending_update`, `pending_delete`
- `base_updated_at`
- `local_updated_at`
- `operation_id`
- `last_error`

Sync rules:

1. Reads come from SQLite immediately.
2. Writes update SQLite and append an idempotent outbox operation in one local transaction.
3. The sync engine waits for connectivity and valid authentication.
4. Push batches are sent to `/sync/push`.
5. Server applies each operation by idempotency key and ownership.
6. Pull uses a cursor or `updated_at` checkpoint.
7. Clean server records replace local records; deleted records are tombstoned.
8. Sync metadata advances only after successful pull/push completion.

Conflict policy:

- Record-level last-write-wins using server `updated_at` is the default.
- Preserve both versions in `conflict_records` when a local update and server update differ.
- Let the user resolve true conflicts in plan/detail UI.
- Never silently overwrite a remotely deleted record.
- Delete operations are tombstoned and synchronized.

The UI must show an offline indicator and pending-sync count.

## 9. Calculation Logic

The canonical formula is:

```text
estimated litres =
  roof area (m²)
  × rainfall (mm)
  × runoff coefficient
  × (1 - system loss fraction)
```

Because 1 mm over 1 m² equals 1 litre, no unit conversion is required.

Validation:

- Roof area: greater than 0
- Rainfall: greater than 0
- Runoff coefficient: 0 < value <= 1
- System loss fraction: 0 <= value < 1
- Calculated result: finite and within configured bounds

Calculation logic must be shared as a domain contract and independently tested on client and server. The server remains authoritative and recomputes the result rather than trusting client values.

## 10. Testing Plan

### Mobile tests

- Unit: calculation formula, validation, date/cursor logic, conflict resolution
- Component: forms, navigation guards, offline state, sync status
- Integration: SQLite repository, outbox, React Query cache, API client
- E2E: sign-in, calculator, save, offline save, reconnect, sync, history, logout
- Accessibility: labels, touch targets, text scaling, screen reader behavior

### Backend tests

- Unit: Pydantic validation and calculation services
- Integration: PostgreSQL repositories, migrations, ownership queries
- API: endpoint status codes, pagination, idempotency, auth, rate limits
- Security: cross-user access denial, role escalation denial, malformed JWT handling
- Sync: push/pull cursor behavior, tombstones, retries, duplicate operations

### Supabase tests

- RLS tests for user isolation and admin-only operations
- Migration rollback or forward-compatibility checks
- Auth callback and token-expiry tests

### Flutter migration tests

- Compare calculation outputs and validation against Flutter behavior
- Compare screen flows and navigation labels
- Verify no Flutter runtime package or Dart source is imported into Expo

## 11. Flutter Migration Plan

The Flutter app is a visual and product-reference source only:

1. Inventory existing Flutter screens, widgets, routes, theme tokens, and state.
2. Map Flutter navigation to Expo Router route groups.
3. Recreate Material 3 visual intent using React Native components and an Expo-compatible design system.
4. Reimplement calculation/domain logic in TypeScript and test it against Flutter outputs.
5. Recreate the four primary screens and bottom navigation.
6. Preserve user-facing copy and assets where licensing permits.
7. Replace Flutter `shared_preferences` intent with AsyncStorage/SecureStore and SQLite as appropriate.
8. Do not import Flutter widgets, Dart code, Flutter plugins, or Flutter Android code into React Native.
9. Run migration parity tests for calculation formula, validation, and navigation.
10. Keep Flutter source read-only until React Native parity is accepted.

## 12. Delivery Milestones

1. **M1 - Foundations**: Expo TypeScript app, Expo Router, theme, auth shell, environment configuration.
2. **M2 - Domain**: calculation model, validation, unit tests, guide copy.
3. **M3 - Local-first**: SQLite schema/repositories, offline history, save/edit/delete flows.
4. **M4 - Backend**: FastAPI project, Supabase setup, migrations, authenticated CRUD.
5. **M5 - Sync**: push/pull sync, idempotency, retry, conflict handling.
6. **M6 - Security**: RLS, JWT validation, role checks, rate limiting, security tests.
7. **M7 - Quality**: mobile/backend tests, E2E, accessibility, CI, production build.
8. **M8 - Migration parity**: Flutter behavior comparison and final migration report.

## 13. Verification and Acceptance Criteria

- Mobile TypeScript compilation succeeds without errors.
- Mobile unit/component/integration tests pass.
- Backend tests and security tests pass.
- Expo Android/iOS builds and web export, where applicable, succeed.
- Offline create/update/delete operations persist and synchronize after reconnect.
- Duplicate sync operations do not duplicate server records.
- One user cannot read or mutate another user's plans/calculations.
- Admin endpoints reject normal users.
- Supabase RLS and FastAPI ownership checks both pass.
- Flutter calculation behavior is reproduced and documented.
- No service-role key or database secret is present in the Expo bundle.
