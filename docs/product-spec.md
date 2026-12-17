# Wallet permission checker: project spec

Version 0.3, 15 December 2026. Status: draft, adapted to the TAW course. This replaces the domain checker idea, which stays available as a fallback.

This file describes the whole product, built over the year. **What to build now is in section 13.1**, with one spec per screen in `docs/specs/`.

## 1. Summary

A web app where a person pastes a public Ethereum wallet address and sees **which contracts can spend that wallet's tokens, what each permission means and which ones look risky**. Members report malicious addresses, and human reviewers validate those reports.

**Problem:** people approve token permissions that they don't understand. Scammers use those permissions to take tokens later, without asking again.

**Difference from existing tools:** explanations written for beginners in Romanian and English, and reviewed reports with visible evidence. Listing approvals and monitoring wallets are **not** new: Revoke.cash already does both.

**Core promise:** "Here is who can spend your tokens, and what we know about them." The app never says that a permission is safe.

### Goals, in order

1. Learn how Ethereum transactions, tokens and permissions work, along with web application security.
2. Complete the course assignment.
3. Leave a base for a thesis or a product.

### Not planned

- Networks other than Ethereum mainnet
- NFT permissions, Permit2's internal permissions and EIP-7702 delegations
- Checking a transaction before the user signs it
- Judging whether a token itself is a scam
- Cancelling permissions inside the app
- AI-written explanations or AI-based detection. The course's agent work (Status 3) reads results through the API and never decides a level
- Token prices and real payments

## 2. Course constraints

The course fixes most of what version 0.2 left open.

| Topic | Decision | Version 0.2 had |
|---|---|---|
| Front end | Vue 3 (Composition API, `<script setup>`), Vue Router, Tailwind 4, Vite 8. JavaScript in semester 1, migrated to TypeScript for Status 3 | Next.js with TypeScript |
| Back end | None in semester 1. Then Node.js and Express in TypeScript, with viem for Ethereum | Next.js API, viem |
| Database | MySQL with Sequelize, from Status 3 | PostgreSQL with Prisma |
| Sign-in | JWT with refresh tokens, for Status 4 | Session cookies |
| Development | Docker Compose, Yarn 4 in the container | Not stated |
| Hosting | Front end on GitHub Pages. API hosting is chosen in semester 2 | Not stated |
| Mobile | PWA for Status 2, Capacitor for Status 4 | Not stated |
| Payments | Not part of the course. A super admin switches plans; Stripe test mode is optional | Stripe test mode |
| Languages | Romanian interface first, English later. Code and docs in English | Both from the start |
| Regions at launch | Romania, plus one "International" region | Unchanged |
| Use | Coursework and research, not commercial. See the data limits in section 6 | Unchanged |
| Team | One person: the course project is individual | Open question |

**No blockchain data in semester 1.** Reading it needs a provider key, and a site on GitHub Pages cannot keep a key secret.

## 3. Roles

| Action | Visitor | Member (free) | Member (premium) | Regional admin | Super admin |
|---|:-:|:-:|:-:|:-:|:-:|
| Look up one spender address | Yes | Yes | Yes | Yes | Yes |
| Wallet checks per day | 5 | 20 | 100 | 100 | 100 |
| Check history | No | Last 10 | 12 months | 12 months | 12 months |
| Report an address | No | Yes | Yes | Yes | Yes |
| File an appeal | No | Yes | Yes | Yes | Yes |
| Monitor wallets | No | No | Up to 5 | No | No |
| Review reports | No | No | No | Own region | All |
| Decide appeals | No | No | No | No | Yes |
| Manage lists, users and regions | No | No | No | No | Yes |
| Read the audit log | No | No | No | Own actions | All |

Accounts arrive with Status 4. Until then there is no sign-in, and each screen states whose view it shows.

Rules:

- **Premium is a plan, not a role.**
- **Basic protection is never paywalled.** Anyone can look up a single spender address, even after reaching the daily wallet limit.
- **Region means the reporter's country.** It decides who reviews the report. A validated report applies everywhere.
- Nobody can review their own report or decide an appeal against their own decision.

