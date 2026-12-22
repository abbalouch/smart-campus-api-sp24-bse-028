# Fixes

## Bug 1: App crashed on startup
- File: src/models/ServiceRequest.js
- Why it happened: The app wouldn't start because of a syntax error. There was a missing comma after the `priority` field in the schema.
- Fix: I added it and the error went away.

## Bug 2: Students could use admin routes
- File: src/middleware/auth.js
- Why it happened: `requireAdmin` had a single `=` where it needed `===`. So it was setting the role to admin instead of checking it, and everyone got through.
- Fix: I changed it to `===`.

## Bug 3: Students could view other students' requests
- File: src/routes/requests.js
- Why it happened: The `GET /:id` route never checked who the request belonged to, so any student could open someone else's.
- Fix: Now you get a 403 unless you own the request or you're an admin.

## Bug 4: Requests could skip statuses
- File: src/utils/workflow.js
- Why it happened: `canTransition` only checked that the new status came later in the order, so a request could jump over steps.
- Fix: I changed it to allow only the very next status.

## Bug 5: Wrong unresolved statistics
- File: src/routes/requests.js
- Why it happened: The unresolved count was too high because the query only left out `Resolved`, which meant `Closed` requests were still being counted.
- Fix: It now counts only `Submitted`, `Assigned` and `In Progress`.

## Bug 6: Password hash returned in responses
- File: src/models/User.js
- Why it happened: We were sending the whole user document back as JSON, and the hashed password went with it.
- Fix: I added a `toJSON` transform on the schema that takes `password` out.

## Bug 7: Wrong error responses and leaked stack traces
- File: src/middleware/errorHandler.js
- Why it happened: This one had two problems. A bad id or invalid value came back as a 500 when it was really the client's mistake, and every error response included the stack trace.
- Fix: Cast and validation errors now return 400, the stack is no longer sent, and internal error messages are hidden.

## Warning: Duplicate schema index on email
- File: src/models/User.js
- Why it happened: This was a warning, not a bug. The email index was defined twice, once by `unique: true` and again by `userSchema.index()`.
- Fix: I removed the `userSchema.index()` line since `unique: true` already creates the index.