

## Admin Dashboard Refactor Plan

The current admin dashboard is functional but has several areas that can be improved for best practices. Here's what I'll address:

### Issues Identified

1. **No error handling** — All data fetches silently fail; no error states shown to users
2. **No data refresh mechanism** — Data is fetched once on mount with no way to refresh
3. **No search/filtering** — Tables have no search capability for contacts, calls, or users
4. **No pagination** — All tables load everything at once (will break at scale with Supabase's 1000-row limit)
5. **Raw `useEffect` + `useState` for data fetching** — Should use React Query (already installed) for caching, refetching, loading/error states
6. **No responsive table handling** — Tables overflow on mobile without horizontal scroll indicators
7. **Dashboard stats lack trend indicators** — No comparison to previous period
8. **No empty state consistency** — Mixed patterns across pages

### Refactor Plan

**1. Migrate all data fetching to React Query hooks**
- Create `src/hooks/useAdminData.ts` with custom hooks: `useAdminStats`, `useVoiceCalls`, `useContacts`, `useAdminUsers`
- Each hook handles loading, error, and refetch states automatically
- Add proper error boundaries and retry logic

**2. Add search and filtering to all table views**
- Voice Calls: search by caller name, filter by status
- Contacts: search by name/email, filter by status
- Users: search by name/company

**3. Add pagination to all tables**
- Use Supabase `.range()` for server-side pagination
- Show page controls with total count

**4. Improve Dashboard overview page**
- Add percentage change indicators vs. previous 30 days
- Add a "last updated" timestamp with manual refresh button
- Improve chart tooltips and formatting

**5. Add error states and loading skeletons**
- Replace plain spinners with skeleton loaders for better perceived performance
- Show error cards with retry buttons when fetches fail

**6. Improve mobile responsiveness**
- Wrap tables in horizontal scroll containers with visual indicators
- Stack stat cards properly on small screens (already done mostly)

### Files to Create/Modify

- **Create** `src/hooks/useAdminData.ts` — React Query hooks for all admin data
- **Modify** `src/pages/admin/Dashboard.tsx` — Use hooks, add trend indicators, refresh button
- **Modify** `src/pages/admin/VoiceCalls.tsx` — Use hooks, add search/filter/pagination
- **Modify** `src/pages/admin/Contacts.tsx` — Use hooks, add search/filter/pagination
- **Modify** `src/pages/admin/AdminUsers.tsx` — Use hooks, add search