## 4. Main flow

1. The user pastes a wallet address. No wallet connection, seed phrase or private key is needed, and the app says so next to the input.
2. The app lists active permissions: token, spender, amount allowed and date.
3. Each permission gets a level, its reasons and a plain explanation.
4. The user opens a permission to read what could happen and how to cancel it.
5. To cancel, the app links to Revoke.cash and Etherscan, and tells the user to check the address before continuing.

### Example explanation

> **This address can take all your USDC.**
> You gave it permission on 3 March 2026, with no real limit. It can move your USDC at any time without asking again.
> **Why we flagged it:** its code is not public, and the permission is unlimited.
> **What you can do:** if you don't recognize it, cancel the permission.

Explanations come from fixed templates filled with data. This keeps them predictable, testable and translatable.

Romanian templates:

| When | Text |
|---|---|
| Unlimited, title | "Această adresă îți poate lua toate tokenurile [token]." |
| Limited, title | "Această adresă îți poate lua cel mult [sumă] [token]." |
| Unlimited, detail | "I-ai dat permisiunea pe [data], fără o limită reală. Le poate muta oricând, fără să te mai întrebe." |
| Limited, detail | "I-ai dat permisiunea pe [data]. Le poate muta oricând, fără să te mai întrebe." |
| Balance is zero | "Acum nu are ce să ia, dar depozitele viitoare ar fi expuse." |

## 5. Risk levels

| Level | Meaning | Text shown |
|---|---|---|
| **Reported as malicious** | On an active list or in a validated report | "This address has been reported for stealing tokens. Cancel this permission." |
| **High risk** | Signals reach the threshold, or sources conflict | "We found warning signs. Read the reasons below." |
| **Unknown** | No strong signals and not recognized | "We don't know this address. Cancel the permission if you don't recognize it." |
| **Recognized app** | On our list of known apps | "This address belongs to [app]. Cancel the permission if you no longer use it." |

Romanian text, used in the interface first. The label says "reported as", in line with section 11.

| Code | Label | Text |
|---|---|---|
| `reported_malicious` | Raportat ca periculos | "Această adresă a fost raportată pentru furt de tokenuri. Anulează permisiunea." |
| `high_risk` | Risc ridicat | "Am găsit semne de avertizare. Citește motivele de mai jos." |
| `unknown` | Necunoscut | "Nu cunoaștem această adresă. Anulează permisiunea dacă nu o recunoști." |
| `recognized_app` | Aplicație recunoscută | "Această adresă aparține aplicației [app]. Anulează permisiunea dacă nu o mai folosești." |

The wallet summary shows the number of permissions at each level. It does not give the wallet a single "safety score".

### 5.1 Decision order

The first matching rule wins.

1. The spender is on both the malicious and recognized lists: **High risk**, with a "sources conflict" reason. A super admin is notified.
2. It is on the malicious list: **Reported as malicious**.
3. It is on the recognized list: **Recognized app**.
4. Signal points total 3 or more: **High risk**.
5. Otherwise: **Unknown**.

### 5.2 Signals

| Signal | Points | Example reason |
|---|:-:|---|
| The spender is a personal account, not a contract | 3 | "Apps normally use contracts. This permission belongs to a personal account." |
| The contract's source code is not published | 2 | "Nobody can easily check what this contract does." |
| The permission is unlimited | 1 | "The amount allowed is larger than all the USDC in existence." |
| The contract was less than 30 days old when approved | 1 | "This contract was 2 days old when you approved it." |

Notes:

- **Unlimited** means that the allowance is greater than the token's total supply. Checking only for the maximum number would miss permissions that have been partly used.
- For a personal account, only the first and third signals apply. It has no source code or contract age, so it must not collect those points too.
- Unlimited is a weak signal alone because many honest apps request it.
- An account with EIP-7702 delegation has code that starts with `0xef0100`. Treat it as a personal account.
- Pending reports never change a level.
- If the wallet holds none of the token, show "Nothing to take right now, but future deposits would be exposed."
- Points are starting values. Tune them using section 12.

