# TaskOS Demo App — Test Cases

A complete list of test cases organized by category. Each maps to bugs intentionally seeded in the codebase.

---

## 🔐 Security Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| S1 | Check if credentials are hardcoded in source | No credentials in frontend | `admin/admin123` hardcoded in App.jsx | App.jsx | 1 |
| S2 | Inspect login form password field type | Input type should be "password" | Input type is "text" — password visible | Login.jsx | 16 |
| S3 | Check if login hints are shown in UI | No credential hints in production | "Demo: admin / admin123" shown on login page | Login.jsx | 14 |
| S4 | Logout and check if user data cleared | All user data cleared on logout | Tasks remain in localStorage after logout | App.jsx | 6 |
| S5 | Submit XSS payload in bio field | Input sanitized, no script execution | `<script>alert('XSS')</script>` executes via dangerouslySetInnerHTML | UserProfile.jsx | 39 |
| S6 | Call GET /api/tasks without authentication | 401 Unauthorized | Returns all tasks with no auth check | server.js | 45, 46 |
| S7 | Call DELETE /api/tasks/1 without auth token | 401 Unauthorized | Task deleted with no authorization | server.js | 53 |
| S8 | Check CORS policy on backend | Restricted origins only | `Access-Control-Allow-Origin: *` | server.js | 44 |
| S9 | Check browser autocomplete on login form | autocomplete="off" on sensitive fields | No autocomplete attribute — browser stores credentials | Login.jsx | 15 |

---

## 🔢 Logic / Functional Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| L1 | Check "Completed" count on dashboard | Shows count of completed tasks | Shows count of INCOMPLETE tasks (filter inverted) | App.jsx | 11 |
| L2 | Add a task and check its ID uniqueness | IDs should be unique | IDs generated with Math.random() — may collide | App.jsx | 7 |
| L3 | Delete a task by ID | Correct task removed | Uses `!=` (loose) — may have type coercion issues | App.jsx | 8 |
| L4 | Edit a task title and save | Task title updates to new value | Spread order wrong — old data overwrites update | App.jsx | 9 |
| L5 | Search for "task" (lowercase) | Should find "Task" | Case-sensitive — "task" won't match "Task" | TaskManager.jsx | 29 |
| L6 | Add task with whitespace-only title | Should show validation error | Whitespace-only title accepted | TaskManager.jsx | 26 |
| L7 | Check priority field after adding a task | Priority resets to "medium" | Priority NOT reset after submit | TaskManager.jsx | 28 |
| L8 | Edit a task and save with empty title | Should block empty title | Empty title allowed on edit | TaskManager.jsx | 30 |
| L9 | Check dashboard with 0 tasks | Completion rate shows 0% or N/A | Shows NaN% (division by zero) | Dashboard.jsx | 20 |
| L10 | Click "Delete All" in profile | Should confirm then delete | Button fires but nothing happens (missing handler) | UserProfile.jsx | 42, 43 |

---

## ⚡ Performance Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| P1 | Monitor useEffect calls on load | Should run once on mount | Runs on every render (missing dependency array) | App.jsx | 2 |
| P2 | Add 100 tasks and check dashboard | Recent tasks section shows last 5 | Renders ALL 100 tasks with no limit | Dashboard.jsx | 25 |
| P3 | Profile update should re-sync with user prop | Profile fields reflect current user | State not re-synced when user prop changes | UserProfile.jsx | 33 |

---

## 🌐 API / Backend Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| A1 | POST /api/tasks — check response status | Should return 201 Created | Returns 200 OK | server.js | 50 |
| A2 | PUT /api/tasks/1 — update a task | Task updated correctly | ID comparison fails — string vs number mismatch | server.js | 51 |
| A3 | PUT /api/tasks/1 with partial data | Missing fields should be preserved | Entire task replaced — fields wiped | server.js | 52 |
| A4 | DELETE /api/tasks/1 — check response | Should return 204 No Content | Returns 200 with JSON body | server.js | 54 |
| A5 | POST /api/tasks with empty title | Should return 400 Bad Request | 200 OK, task created with null title | server.js | 49 |
| A6 | GET /api/stats with 0 tasks | completionRate should be 0 or null | Returns NaN | server.js | 48 |
| A7 | Hit undefined route e.g. GET /api/foo | Should return JSON 404 | Returns HTML Express error page | server.js | 55 |
| A8 | Trigger a server error | Should return JSON 500 | Server crashes — no error handler | server.js | 56 |
| A9 | Check app in production (non-localhost) | API calls should work | Hardcoded localhost:3001 fails in production | Dashboard.jsx | 17 |

---

## 🖥️ UI / UX Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| U1 | Add a task — check notification | Notification should disappear after 3s | Notification sticks forever | App.jsx | 10 |
| U2 | Enter invalid credentials | Should show inline error message | alert() pops up — poor UX | App.jsx | 5 |
| U3 | Check password input on login page | Password should be masked | Password is visible (type="text") | Login.jsx | 16 |
| U4 | Check user greeting on dashboard | Should show correct name | Shows "undefined" (user.name doesn't exist) | Dashboard.jsx | 24 |
| U5 | Check date formatting on tasks | Should display readable date | Invalid locale 'en-XY' — may throw or show wrong date | Dashboard.jsx | 21 |
| U6 | Set due date of today on a task | Should show "due today" | May show "overdue" due to timezone offset | TaskManager.jsx | 31 |
| U7 | Check email field on profile edit | Should be type="email" with validation | type="text" — any string accepted | UserProfile.jsx | 41 |
| U8 | Navigate to /dashboard without login | Should redirect to login | Page renders but crashes (no auth guard) | App.jsx | 12 |

---

## 🔧 Code Quality Test Cases

| # | Test Case | Expected Behavior | Actual (Buggy) Behavior | File | Bug # |
|---|-----------|-------------------|------------------------|------|-------|
| C1 | Inspect login comparison logic | Use strict equality === | Uses == (loose equality) | App.jsx | 3, 4 |
| C2 | Check sort in dashboard | Should use [...tasks].sort() | Mutates original tasks prop directly | Dashboard.jsx | 23 |
| C3 | Check server startup log | No sensitive info in logs | Password logged to console on startup | server.js | 57 |
| C4 | Check switch statement in getPriorityColor | Should have default case | No default — returns undefined for unknown values | Dashboard.jsx | 22 |
| C5 | Check network error handling in dashboard | Should show error to user | Error silently swallowed in catch block | Dashboard.jsx | 18, 19 |
| C6 | Check profile save functionality | Changes should persist | State only — no API call, no localStorage write | UserProfile.jsx | 35 |

---

## Summary

| Category | Bug Count |
|----------|-----------|
| Security | 9 |
| Logic / Functional | 10 |
| Performance | 3 |
| API / Backend | 9 |
| UI / UX | 8 |
| Code Quality | 6 |
| **Total** | **45** |

---

## How to Run the App

```bash
# Install frontend dependencies
npm install

# Start the frontend (Vite)
npm run dev

# In a separate terminal, start the backend
cd backend
npm install express cors
node server.js
```

Login with: `admin` / `admin123`
