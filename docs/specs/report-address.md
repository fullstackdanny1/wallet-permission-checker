# Report an address

Status: draft · Owner: <your name>

Screen 2, route `/reports`. Rules: docs/product-spec.md, sections 7.1, 11 and 13.1.

## Goal

A member reports an address that took tokens, with evidence, and sees the reports they have sent.

## Out of scope

- Sending the report anywhere, or keeping it after a reload or after leaving the screen.
- Checking the transaction on the blockchain, and screenshots. Both need a server.
- Showing the new report in the review queue. That needs shared data (Status 2).
- Changing any risk level: a pending report never does.
- Real sign-in. Only a signed-in demo member or admin opens the screen (docs/specs/sign-in.md).

## Behavior

- [ ] The demo notice is visible. The form has: address, transaction hash, website (optional) and description.
- [ ] Next to the hash field I see "O cheie privată arată la fel ca un hash. Copiază hash-ul doar din Etherscan."
- [ ] While I write the description, a counter shows how many characters I have, out of the minimum of 50.
- [ ] When I send with an invalid address (not `0x` and 40 hexadecimal characters), I see an error under that field and nothing is added.
- [ ] When I send with an invalid hash (not `0x` and 64 hexadecimal characters) or a description under 50 characters, I see an error for each and nothing is added.
- [ ] When I send a complete report, it appears first in "Rapoartele mele" with the status "Trimis", and the form empties.
- [ ] The website appears in the list as plain text, with `[.]` instead of the dot, never as a link.
- [ ] The list starts with one sample report, with the status "Validat". It has no "Retrage" button; reports with the status "Trimis" do, and it removes only that report.
- [ ] If the list is empty, I see "Nu ai trimis niciun raport." (To try it, empty the sample data.)
- [ ] At 375 px the form comes above the list. At 1280 px they sit side by side.

## Done when

- [ ] every behavior line has been checked