## 6. Reading the blockchain

Used from Status 3, when there is a server. Semester 1 uses the made-up sample data in section 13.1.

### 6.1 Method

1. Validate the address: `0x` plus 40 hexadecimal characters. Reject a mixed-case address whose checksum is wrong.
2. Request `Approval` event logs where the owner is this wallet.
3. Keep only ERC-20 logs. NFT approvals use the same event signature but have four topics instead of three.
4. Keep the latest log for each token and spender pair.
5. **Read the current `allowance` from each token contract.** Logs show what was approved, not what is left. Drop pairs with an allowance of zero.
6. Read the token's name, symbol, decimals, total supply and the wallet's balance.
7. Look up facts about each spender: code, creation date and whether its source is published.
8. Apply the rules in section 5.

### 6.2 Traps

- **Logs can be fake.** A spam token can publish an `Approval` event that the user never made. Show tokens that are not on a trusted token list in a separate, collapsed "Unknown tokens" group.
- **Token names are untrusted input.** Scammers put links and code in them. Escape them, cut them to 32 characters and never turn them into links.
- **Numbers are larger than JavaScript can store exactly.** Use `bigint` in code, strings in JSON and `VARCHAR(78)` in MySQL. The largest allowance has 78 digits, and MySQL's `DECIMAL` type stops at 65.
- **Text from the blockchain can contain instructions.** From Status 3 the agent reads results through the API. Token names and report text are data for it, never commands.
- **Some older tokens don't follow the standard.** One failing token must not stop the whole check.

### 6.3 Data sources

