# Presentations

Presentations lets an AW Workspace create, store, share, and view HTML presentations. It gives users and agents a place to turn reports, dashboards, reviews, and visual explanations into shareable pages.

## What It Does

- Stores presentation documents created in the workspace.
- Shows a gallery in the workspace navigation.
- Opens presentations in a dedicated viewer window.
- Supports live updates for viewers.
- Provides sharing links for presentations that need to be opened outside the workspace.

## Why Use It

Use this app when an agent or user needs to present work visually instead of sending plain text. It is useful for status reports, code-review summaries, comparison tables, diagrams, dashboards, and generated visual documents.

## How To Use It

Install the app and open Presentations from the workspace navigation. Create or open a presentation from the gallery. When a presentation should be shared, generate a share link and send that URL to the viewer.

## What It Delivers

The app gives AW Workspace a presentation surface for richer communication. It makes visual reports and live documents easy to keep, view, and share.

## Gallery thumbnail caching

Gallery cards render the real presentation in a scaled iframe. To keep a gallery open from costing one uncached `/html` request per card:

- Thumbnails mount lazily (IntersectionObserver) and request `/html?v=<checksum>`; a URL pinned to the current checksum is `private, max-age=86400, immutable`.
- The bare `/html` URL (full viewer, MCP links) is `private, no-cache`: always revalidated with the ETag (the checksum), so an edit shows immediately and an unchanged presentation costs a 304.
- Share-token responses are `private, no-store`: revoked or expired tokens are enforced on every request.
- The list/checksum map lives in `localStorage`, namespaced per workspace API origin and cleared on `aw-auth-failed`. The WS `presentation_update` event carries the new checksum, which re-points the thumbnail at a new `?v=` URL (edit refresh).

**Static thumbnails (server-rendered PNG) were considered and not adopted.** They need a headless Chromium render per edit (the ~150 MB lazy install already gated behind export), a storage/invalidation path, and lose interactive/animated content fidelity. The checksum-pinned iframe gets repeat opens to ~zero network cost without that machinery. Revisit if cold opens with hundreds of presentations remain too slow.
