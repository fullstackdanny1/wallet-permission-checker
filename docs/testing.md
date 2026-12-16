# Testing

How to check that something works. Read this before saying that it does.

## The quick check

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd or PowerShell)
```

Out of the box, bin/check verifies the agent configuration: AGENTS.md has no
placeholder left and stays short, every document in docs/ has its line in AGENTS.md
and every line points to a file that exists, CLAUDE.md and
.github/copilot-instructions.md point to AGENTS.md instead of copying it.

When the project has code, add its own checks (lint, tests) at the marked
place at the end of bin/check, so one command still answers "is it green?".

## Rules

- "Done" is said only after bin/check is green and the behaviour was tried by hand.
- A failing test is reported, not removed or rewritten to pass.

## Project tests

bin/check runs `yarn build` in the container, so the container must be
running (docker compose up -d). No lint or tests yet: ESLint and Prettier
arrive with Status 2, tests in CI with Status 4 (docs/product-spec.md,
section 13). When they exist, add them at the end of bin/check.

Until then, check by hand in the browser (see docs/dev-environment.md):

- every behavior line in the spec of the screen you changed;
- the test cases marked "Status 1" in product-spec section 12;
- each screen at 375 px and 1280 px wide, and the check screen at 360 px and
  with the keyboard only.
