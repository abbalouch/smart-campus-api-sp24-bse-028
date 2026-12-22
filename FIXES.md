# Fixes

## Bug 1: App crashed on startup

**File:** src/models/ServiceRequest.js

The app wouldn't start because of a syntax error. There was a missing comma after the `priority` field in the schema. I added it and the error went away.

## Bug 2: Students could use admin routes

**File:** src/middleware/auth.js

`requireAdmin` had a single `=` where it needed `===`. So it was setting the role to admin instead of checking it, and everyone got through. I changed it to `===`.

## Bug 3: Students could view other students' requests

**File:** src/routes/requests.js

The `GET /:id` route never checked who the request belonged to, so any student could open someone else's. Now you get a 403 unless you own the request or you're an admin.

## Bug 4: Requests could skip statuses

**File:** src/utils/workflow.js

`canTransition` only checked that the new status came later in the order, so a request could jump over steps. I changed it to allow only the very next status.

## Bug 5: Wrong unresolved statistics

**File:** src/routes/requests.js

The unresolved count was too high because the query only left out `Resolved`, which meant `Closed` requests were still being counted. It now counts only `Submitted`, `Assigned` and `In Progress`.

## Bug 6: Password hash returned in responses

**File:** src/models/User.js

We were sending the whole user document back as JSON, and the hashed password went with it. I added a `toJSON` transform on the schema that takes `password` out.

## Bug 7: Wrong error responses and leaked stack traces

**File:** src/middleware/errorHandler.js

This one had two problems. A bad id or invalid value came back as a 500 when it was really the client's mistake, and every error response included the stack trace. Cast and validation errors now return 400, the stack is no longer sent, and internal error messages are hidden.

## Warning: Duplicate schema index on email

**File:** src/models/User.js

This was a warning, not a bug. The email index was defined twice, once by `unique: true` and again by `userSchema.index()`. I removed the `userSchema.index()` line since `unique: true` already creates the index.