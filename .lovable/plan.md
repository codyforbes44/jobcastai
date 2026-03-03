

## Plan: Full Organization API Integration (Jobs, Clients, Applications, Stats)

### Overview
Expand the current single-endpoint proxy into a generic organization API proxy supporting all 4 endpoints, then build dedicated admin pages for Jobs, Clients, and Applications with the same quality patterns (tables, search, pagination, skeletons, error states) already used throughout the dashboard.

### Step 1: Refactor edge function to generic proxy
- Modify `supabase/functions/organization-stats-proxy/index.ts` (or rename conceptually) to accept a `path` query parameter
- Validate the path is one of: `stats`, `jobs`, `clients`, `applications`
- Construct the URL as `ORG_API_URL + "/" + path` (update `ORG_API_URL` secret to the base URL without `/stats`)
- Keep existing auth + admin role check unchanged

### Step 2: Update `ORG_API_URL` secret
- Change value to the base URL (without the `/stats` suffix) so paths can be appended dynamically

### Step 3: Add data hooks in `useAdminData.ts`
- Refactor `useOrgStats` to pass `path: "stats"` to the proxy
- Add `useOrgJobs`, `useOrgClients`, `useOrgApplications` hooks — each calls the same edge function with its respective path
- All hooks follow existing React Query patterns (staleTime, retry, error handling)

### Step 4: Create admin pages
- **`src/pages/admin/OrgJobs.tsx`** — Table view of jobs with search, pagination, detail dialog
- **`src/pages/admin/OrgClients.tsx`** — Table view of clients with search, pagination
- **`src/pages/admin/OrgApplications.tsx`** — Table view of applications with search, pagination, status badges
- Each page follows exact same patterns as `VoiceCalls.tsx` and `Contacts.tsx` (skeletons, empty states, error states, debounced search)

### Step 5: Wire up routing and navigation
- Add routes in `App.tsx`: `/admin/jobs`, `/admin/clients`, `/admin/applications`
- Add nav items in `AdminLayout.tsx` with appropriate icons (Briefcase, Building2, FileText)

### Technical Details
- Single edge function handles all 4 endpoints via path parameter — no duplication
- Path whitelist prevents arbitrary URL access through the proxy
- Since the API response shapes are unknown, I'll deploy first, call each endpoint to inspect the response, then build properly typed table columns
- The dashboard's existing org stats section continues working via the same proxy

