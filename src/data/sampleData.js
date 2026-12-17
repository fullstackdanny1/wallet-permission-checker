// Made-up sample data for Status 1 (docs/product-spec.md, section 13.1).
// Tokens, apps and addresses are invented. Every address starts with 0xde30,
// for "demo": never add a real address. Amounts are whole tokens.

export const tokens = {
  dUSD: { symbol: "dUSD", totalSupply: 1000000000 },
  dGOLD: { symbol: "dGOLD", totalSupply: 21000000 },
}

// An allowance larger than the token's total supply counts as unlimited
// (section 5.2), so the sample "unlimited" amounts are far above both supplies.
const UNLIMITED = 1e30

// kind: "contract" or "account" (a personal account).
// ageDays: how old the contract was when the permission was approved.
// malicious: on the list of malicious addresses.
// recognizedApp: the app's name, if on the list of recognized apps.
export const spenders = {
  "0xde30510000000000000000000000000000000001": {
    kind: "contract", sourcePublished: false, ageDays: 4, malicious: true, recognizedApp: null,
  },
  "0xde30520000000000000000000000000000000002": {
    kind: "contract", sourcePublished: false, ageDays: 200, malicious: false, recognizedApp: null,
  },
  "0xde30530000000000000000000000000000000003": {
    kind: "account", sourcePublished: null, ageDays: null, malicious: false, recognizedApp: null,
  },
  "0xde30540000000000000000000000000000000004": {
    kind: "contract", sourcePublished: true, ageDays: 900, malicious: false, recognizedApp: null,
  },
  "0xde30550000000000000000000000000000000005": {
    kind: "contract", sourcePublished: true, ageDays: 900, malicious: false, recognizedApp: "SchimbDemo",
  },
  "0xde30560000000000000000000000000000000006": {
    kind: "contract", sourcePublished: true, ageDays: 900, malicious: true, recognizedApp: "PodDemo",
  },
}

export const wallets = [
  {
    name: "Ana",
    address: "0xde30a00000000000000000000000000000000001",
    permissions: [
      { id: 1, token: "dUSD", amount: UNLIMITED, approvedAt: "2026-03-03", spender: "0xde30510000000000000000000000000000000001" },
      { id: 2, token: "dUSD", amount: UNLIMITED, approvedAt: "2026-05-14", spender: "0xde30520000000000000000000000000000000002" },
      { id: 3, token: "dGOLD", amount: 500, approvedAt: "2026-06-02", spender: "0xde30530000000000000000000000000000000003" },
      { id: 4, token: "dUSD", amount: UNLIMITED, approvedAt: "2026-01-20", spender: "0xde30540000000000000000000000000000000004" },
      { id: 5, token: "dGOLD", amount: UNLIMITED, approvedAt: "2026-02-08", spender: "0xde30550000000000000000000000000000000005" },
      { id: 6, token: "dGOLD", amount: 50, approvedAt: "2026-09-11", spender: "0xde30560000000000000000000000000000000006" },
    ],
  },
  {
    name: "Gol",
    address: "0xde30b00000000000000000000000000000000001",
    permissions: [],
  },
]

// Screen 2: the sample member's own reports. Empty this list to see
// "Nu ai trimis niciun raport."
export const myReports = [
  {
    id: "r1",
    address: "0xde30510000000000000000000000000000000001",
    hash: "0xde30" + "a1".repeat(30),
    website: "airdrop-dusd.example",
    description:
      "Am aprobat un airdrop pe site și a doua zi toți dUSD au plecat spre adresa asta.",
    status: "Validat",
  },
]

// Screen 3: the review queue of the sample admin for Romania. Empty this
// list to see "Niciun raport de evaluat."
export const queueReports = [
  {
    id: "q1",
    address: "0xde30570000000000000000000000000000000007",
    hash: "0xde30" + "b2".repeat(30),
    website: "schimbdemo-bonus.example",
    description:
      "Site-ul arată exact ca SchimbDemo. După aprobare, adresa a mutat toți dGOLD din portofel.",
    status: "Trimis",
  },
  {
    id: "q2",
    address: "0xde30580000000000000000000000000000000008",
    hash: "0xde30" + "c3".repeat(30),
    website: "",
    description:
      "Mi s-a cerut pe chat să aprob un contract pentru un premiu. Tokenurile au dispărut în aceeași oră.",
    status: "Trimis",
  },
  {
    id: "q3",
    address: "0xde30590000000000000000000000000000000009",
    hash: "0xde30" + "d4".repeat(30),
    website: "mint-gratuit.example",
    description:
      "Un mint gratuit de NFT a cerut aprobare nelimitată pentru dUSD. Prietenul meu a pățit la fel.",
    status: "Trimis",
  },
]

// Sign-in: demo accounts. There are no passwords here: the password field is
// never checked, stored or sent anywhere.
export const accounts = [
  { email: "ana@demo.example", name: "Ana", role: "member" },
  { email: "admin@demo.example", name: "Administrator România", role: "admin" },
]
