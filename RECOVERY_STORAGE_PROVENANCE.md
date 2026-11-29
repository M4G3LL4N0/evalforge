# EvalForge storage recovery provenance

- Recovery source: `/srv/noaerth/websites/projects/evalforge-website` on `noaerth-storage`, copied read-only for comparison on 2026-11-29.
- Storage root is not a Git worktree. The source was matched to the local isolated candidate by recursive file comparison, excluding generated `.next` and `node_modules`.
- The preserved source builds with Next.js 16.2.4 and emits 17 routes, including the evaluation API.
- The previously deployed branded project returned HTTP 200 at `/` but 404 for `/about`, `/product`, `/demo`, `/dashboard`, `/docs`, and `/trust`. The separate `evalforge-public` project also returned 404 for its product routes.
- Several preserved routes were scaffold placeholders. This recovery replaces them with product-specific content or sends dashboard/intake paths to the real workspace anchors. The API now blocks explicit no-AI/no-outside-tool tasks before provider calls, explains the provider data flow, and reports missing production configuration accurately.
- Vercel project environment inspection found no variables configured on either EvalForge project. Live model evaluations therefore remain unavailable until an owner sets `OPENROUTER_API_KEY` in Vercel. No secret was available or copied.
- A clean build passes locally. Vercel preview and production route checks are still required before promoting this branch.
