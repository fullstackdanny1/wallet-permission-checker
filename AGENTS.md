# Wallet permission checker

A web app where anyone pastes a public Ethereum wallet address and sees which
contracts can spend its tokens, what each permission means and which look
risky. Members report malicious addresses; regional admins review them.
A one-person course project (TAW, Universitatea Emanuel din Oradea).

## Non-standard
- Node and Yarn run only in the container: docker compose exec app <command>.
  Never npm, never on the host.
- Vue 3 with the Composition API only: <script setup>, ref(), JavaScript
  (no TypeScript), Tailwind classes. Never the Options API.
- Status 1 is front end only: sample data, no server, no network requests,
  nothing read from the blockchain.
- Published on GitHub Pages, so the router uses hash mode (`/#/reports`).
- The interface is in Romanian. Code, comments and docs are in English.
- Never tell the user that a permission or a wallet is "safe", in any wording.

## Structure
src/ Vue app (views/ one per screen, components/, data/ sample data) ·
docs/ project memory · bin/ checks · .docker/ container image

## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/product-spec.md: the whole product; section 13.1 is what to build now
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: one spec per screen, before you build anything
- docs/mockups/: the mockup of each screen, before you build it
- docs/ai-log.md: the human's own AI log; read it, never edit it
