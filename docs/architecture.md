# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

This describes Status 1: a front end with sample data and no server. Later
statuses add an Express API and MySQL (docs/product-spec.md, sections 10, 11
and 13).

## Parts

- `src/App.vue`: the shell. It shows `AppHeader` and the current route.
- Vue Router with hash history: one route per screen, `/`, `/reports`,
  `/review` and `/sign-in`. A guard sends anyone without the route's role
  (`meta.role`) to `/sign-in`. Hash routing is needed because GitHub Pages serves only files.
- `src/views/`: one view per screen. A view owns that screen's state.
- `src/components/`: reusable pieces, listed with their props and events in
  docs/product-spec.md, section 13.1.
- `src/data/sampleData.js`: the made-up wallets, permissions, spenders and
  reports.
- `src/session.js`: who is signed in (a `ref`, in memory only), with
  `signIn`, `signOut` and `canOpen(role)`. The demo sign-in of
  docs/specs/sign-in.md.
- `src/levels.js`: plain functions, no Vue. They compute the risk level and
  the reasons of a permission from the sample facts, with the rules in
  product-spec section 5, and fill the explanation templates of section 4.

## How they connect

- Views import the sample data directly. There is no store until Pinia
  arrives with Status 2; the signed-in user is the one shared value, in
  `src/session.js`.
- Components receive data through props and report back through events. They
  never change the data they receive.
- Nothing is sent over the network. Nothing the user types leaves the browser.

## Data

- The sample data is read-only at runtime. It changes only when the file is
  edited. Every address in it starts with `0xde30`; never add a real address.
- What the user adds (a report, a review decision) lives in the view's state
  and is lost on reload or when they leave the screen. A report sent on
  `/reports` does not reach `/review` until Status 2.
- No wallet address goes into the URL, local storage or any log.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
