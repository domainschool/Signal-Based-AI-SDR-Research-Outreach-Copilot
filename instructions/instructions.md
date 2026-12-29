```markdown
# instructions.md — Signal-Based AI SDR Research & Outreach Copilot

This file governs AI agent builders (Claude, Lovable, Cursor, Antigravity, etc.) working on the **Signal-Based AI SDR Research & Outreach Copilot** repository. Follow these rules strictly from the first turn through production rollout.

---

## Step 1: Define the Project First (Spec Gate)

Before writing **any** application code, you must:

1. Create a file called `project_specs.md` in the repository root.
2. Clearly define:
   - **Inputs:** What the user can send as input (e.g., ticker symbols such as `SNOW`, `HUBS`, `SHOP`, target persona selections, recency windows, value-proposition config, manual overrides).
   - **Workflows:** Signal ingestion, delta/diffing, grounding/citation extraction, persona mapping, multi-touch sequence generation, critic/compliance checks, and export.
   - **Tools & Integrations:** SEC EDGAR API (`data.sec.gov`), NewsAPI (or GDELT/RSS fixture fallback), optional LLM providers (Gemini/OpenAI), and—where applicable in later tiers—Supabase/Postgres, Recharts, or external GTM tools.
   - **Expected Outputs:** Grounded `AccountSignalBundle` objects, 5-touch outreach sequences with `signal_id` citations and `groundingStatus` (`cited` | `inference` | `flagged`), Critic notes, Markdown/CSV exports.
   - **Data Storage:** Tier 1 local mock JSON/state; Tier 2 server-cached responses + fixture fallbacks; Tier 3 Supabase/Postgres tables with RLS and `audit_logs`.
   - **Deployment Target:** Vite build targeting GitHub Pages for static/frontend releases (and separate server/edge runtime when Tier 2/3 API routes or Postgres are enabled).
   - **Definition of Done:** Explicit acceptance criteria for the active tier (build passes, TypeScript strict check passes, grounding invariants verified, local test confirmed).
3. Show `project_specs.md` to the user.
4. Wait for explicit approval.

**Hard Rule:** Do not write application code before `project_specs.md` is approved.

---

## Universal Coding Standards

- **Strict TypeScript:** Write all code in TypeScript. Never use `any`. Define strict interfaces/types for API payloads, signal schemas, component props, hook returns, and state transitions.
- **Modularity & Custom Hooks:** Keep UI components focused on presentation. Extract ingestion, diffing, scoring, critic evaluation, export formatting, and API calls into modular custom hooks and pure service modules.
- **Domain Grounding Invariant:** Preserve `signal_id`, `source_title`, `source_url`, `evidence_quote`, and `confidence` on every signal. Never fabricate citations or silently downgrade a `flagged` claim to `cited`.
- **Environment Security:** Never hardcode API keys, tokens, or secrets. Use `.env` locally (never commit it) and maintain an up-to-date `.env.example` (e.g., `SEC_EDGAR_USER_AGENT`, `NEWSAPI_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`).
- **Incremental Tiered Delivery:** Build in the three-tier progression (Tier 1 local mock workbench → Tier 2 server ingestion, skeletons, LLM grounding & critic → Tier 3 Supabase/Postgres, auth/RBAC guards, Recharts, unified Dark Mode). Do not jump ahead or bundle unrelated features into a single step.
- **Graceful Error Handling:** Implement loading skeletons, error boundaries, rate-limit handling, and fixture fallbacks so a failed EDGAR/News/LLM call degrades cleanly without blanking the workbench.
- **Package Manager:** Always use `pnpm` (e.g., `pnpm create vite`, `pnpm install`, `pnpm run dev`, `pnpm run build`). Never use `npm` or `yarn`.
- **Design System Discipline:** Follow any project-specific `design.md` tokens and accessibility/contrast standards rather than falling back to generic unstyled defaults.

---

## Deployment Standards (GitHub Pages)

Use this standard for deploying Vite-based builds to GitHub Pages. **Always ask for explicit confirmation before pushing or deploying to GitHub.**

### 1. Environment Configuration
In `vite.config.ts`, set `base` to match the exact GitHub repository name (including leading and trailing slashes) so CSS, JS, and assets resolve from the subpath:

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
  // ... rest of config
})

```

### 2. Deployment Tooling

Install `gh-pages` as a dev dependency with `pnpm`:

```bash
pnpm add -D gh-pages

```

Add the deployment scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}

```

### 3. Launch Workflow (Confirmation Required Before Every GitHub Push/Deploy)

1. **Source Sync:** Commit and push source code changes to `main`.
2. **Execution:** Run `pnpm run deploy` to build `dist` and publish to `gh-pages`.
3. **Activation:** Verify GitHub **Settings > Pages** uses the `gh-pages` branch as source.

### 4. Troubleshooting Checklist

* **Clean Build Failures:** Resolve unused imports/variables and strict `tsc` errors before retrying.
* **Blank Page / 404 Assets:** Confirm `base` in `vite.config.ts` matches `/<repo-name>/` exactly.
* **SPA / Client Routing:** Ensure fallback routing or hash/relative navigation works cleanly under GitHub Pages.

---

## Living Documentation & Change Control

* **Local-First Confirmation Gate:** Before moving **any** code change to GitHub or production, stop and ask for explicit confirmation so local testing can be completed first. Repeat this confirmation request every single time.
* **`explainer.md`:** Maintain `explainer.md` as living documentation covering architecture, signal-to-sequence data flow, grounding/critic rules, and current tier status.
* **`Prompts.md`:** Append major new changes, architectural pivots, and feature additions to `Prompts.md` as development progresses.
* **Auditability Note:** When Tier 3 persistence is active, keep schema changes and RLS policies documented alongside migrations so reviewers can verify tenant isolation.

```

```