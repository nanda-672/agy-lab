---
name: incident-triage
description: Triage a production alert on the MIFX quotes service. Not for postmortems; use postmortem-writer.
---

# Incident Triage Procedure

1. Check service health (`/health`) and recent error logs.
2. Verify `/api/rates` returns valid JSON and expected FX pairs.
3. Run `npm test` to confirm no regressions in core handlers.
4. Summarize root cause, affected endpoints, and immediate mitigation.
