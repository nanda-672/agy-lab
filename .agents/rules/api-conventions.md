---
trigger: glob
globs: src/**/*.js
---
# API Conventions

- Keep this service zero-dependency (use Node.js built-in modules only).
- Return JSON responses with `Content-Type: application/json; charset=utf-8`.
- Add concise JSDoc comments to exported functions.
- Write unit tests in `test/` using `node:test` and `node:assert/strict`.