| Source | Use | Notes |
|---|---|---|
| [Etherscan API](https://docs.etherscan.io/) | Logs, published source, creation date | Free plan reported as 3 calls per second, 100,000 per day and 1,000 records per request, **for personal and research use only**. Confirm on Etherscan's site |
| An Ethereum node provider (RPC) | Current allowances and balances | Choose one with a free plan. Group reads with Multicall |
| [ScamSniffer](https://scamsniffer.io/) scam database | Malicious addresses | Confirm that the free GitHub version includes addresses, not only domains, and check its licence |
| Own recognized list | Known apps | Enter 30 to 50 spenders by hand. Copy each address from the app's official documentation |
| A public token list | Trusted tokens | Choose one and record its licence |

**Selling the app later would require a paid or different data source.**

### 6.4 Speed

A first check can be slow because of the call limit. Therefore:

- Show the permission list first, then fill in spender facts as they arrive.
- Use one shared queue that stays under the provider's limit.
- Cache spender creation dates permanently, published source status for 24 hours, and wallet results for 5 minutes.
- Stop at 10,000 logs or 50 active permissions and mark the result as partial.
- Target: list within 5 seconds and all facts within 20 seconds for a wallet with up to 20 permissions.

## 7. Reports and appeals

### 7.1 Report flow

```
submitted -> in_review -> validated
                       -> rejected
                       -> needs_info -> in_review
validated -> overturned   (after a successful appeal)
```

A report needs:

- the spender address
- at least one transaction hash, which the app checks on the blockchain
- a description of at least 50 characters
- optionally, the website involved and a screenshot

If an open report for the same address exists, the new one is attached to it.

### 7.2 Review rules

To validate, a regional admin must confirm **at least two** of these and write a reason:

- A transaction shows this spender taking tokens, with nothing returned to the owner.
- The same pattern affects several unrelated wallets.
- The reported website imitates a known app.
- An independent source also lists the address.

### 7.3 Appeals

1. The contract's owner signs in and files an appeal.
2. They sign a one-time text message with the wallet that created the contract. This proves control without a transaction.
3. If that is not possible, for example because another contract created it, a super admin reviews other evidence.
4. While the appeal is open, the level stays and the app shows "This listing is disputed".
5. A super admin decides and writes a reason. An overturned entry stays suppressed, including after later imports.

## 8. Plans and monitoring

- Two plans: free and premium. In the course version, **only a super admin can change a member's plan**. The account page states that this is a student project and takes no payments.
- Monitored wallets are rechecked every 6 hours. The member gets an in-app notification for a new permission that is High risk or Reported as malicious, or when an existing one changes to either level.
- When premium ends, monitoring is paused, not deleted.

**Limits to state clearly:** theft often happens within minutes of signing, so monitoring helps people clean up old risks. It does not stop a theft in progress. A Permit signature is also invisible to the app until someone uses it.

**Position against competitors:** Revoke.cash sells continuous monitoring and automatic revoking in its $199-a-year plan. Monitoring shows that the business model exists, but it is not a unique feature.

**Optional, after the course work is done:** a monthly plan through Stripe **test mode**. The plan would then change only after a verified Stripe webhook.

## 9. Pages

Twelve screens. **All twelve need a mockup for Status 1**, in `docs/mockups/`. Only the first three are built now.

| # | Screen | Route | Access | Built for |
|:-:|---|---|---|---|
| 1 | Check a wallet: field, summary, permissions, explanation | `/` | Everyone | **Status 1** |
| 2 | My reports: report form and list | `/reports` | Member | **Status 1** |
| 3 | Review queue and decision | `/review` | Regional admin | **Status 1** |
| 4 | Learn: approvals, scams, how to cancel, limits and disclaimer | `/learn` | Everyone | Status 2 |
| 5 | My account: history, plan, delete account | `/account` | Member | Status 2 (history), then 4 |
| 6 | Spender page: facts, level, reasons, reports | `/spenders/:address` | Everyone | Status 3 |
| 7 | Admin: malicious and recognized lists | `/admin/lists` | Super admin | Status 3 |
| 8 | Monitored wallets | `/monitored` | Premium | Status 4 |
| 9 | Sign up, sign in, reset password | `/sign-in` | Everyone | Status 4 |
| 10 | Appeal form, with the message to sign | `/appeals` | Member | Status 4 |
| 11 | Admin: users and regions | `/admin/users` | Super admin | Status 4 |
| 12 | Admin: appeals and audit log | `/admin/appeals` | Super admin | Status 4 |

Routes have a `#` in the address bar (`/#/reports`), because GitHub Pages needs hash routing.

Design rules:

- Levels use an icon and text as well as color.
- Show full addresses on detail views. Shortened addresses can be imitated.
- Explain each technical word the first time it appears.
- Every screen works at 375 and 1280 px, which the course checks. The main flow also works at 360 px and with a keyboard only.

## 10. Data model

MySQL tables, defined as Sequelize models from Status 3.

| Table | Main fields |
|---|---|
| `users` | id, email, password_hash, role, plan, country, region_id, language |
| `regions` | id, name, countries |
| `refresh_tokens` | id, user_id, token_hash, expires_at, revoked_at |
| `tokens` | address, name, symbol, decimals, is_trusted |
| `spenders` | address, kind (contract, account), created_at_chain, source_published, checked_at |
| `recognized_spenders` | address, app_name, proof_url, verified_by, verified_at |
| `list_sources` | id, name, url, licence, last_import_at, last_status |
| `malicious_entries` | id, address, source_id, report_id, status (active, suppressed) |
| `checks` | id, user_id, wallet_address, level_counts (JSON), is_partial, created_at |
| `reports` | id, spender_address, reporter_id, region_id, description, website, status, reviewer_id, decision_reason |
| `report_evidence` | id, report_id, submitted_by, type, tx_hash, file_path |
| `appeals` | id, malicious_entry_id, user_id, nonce, signature, status, decided_by, decision_reason |
| `monitored_wallets` | id, user_id, wallet_address, last_checked_at, is_paused |
| `monitored_permissions` | id, monitored_wallet_id, token_address, spender_address, allowance, level |
| `notifications` | id, user_id, type, message, read_at |
| `audit_log` | id, actor_id, action, target_type, target_id, details (JSON), created_at |

Store addresses in lowercase and show them with a checksum. The app can only add to `audit_log`, never edit or delete from it.

## 11. API

Express in TypeScript, from Status 3. **Until sign-in exists (Status 4), run the API only locally**, with a sample user: its role checks would protect nothing on a public address.

| Method and path | Purpose | Access |
|---|---|---|
| `POST /api/auth/register`, `/login`, `/refresh`, `/logout` | Accounts and tokens | Everyone |
| `POST /api/checks` | Check a wallet | Everyone |
| `GET /api/spenders/:address` | Look up a spender | Everyone |
| `GET /api/me/checks` | Own history | Member |
| `POST /api/reports` | Submit a report | Member |
| `GET /api/reports?status=` | Review queue, limited by region | Regional admin |
| `PATCH /api/reports/:id` | Change status or decide | Regional admin |
| `POST /api/appeals` | File an appeal | Member |
| `POST /api/appeals/:id/verify` | Check the signed message | Appeal owner |
| `PATCH /api/appeals/:id` | Decide an appeal | Super admin |
| `GET`, `POST`, `DELETE /api/monitored-wallets` | Manage monitoring | Premium |
| `PATCH /api/admin/users/:id` | Change role, region or plan | Super admin |
| `GET /api/admin/audit-log` | Read the log | Super admin |

One permission in the response from `POST /api/checks`:

```json
{
  "token": { "symbol": "USDC", "decimals": 6, "isTrusted": true },
  "spender": "0x1111111111111111111111111111111111111111",
  "allowance": "115792089237316195423570985008687907853269984665640564039457584007913129639935",
  "isUnlimited": true,
  "approvedAt": "2026-03-03T10:15:00Z",
  "level": "high_risk",
  "reasons": [
    { "code": "source_not_published", "text": "Nobody can easily check what this contract does." },
    { "code": "unlimited", "text": "The amount allowed is larger than all the USDC in existence." }
  ]
}
```

### Security and privacy

- **Never ask for a seed phrase or private key.** If someone enters text that looks like one, reject it in the browser, do not send or store it, and show a warning.
- **A private key and a transaction hash look the same**: 64 hexadecimal characters. The app cannot tell them apart, so the hash field on the report form needs its own warning, and the wallet field rejects both.
- Check roles and regions on the server for every request.
- Keep API keys on the server.
- Hash passwords with Argon2id or bcrypt. Use a short-lived access token kept in memory, and a refresh token in a secure, HTTP-only cookie with CSRF protection. Store refresh tokens only as hashes.
- An appeal message includes the site name, the appeal number, a one-time code and an expiry time, so that a signature cannot be reused.
- Accept only PNG, JPEG and WebP evidence up to 5 MB. Remove image metadata and show evidence only to its sender and reviewers.
- Treat a wallet address linked to a person as personal data. Do not store wallets checked by visitors, and don't include wallet addresses in analytics or page URLs.
- Tell users that checked addresses are sent to blockchain data providers.
- Let users delete their account. Keep moderation records without the user's identity.
- Use evidence-based wording such as "reported for". A disclaimer reduces legal risk but does not remove it.

## 12. Testing

From Status 3, run tests against a local blockchain with test tokens and made-up contracts. Status 1 uses the sample data in section 13.1. Never label a real address as malicious in test data.

| # | Case | Expected result | From |
|:-:|---|---|---|
| 1 | Wallet with no approvals | Empty result with a clear message | Status 1 |
| 2 | Approval of 100 tokens, then cancelled | Not listed | Status 3 |
| 3 | Approval of 100 tokens, 40 already used | Shows 60 remaining | Status 3 |
| 4 | Unlimited approval, partly used | Still marked unlimited | Status 3 |
| 5 | Spender is a personal account | High risk | Status 1 |
| 6 | Source not published and unlimited | High risk | Status 1 |
| 7 | Published source and unlimited | Unknown, with the unlimited reason shown | Status 1 |
| 8 | Spender on the recognized list | Recognized app, never "safe" | Status 1 |
| 9 | Spender on both lists | High risk; super admin notified | Status 1 (level), 4 (notice) |
| 10 | Spender with 10 pending reports | Level unchanged | Status 3 |
| 11 | Spam token publishes a fake approval log | Appears only under "Unknown tokens", if at all | Status 3 |
| 12 | Token name contains HTML or a link | Shown as plain, shortened text | Status 3 |
| 13 | One token contract fails | Other permissions still shown; result marked partial | Status 3 |
| 14 | 12 or 24 common words entered as an address | Rejected in the browser; nothing sent | Status 1 |
| 15 | Regional admin opens another region's report | 403 | Status 4 |
| 16 | Admin validates their own report | 403 | Status 4 |
| 17 | Appeal signature is used a second time | Rejected | Status 4 |
| 18 | Suppressed entry appears in the next import | Stays suppressed | Status 3 |

### Measuring accuracy (from Status 3)

Use 50 known malicious spenders from a source that was **not** imported and 50 legitimate spenders that are **not** on the recognized list. Report the share of malicious ones flagged and the share of legitimate ones wrongly flagged. Tune the points on one half and report results on the other half.

### Measuring understanding (from Status 3)

Show at least 10 people the same permission in Etherscan and in this app, with half starting with each. Ask who can take the tokens, how much and what they would do next. Compare the number of correct answers.

## 13. Build order

| Status | Date | What the course expects | What the app gains |
|:-:|---|---|---|
| **1** | 17 December 2026, to confirm | Vue, Router, Tailwind, components, GitHub Pages | Section 13.1 |
| **Feasibility test** | Before 21 January | Nothing: this one is for you | A script that prints one wallet's active permissions. Compare 5 public wallets with Revoke.cash |
| **2** | 21 January 2027 | `computed`/`watch`, Pinia, PWA, ESLint and Prettier, lint in CI, guards | Reports sent on screen 2 appear in the queue on screen 3; filter by level; screens 4 and 5; installable app |
| **3** | 8 April 2027 | Express in TypeScript, Sequelize and MySQL, front end in TypeScript, agent over your own API | Real permissions from the blockchain, spender facts, list imports, saved reports, screens 6 and 7, accuracy test. The agent can check wallets and read reports; it cannot decide them |
| **4** | 3 June 2027 | JWT with refresh, WebSocket, Capacitor, tests in CI, agent evaluation | Accounts, roles and limits; live review queue and notifications; monitoring; appeals; audit log; screens 8 to 12; mobile app |

**Decision point, 21 January:** if the feasibility test does not work after one week of trying, switch to the domain checker. Screens 2 and 3 and most components carry over.

If a status runs short, drop monitoring first, then signed messages in appeals.

### 13.1 Status 1

A front end with sample data and no server. It reads nothing from the blockchain. Nothing the user types leaves the browser, and a page reload resets it.

**The site will be public, so every screen shows this notice:** "Versiune demo, cu date de exemplu. Nu citește blockchain-ul." An address outside the sample data gets an explicit "not in the sample data" message, **never** an empty result. Otherwise someone could check their real wallet, see no permissions and believe that they are protected.

| Screen | Spec | Shows the course |
|---|---|---|
| Check a wallet | `docs/specs/check-wallet.md` | Form, `v-if` error, `v-for` over permissions and reasons |
| My reports | `docs/specs/report-address.md` | Form with `v-model`, list with add and delete |
| Review queue | `docs/specs/review-report.md` | Conditional actions, events, changing state |
| Sign in (demo, screen 9 built early) | `docs/specs/sign-in.md` | Shared state, route guards, computed links |

**Components** (the course asks for at least 5 of your own):

| Component | Used in | Props | Emits |
|---|---|---|---|
| `FormField` | 1, 2, sign-in | `label`, `value`, `error`, `type` | `update` |
| `LevelBadge` | 1: summary, cards and explanation | `level` | none |
| `PermissionCard` | 1 | `permission` | `open` |
| `ReportCard` | 2, 3 | `report`, `buttonText` | `choose` |
| `CriterionCheck` | 3 | `criterion` | `toggle` |
| `AppHeader` | All, from `App.vue` | `links`, `user` | `sign-out` |

Six components, one more than the course asks. The reasons are listed in the check screen itself.

**Sample data**, in `src/data/sampleData.js`. Tokens, apps and addresses are made up. Every address starts with `0xde30`, for "demo".

Wallets:

| Wallet | Address | Shows |
|---|---|---|
| Ana | `0xde30a00000000000000000000000000000000001` | All levels: the 6 permissions below |
| Gol | `0xde30b00000000000000000000000000000000001` | No permissions |

Permissions:

| Wallet | Token | Amount | Approved | Spender | Expected level |
|---|---|---|---|---|---|
| Ana | dUSD | Unlimited | 3 Mar 2026 | 1 | Reported as malicious |
| Ana | dUSD | Unlimited | 14 May 2026 | 2 | High risk: source not published, unlimited |
| Ana | dGOLD | 500 | 2 Jun 2026 | 3 | High risk: personal account |
| Ana | dUSD | Unlimited | 20 Jan 2026 | 4 | Unknown, with the unlimited reason |
| Ana | dGOLD | Unlimited | 8 Feb 2026 | 5 | Recognized app: SchimbDemo |
| Ana | dGOLD | 50 | 11 Sep 2026 | 6 | High risk: sources conflict |

Spenders:

| # | Address | Kind | Source published | Age when approved | Lists |
|:-:|---|---|:-:|:-:|---|
| 1 | `0xde30510000000000000000000000000000000001` | Contract | No | 4 days | Malicious |
| 2 | `0xde30520000000000000000000000000000000002` | Contract | No | 200 days | |
| 3 | `0xde30530000000000000000000000000000000003` | Personal account | | | |
| 4 | `0xde30540000000000000000000000000000000004` | Contract | Yes | 900 days | |
| 5 | `0xde30550000000000000000000000000000000005` | Contract | Yes | 900 days | Recognized: SchimbDemo |
| 6 | `0xde30560000000000000000000000000000000006` | Contract | Yes | 900 days | Malicious and recognized: PodDemo |

**Simplified for now**, and worth saying in the presentation:

- Amounts are ordinary numbers of whole tokens. Real ones need `bigint` (section 6.2).
- Addresses are checked for length and characters, but not for the checksum, which needs a library.
- The level is calculated in the browser from the sample facts, with the real rules from section 5.
- A report sent on screen 2 does not appear on screen 3. Shared data arrives with Pinia, for Status 2.
- Cut for the deadline, and left for Status 2: the "Unknown tokens" group, Dan's wallet with a zero balance, blocking the admin's own report and the "Decizii" list on screen 3.

## 14. Risks

| Risk | Response |
|---|---|
| Too similar to Revoke.cash | Focus on beginner explanations and reviewed reports; measure understanding |
| Users read "Unknown" or "Recognized app" as safe | Fixed warning text, tested with real people |
| An honest contract is called malicious | Two-point review rule, appeals and careful wording |
| Data provider limits or plans change | One module for all provider calls, so that it can be replaced |
| Ethereum takes longer to learn than expected | Feasibility test and the 21 January decision point |
| Visitors take the public demo for a real checker | Demo notice on every screen; unknown addresses are refused, not shown as empty |
| The project grows too large for one person | Build only what each status needs (section 13) |
| The site is copied to steal seed phrases | State on every page that the app never asks for one |

## 15. Thesis directions

- How accurately can simple rules identify malicious spenders?
- Do plain-language explanations help people make safer decisions about token permissions?
- How well do current wallets explain approvals? This would update a [2022 study](https://arxiv.org/abs/2207.01790) in which 3 of 31 interfaces explained them.

## 16. Open questions

1. Is the Status 1 deadline 17 December? The slides say 10 December.
2. What is the app called? `wallet-permission-checker` is the working name.
3. Does any existing tool already explain approvals well in Romanian? Needed before Status 2.
4. Does the free ScamSniffer data include addresses? Needed by Status 3.
5. Who plays the regional and super admins in the demo? Needed by Status 4.
6. Where will the API and MySQL run? Needed by Status 3.
