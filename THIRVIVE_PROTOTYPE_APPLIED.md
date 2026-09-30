# Thirvive — prototype product model applied

This codebase now routes the live product experience through `src/product/ProductApp.tsx` and applies the approved prototype architecture while preserving the original visual system in `src/index.css` (Inter, indigo `#4f46e5`, gray/ink palette, rounded white cards and existing spacing rhythm).

## Applied product structure

### Shared identity and entry
- One PersonAccount; Business, Investor / Opportunity Partner and Advisor are participation contexts.
- Universal account creation; contextual business / marketplace setup happens after authentication.
- Business setup creates the private operating context before Cash Path.
- Investor setup captures relationship intent + optional sector/geography + optional Organization / Individual Investor / Decide later participation context and publishes nothing.
- Advisor setup is business-granted and scoped.

### Business workspace shell
The authenticated private workspace uses the approved grouped sidebar:
- **Operate** — Cash Now, Cash Ahead, Strategic Outlook, Revenue Leakage, Recovery Plan, Scenarios, Actions, Outcomes
- **Prove** — Data Health, Business Profile
- **Grow** — Marketplace, Opportunities
- **Manage** — Connections & Privacy, Members & Access, Advisors

Ask Thirvive is a contextual drawer, not a competing permanent destination.

### Governed agent experience
Agent intelligence is embedded in the relevant work instead of exposed as an “Agents” navigation product:
- Cash Resilience Agent
- Recovery Agent
- Scenario Agent
- Data Health Agent
- Action Agent

Agents may investigate, retrieve, recommend, draft and orchestrate. Canonical financial truth, approval and execution remain governed by deterministic services and explicit controls.

### Marketplace shell
Marketplace uses a clean wide authenticated shell with **no permanent Marketplace sidebar**. The signed-in account menu contains:
- Saved & Watching
- Inbox
- Rooms
- Context switching (Nile Bakehouse / ABC Capital / Personal / Advisor)
- Marketplace identity and organization-owned Mandate management when applicable

Discovery uses:
- Explore Businesses → Business Profiles / What businesses need
- Explore Opportunities → Investors & Partners / What they're looking for
- Sector and location filters

### Profiles and relationship flows
- Discoverable Business Profile is point-in-time published information only and has no direct Send Proposal CTA.
- Business Opportunity detail owns Send Proposal.
- Investor / Partner Organization Profile includes published identity, description, relationship interests, sectors/geographies, open Mandate previews and factual marketplace activity.
- Marketplace Person Profile keeps the human identity separate from the acting principal and supports Individual Investor and Organization-backed variants.
- Investor Mandate detail owns Respond to Mandate.
- Proposal / Response are non-binding; Continue/precheck never sends.
- One unified Marketplace Inbox.
- Start conversation creates/reuses one governed Opportunity Room.
- Room messaging/video and controlled Business Snapshot sharing are separate from contact disclosure and investment execution.

### Trust, evidence and action boundaries
- Business Snapshot sharing is immutable-version + recipient + expiry + policy controlled.
- Discoverable Business Profile publication is separate from private Business Profile and Snapshot sharing.
- Connections distinguish structured Cash Path access, AI retrieval, sharing and publication.
- Action preparation, approval, execution and business outcome remain distinct.
- Cash Now = rolling 13 weeks; Cash Ahead = rolling 12 months; Strategic Outlook = 24/36 months.
- Data Health is impact-first and never reduced to a universal percentage score.

## Still intentionally not promoted to canonical product navigation
Detailed Organization Profile management/edit/publication (`ORG-01/A/B`) and Developer / AI Access administration remain candidate/future areas. The approved published Organization view and governed organization trust gates are represented, but the candidate admin editor is not presented as settled canonical UX.

## Validation
- Parsed all 32 TypeScript/TSX source files with the TypeScript parser: **0 syntax diagnostics**.
- Audited runtime `button` / shared `Button` controls across `src/App.tsx`, `src/pages/` and `src/product/`: **0 unbound visible buttons**.
- Audited relative TypeScript/TSX imports; all code-module imports resolve (the only non-code relative import is the expected `src/index.css`).
- `src/index.css` was intentionally kept unchanged so the original **Inter** font, indigo `#4f46e5` / `#4338ca`, ink/navy and grayscale design tokens remain intact.
- A local Vite production build could not be completed in this sandbox because package installation did not finish within the available network timeout; the source-level validation above was completed instead.

## v15 — Marketplace visual restoration

