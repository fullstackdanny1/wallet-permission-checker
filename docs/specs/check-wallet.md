# Check a wallet

Status: draft · Owner: <your name>

Screen 1, route `/`. Rules and sample data: docs/product-spec.md, sections 4, 5 and 13.1.

## Goal

Anyone can paste a wallet address and see who can spend its tokens, what each permission means and which ones look risky.

## Out of scope

- A server, the blockchain or any network request. Data comes only from `src/data/sampleData.js`.
- Connecting a wallet, or cancelling a permission from the app.
- A "safe" message or a single score for the wallet, in any wording.
- Checksum validation, names such as `ana.eth`, and wallet addresses in the page URL.
- A history of checked wallets.
- The closed "Tokenuri necunoscute" group, and the unknown token in Ana's wallet.
- Dan's wallet, the one permission with a token balance of zero.

## Behavior

- [ ] When the page opens, I see "Versiune demo, cu date de exemplu. Nu citește blockchain-ul." and, next to the field, "Nu îți cerem niciodată fraza de recuperare sau cheia privată."
- [ ] With an empty field, "Verifică" is disabled.
- [ ] Two buttons, "Ana" and "Gol", each fill the field with a sample address.
- [ ] When I check `0x123`, I see "Scrie o adresă validă: 0x și 40 de caractere." and no result.
- [ ] When I check 12 or more words, or 64 hexadecimal characters, the field empties at once and I see "Asta poate fi o frază de recuperare sau o cheie privată. Nu o da nimănui." The text appears nowhere else.
- [ ] When I check a valid address that is not in the sample data, I see "Adresa nu e în datele de exemplu, deci nu știm ce permisiuni are." and no permission list.
- [ ] For Ana, the summary shows: 1 raportat ca periculos, 3 cu risc ridicat, 1 necunoscut, 1 aplicație recunoscută.
- [ ] For Ana, each permission shows its token, amount ("fără limită" or a number), date and level, with an icon and text.
- [ ] When I open the permission of spender 2, I see the full address, the explanation that it can take all dUSD tokens, and two reasons: its code is not published, and the permission is unlimited.
- [ ] When I open the permission of spender 3, I see "Risc ridicat" and the reason that it is a personal account.
- [ ] When I open the permission of spender 5, I see the name SchimbDemo and the advice to cancel if I no longer use it.
- [ ] When I open the permission of spender 6, I see "Risc ridicat" and the reason that the sources conflict.
- [ ] Every open permission shows how to cancel it: go to Revoke.cash or Etherscan, check the address, then cancel.
- [ ] For Gol, I see "Nicio permisiune activă în datele de exemplu."
- [ ] At 375 px nothing scrolls sideways, including full addresses. At 1280 px the list and the explanation sit side by side.

## Done when

- [ ] every behavior line has been checked
