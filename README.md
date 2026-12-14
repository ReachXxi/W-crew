# w-Crew

The group chat your crew already has, with the ajo, the dues and the
calendar inside it.

```bash
npm install
npm run dev
```

That is the whole setup. No environment variables are required, no
database, no accounts. Everything runs in the browser.

## Opening this in bolt.new or StackBlitz

It is built to. There are no native modules, no postinstall scripts, no
path aliases needing extra resolver config, and nothing outside a plain
Vite + React + TypeScript project. `npm install && npm run dev` is the
same there as locally.

## What is real, and what needs a server

Most of this app genuinely works with no backend, because the crew's
whole world lives in IndexedDB.

**Real, today, no server:**

- The money. Integer kobo throughout, an append-only ledger, and every
  balance computed as a fold over it — there is no stored balance
  anywhere to drift. `npm test` covers the ajo rotation, the dues
  cycles and the late fee.
- Ajo / esusu with a fixed payout queue, disbursement on the last
  contribution rather than on a date, and a standings table where every
  member's in and out must match when a circle completes.
- Dues with a grace period and a flat late fee into the crew's bonus
  pot.
- Bank-transfer claims: a member claims, a treasurer confirms against
  their statement. Approving runs the same payment path everything else
  does.
- Ayò Olọ́pọ́n with correct rules, including the twelve-seed origin skip,
  backwards capture, the starvation rule and the grand-slam forfeit.
- Calendar export as `.ics`, which imports into Google, Apple and
  Outlook for real.
- Installing to a home screen as a PWA, and working offline.
- **Calls.** Real WebRTC — `getUserMedia`, `RTCPeerConnection`, real
  media. With the default same-browser signalling, open w-Crew in two
  tabs and the call between them is genuine peer-to-peer.

**Needs hosting:**

- *Calling between devices.* WebRTC connects peers directly but cannot
  introduce them. `server/signal.mjs` is the relay — about forty lines,
  `npm run signal`, then set `VITE_SIGNAL_URL=ws://your-host:8787`.
  Nothing in the app changes.
- *TURN.* Roughly one connection in six sits behind a NAT that no
  signalling can traverse and needs a media relay (coturn, or a hosted
  provider). Without one those calls fail to connect rather than
  sounding bad, and the call screen says so.
- *A real crew account number.* Minting a virtual NUBAN is a licensed
  bank integration. The account shown is marked as a demo and the app
  warns that no transfer to it will arrive anywhere.
- *Two-way calendar sync.* Needs OAuth and somewhere to keep tokens.
  `.ics` export covers what almost everyone actually wants.

## Layout

```
src/domain/     pure rules — no React, no browser, fully testable
  money.ts      kobo, formatting, largest-remainder allocation
  ledger.ts     append-only entries; every balance is a fold
  ajo.ts        rotating savings: queue, rounds, standings
  dues.ts       monthly cycles, grace, late fee
  claims.ts     bank transfers, claimed and reviewed
  ics.ts        RFC 5545 calendar export
  games/ayo.ts  Ayò Olọ́pọ́n
src/call/       WebRTC: swappable signalling, peer mesh
src/store/      the only place state changes
src/screens/    one file per screen
src/ui/         shared pieces
server/         the signalling relay
tests/          npm test
```

`src/domain` has no imports from React or the DOM, which is why the
money rules can be tested in milliseconds and could move to a server
without the screens knowing.

## Tests

```bash
npm test
```

They cover the things that cost somebody money if they are wrong: that
an ajo pot always divides back to exactly what was collected, that a
late fee never compounds, that a transfer claim moves no money until a
human approves it, and that Ayò never creates or loses a seed.
