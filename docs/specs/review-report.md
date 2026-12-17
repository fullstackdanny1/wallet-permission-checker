# Review a report

Status: draft · Owner: <your name>

Screen 3, route `/review`. Rules: docs/product-spec.md, sections 7.2 and 13.1.

## Goal

A regional admin reads a report and validates or rejects it, following the two-point rule.

## Out of scope

- Real sign-in and access control. Only the demo admin opens the screen (docs/specs/sign-in.md); it shows the sample admin for Romania.
- Reports sent on the "Rapoartele mele" screen. The queue has its own sample reports.
- "Needs more information", appeals and the audit log.
- Adding the address to the malicious list used by the check screen.
- Links to the reported website or to a block explorer.
- The admin's own report and the "Nu poți evalua propriul raport." message. The queue has no report by the admin.
- The "Decizii" list of decided reports.

## Behavior

- [ ] When the screen opens, I see the demo notice, "Administrator: România" and at least three waiting reports.
- [ ] When I open a report, I see its full address, transaction hash, website (if any) and description, plus the four criteria from section 7.2.
- [ ] "Validează" is disabled until at least two criteria are ticked and a reason is written.
- [ ] If I untick a criterion and only one is left, "Validează" is disabled again.
- [ ] "Respinge" is disabled until a reason is written. It needs no criteria.
- [ ] After a decision, the report leaves the queue.
- [ ] When I open another report, the ticks and the reason start empty.
- [ ] With an empty queue, I see "Niciun raport de evaluat."
- [ ] At 375 px the open report comes above the queue. At 1280 px they sit side by side.

## Done when

- [ ] every behavior line has been checked
