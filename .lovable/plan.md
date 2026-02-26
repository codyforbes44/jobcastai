

# Admin Dashboard & Authentication System

## Overview
Build a full authentication system with user profiles and an admin-only dashboard for managing voice call logs, contact form submissions, and users. The public-facing landing page remains unchanged.

## Architecture

```text
/                  --> Public landing page (unchanged)
/auth              --> Login / Sign-up page
/admin             --> Protected admin dashboard
/admin/calls       --> Voice call logs & transcripts
/admin/contacts    --> Contact form submissions
/admin/users       --> User management
/reset-password    --> Password reset page
```

---

## Phase 1: Database Schema

### Tables to create:

1. **profiles** - stores user display info
   - `id` (uuid, FK to auth.users, PK)
   - `full_name` (text)
   - `company` (text, nullable)
   - `avatar_url` (text, nullable)
   - `created_at`, `updated_at`
   - Auto-created via trigger on signup

2. **user_roles** - admin role management
   - `id` (uuid, PK)
   - `user_id` (uuid, FK to auth.users)
   - `role` (app_role enum: admin, user)
   - Unique constraint on (user_id, role)

3. **voice_calls** - logs every voice demo session
   - `id` (uuid, PK)
   - `user_id` (uuid, nullable FK to auth.users) - null for anonymous demo users
   - `caller_name` (text, nullable)
   - `status` (text: completed, in_progress, failed)
   - `duration_seconds` (integer, nullable)
   - `started_at`, `ended_at` (timestamptz)
   - `metadata` (jsonb, nullable) - for any extra agent data

4. **voice_transcripts** - individual transcript entries per call
   - `id` (uuid, PK)
   - `call_id` (uuid, FK to voice_calls)
   - `role` (text: user, agent)
   - `content` (text)
   - `timestamp` (timestamptz)

5. **contact_submissions** - persists contact form data
   - `id` (uuid, PK)
   - `name` (text)
   - `email` (text)
   - `company` (text, nullable)
   - `message` (text)
   - `status` (text: new, reviewed, responded) default 'new'
   - `created_at`

### Security functions:
- `has_role(uuid, app_role)` - security definer function to check admin status without RLS recursion

### RLS Policies:
- **profiles**: Users read/update own; admins read all
- **user_roles**: Admins read all; no public write
- **voice_calls / voice_transcripts**: Admins read all
- **contact_submissions**: Admins read/update all; anonymous insert allowed (for the public form)

---

## Phase 2: Authentication

### Pages & Components:
- `/auth` page with login/signup tabs
- `/reset-password` page for password recovery
- `AuthProvider` context wrapping the app for session state
- `ProtectedRoute` component that checks admin role before rendering dashboard routes

### Auth flow:
- Email/password signup creates profile via DB trigger
- First admin seeded manually via SQL or edge function
- Non-admin users see a "not authorized" message if they try to access `/admin`

---

## Phase 3: Admin Dashboard

### Layout:
- Sidebar navigation (using existing shadcn sidebar components) with sections: Overview, Voice Calls, Contacts, Users
- Header with user avatar, theme toggle, and logout
- Responsive -- collapsible sidebar on mobile

### Dashboard Pages:

**Overview (`/admin`)**
- Summary cards: total calls, total contacts (new), total users
- Recent activity feed

**Voice Calls (`/admin/calls`)**
- Table listing all voice calls: date, caller, duration, status
- Click a row to expand and view full transcript
- Filter by date range and status
- Audio playback placeholder (for future integration)

**Contact Submissions (`/admin/contacts`)**
- Table of all form submissions: date, name, email, company, status
- Click to view full message
- Update status (new / reviewed / responded)

**User Management (`/admin/users`)**
- Table of all users with profile info and role
- Promote/demote admin role
- View user details

---

## Phase 4: Refactoring & Wiring

### Contact Form:
- Refactor `ContactForm.tsx` to save submissions to the `contact_submissions` table instead of just toggling local state

### Voice Demo:
- Refactor `VoiceDemo.tsx` to log call sessions and transcript entries to `voice_calls` and `voice_transcripts` tables on session end

### Routing:
- Add new routes in `App.tsx` for `/auth`, `/admin/*`, `/reset-password`
- Admin routes wrapped in `ProtectedRoute`
- Public routes remain in existing `Layout`

---

## Technical Details

### New files to create:
- `src/contexts/AuthContext.tsx` - auth provider with session management
- `src/components/ProtectedRoute.tsx` - admin route guard
- `src/pages/Auth.tsx` - login/signup page
- `src/pages/ResetPassword.tsx` - password reset page
- `src/pages/admin/AdminLayout.tsx` - sidebar + header layout
- `src/pages/admin/Dashboard.tsx` - overview page
- `src/pages/admin/VoiceCalls.tsx` - call logs page
- `src/pages/admin/CallDetail.tsx` - single call transcript view
- `src/pages/admin/Contacts.tsx` - contact submissions page
- `src/pages/admin/Users.tsx` - user management page

### Files to modify:
- `src/App.tsx` - add auth provider + new routes
- `src/components/ContactForm.tsx` - persist to DB
- `src/components/VoiceDemo.tsx` - log calls/transcripts to DB

### Database migrations:
- 1 migration: create enum, tables, trigger, helper function, and RLS policies

