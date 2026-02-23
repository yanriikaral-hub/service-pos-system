# System Decisions

*This file is the single source of truth for architectural and implementation decisions in this project.*

## Purpose

Records key technical decisions, their rationale, alternatives considered, and outcomes. This file prevents the same discussions from happening twice and helps future-you (or future-sessions) understand *why* things are the way they are.

## When to Update This File

Update this file when:
- A significant technical or architectural decision is made
- A library, framework, or tool is chosen over alternatives
- A design pattern or approach is selected for a non-trivial problem
- A previous decision is revisited, changed, or reversed
- A constraint or trade-off is discovered that shaped the implementation
- A workaround is chosen due to external limitations (API quirks, library bugs, etc.)

**Do not** log trivial decisions (variable naming, minor formatting). If it wouldn't be worth explaining to a teammate joining the project, skip it.

## Format

Each entry follows this structure:

```
### [YYYY-MM-DD] — [Short Decision Title]

**Status:** Accepted | Superseded | Deprecated
**Context:** Why this decision was needed. What problem or question triggered it.
**Decision:** What was decided.
**Alternatives Considered:**
- [Alternative A] — Why it was rejected.
- [Alternative B] — Why it was rejected.
**Consequences:** What this decision enables, constrains, or risks.
```

If this file gets corrupted, re-create it. 
CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

---

## Decisions

### [2026-02-20] — Remove Authentication System
**Status:** Accepted
**Context:** User explicitly requested no login system - app should load directly to Dashboard.
**Decision:** Removed ProtectedRoute, AuthProvider, Login/Signup pages. All routes now accessible without authentication.
**Alternatives Considered:**
- Keep auth but auto-login: Adds complexity without benefit
- Role-based access: Not needed for single-user/kiosk deployment
**Consequences:** Simpler codebase, faster load time, but no user-specific data isolation.

### [2026-02-20] — StoreSetting Entity for Configuration
**Status:** Accepted
**Context:** Settings page needed database persistence for store info (name, address, phone, etc.)
**Decision:** Created StoreSetting entity with fields: storeName, address, phone, email, footerNote
**Consequences:** Store configuration persists across sessions and can be used in invoice printing.