The Marketplace runtime in `src/product/MarketplaceScreens.tsx` was restyled to preserve the visual language from the supplied **Design Thirvive SaaS Application (2)(1)** code: wide `max-w-6xl` marketplace canvas, light-gray page background, large discovery heading, full-width rounded search, segmented primary tabs, rounded filter controls, 2xl bordered cards, indigo hover/action treatment, business-card grid, opportunity list rows, sticky detail CTAs and trust/evidence cards.

The restoration is **visual, not a rollback of product decisions**. The current governed Marketplace behavior remains in place: authenticated discovery, Business Profiles / What businesses need / Investors & Partners / What they're looking for, no Verified-only discovery filter, no percentage Data Health/trust score, no generic profile-level Proposal/Respond/Message action, Save/Watch stays private, Proposal begins from a Business Opportunity, Response begins from an Investor Mandate, and private workspace data never enters discovery.

## v16 — Marketplace account menu navigation fix

- Centralized ProductApp navigation so every route change closes the account/mobile menu, updates the URL hash, and scrolls the destination to the top.
- Made the current account context itself clickable.
- Added explicit Profile & participation actions:
  - Individual Investor: View my Individual Investor profile → OPP-04A person identity.
  - ABC Capital: View my marketplace identity → OPP-04A; View ABC Capital Investor / Partner profile → OPP-04; Manage Investor Mandates → OPP-07 management.
- Account settings now opens a real modal instead of a placeholder alert.
- Re-audited ProductApp.tsx and MarketplaceScreens.tsx: every visible `<button>` / shared `<Button>` has an onClick handler.
- Marketplace visual style remains unchanged from v15.

## v17 — AUTH-01 Ta3meed-inspired registration-type layout
- Restyled `RoleSelection.tsx` to a compact registration-flow layout inspired by the referenced Ta3meed register-type experience.
- Kept Thirvive brand color, Inter font, canonical role labels/semantics, and existing click behavior.
- Changed visual hierarchy only: branded full-width registration header, soft neutral page background, centered white panel, compact selectable role rows, and embedded sign-in affordance.

## v20 — Role selection scale/header correction
- Restored the original Thirvive role-selection header exactly (brand mark/name left, Back to home right).
- Kept the approved “How would you like to get started?” prompt and moved Sign in directly underneath it.
- Reduced the Ta3meed-inspired role cards to the existing Thirvive typography/scale: 30px page heading, 16px prompt, 14px sign-in line, 18px card titles, 14px descriptions, 64px icon tiles and a 560px content column.
- Retained the approved storefront, growth/opportunity, and advisor/guidance icons and the existing Thirvive colors/Inter visual system.


## v24 — smaller role icons + shared translucent headers
- Reduced role selector icon glyphs from 24px to 20px and icon blocks from 56px to 48px.
- Applied the approved translucent white / backdrop-blur header treatment consistently to the landing navigation, authentication, context choice, investor onboarding, Marketplace, private product shell, business workspace shell and focused action/review flows.
- Header content, routing and product behavior were not changed.

## v28 — Approved Investor Home / My Marketplace Home

The previously proposed Investor Home is now an approved product decision and is implemented as `investor-home`.

- Returning Individual Investor / Opportunity Partner contexts land on **My Marketplace Home** instead of directly on Marketplace discovery.
- First-time AUTH-04 completion still lands on **OPP-01 Marketplace discovery**, preserving the agreed onboarding path and helping new users discover value immediately.
- The account menu now exposes **My Marketplace → Overview** for Personal and ABC Capital investor contexts.
- Switching to **Personal · Individual investor** or **ABC Capital** routes to the corresponding Investor Home.
- Personal Investor Home includes Saved & Watching, Inbox, Rooms, Watched updates and recent Business Opportunities.
- ABC Capital Investor Home includes Organization profile status, Mandates, Responses, Inbox, Rooms, recent activity, published Mandate previews and quick actions.
- Marketplace remains the discovery surface; Investor Home is the operating/activity home. It does not execute investments, lending or payments.
- The Marketplace continues to use the clean authenticated shell with no permanent Marketplace sidebar.

## v29 — Marketplace sidebar aligned to latest canonical shell
The authenticated Marketplace/network shell now uses the compact left sidebar specified in LPS v1.72: Home, My Marketplace (Overview, Saved & Watching, Inbox, Rooms, Mandates), Explore (Businesses, Opportunities, Investors & Partners), My Organization and Settings. The sidebar is persistent on desktop Marketplace screens; mobile collapses it into the header menu. Route selection, active-state highlighting and context switching remain governed; the Marketplace remains separate from the private Business workspace sidebar.
