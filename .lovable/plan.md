

## Plan: Integrate External Organization Stats into Admin Dashboard

### Overview
Create an edge function to securely proxy the external organization API (hiding the API key), add a React Query hook to fetch from it, and display the data as additional stat cards on the dashboard.

### Step 1: Store the external API key as a secret
- Use the `add_secret` tool to store `ORG_API_KEY` with the value provided
- Also store `ORG_API_URL` = `https://auwhcdpppldjlcaxzsme.supabase.co/functions/v1/organization-api/stats`

### Step 2: Create edge function `organization-stats-proxy`
- File: `supabase/functions/organization-stats-proxy/index.ts`
- Reads `ORG_API_KEY` and `ORG_API_URL` from secrets
- Validates the caller is an authenticated admin (using `getClaims()` + `has_role` check via Supabase client)
- Fetches from the external API with the `x-api-key` header
- Returns the JSON response with CORS headers
- Add to `supabase/config.toml` with `verify_jwt = false`

### Step 3: Add `useOrgStats` hook
- In `src/hooks/useAdminData.ts`, add a new hook that calls the edge function via `supabase.functions.invoke('organization-stats-proxy')`
- React Query with same patterns (staleTime, retry, error handling)

### Step 4: Update Dashboard to display org stats
- In `src/pages/admin/Dashboard.tsx`, call `useOrgStats()` alongside existing `useAdminStats()`
- Render additional stat cards in a new section below the existing ones (or merged into the grid depending on the shape of the API response)
- Include skeleton loading and error states matching existing patterns

### Technical Details
- The API key is never exposed to the client — only the edge function has access
- The edge function enforces admin-only access
- Since I don't know the exact response shape, I'll fetch it from the edge function after deployment to determine the card layout

