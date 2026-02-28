<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>
### [2026-02-23] — Fixed Supabase Environment Configuration for Sandpack
- Modified src/lib/supabase.ts to use process.env instead of import.meta.env (Sandpack compatibility)
- Rewrote Settings.tsx with direct Supabase calls (no Anima SDK, no React Query)
- Full Supabase migration maintained: removed all Anima SDK dependencies
- Build error resolved: "Cannot use 'import.meta' outside a module"

### [2026-02-23] — Fixed Settings.tsx Syntax Error
- Removed stray `</parameter>` tag at end of src/pages/Settings.tsx causing build failure
- Removed all __ANIMA_DBG__ debug console logs from Settings.tsx
- Build error resolved: "Unexpected token" syntax error

### [2026-02-23] — Re-fixed AnimaProvider Setup
- AnimaProvider was removed from src/index.tsx causing QueryClient error
- Restored AnimaProvider wrapper around App component
- Build error resolved: "No QueryClient set, use QueryClientProvider to set one"

### [2026-02-20] — Project Restructure & Auth Removal
- Removed login/auth system per user request - app now loads directly to Dashboard
- Simplified App.tsx: removed ProtectedRoute, AuthProvider, Login/Signup routes
- Updated TopNavBar.tsx: removed auth-related code, all menu items now accessible
- Added StoreSetting entity to database for store configuration persistence
- All 11 menu items functional: Dashboard, Orders, Customers, Inventory, Services, Staff, Warranty, Expenses, Reports, AI Chat, Settings

### [2026-02-19] — AI Config UI Implementation
- Created Textarea component (src/components/ui/textarea.tsx) for system prompt input
- Added AI Config section to Settings.tsx with provider selection (OpenAI/Gemini/Claude)
- Integrated AIConfig entity with useQuery/useMutation for database persistence
- Features: API key input with show/hide toggle, model name config, system prompt editor
- Next: Integrate real AI API calls in AIChat.tsx using stored AIConfig

### [2026-02-19] — Initial Project Audit
- Reviewed AIChat.tsx: AI feature currently uses mock responses, no real API integration
- Reviewed Settings.tsx: Store settings functional with database integration
- Identified missing: AI Config page for API key input, AI conversation persistence
- Status: Core features (Orders, Customers, Staff, Inventory, etc.) fully functional
</changelog>
