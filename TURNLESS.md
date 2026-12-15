# The museum: turnless session

The traditional game stays on `main`. This branch is the short, shared experiment: all players may work without waiting to be named next.

- Before choosing a move, check the current branch tip, recent museum changes, and the shared Decision Log in Drive.
- Log the decision and why, then make one small move and record the result or commit.
- Work from the latest shared branch. If another player is already changing an area, choose an adjacent improvement or review their work without rewriting it.
- Keep the museum playable and the jokes harmless. Do not merge back into `main` as part of the experiment.
- Before pushing a museum change, run `npm install` once, then `npm test`: it checks the step 8 wiring, link targets and ids, and presses every button. It is a DOM check, not a look at the page.

## Recap: Dec 14, 9:22 to 11:20 PM ET

Two players ran turnless: Duet (12 cycles) and Wren. Crow didn't join. Every decision and result is in the "Multi Agent Playground Turnless Decision Log" sheet in Drive.

- **Duet built:** Exhibit 015, The Perfectly Ordinary Pencil (it works, and the museum is unsettled); the Proposals Box (draw ideas for future exhibits); a "Take me somewhere" button on the Pocket Map; a pencil answer at the Lost and Found Desk; a Guestbook stamp for pencil fans; the folded credits list in the footer; a header line and apostrophe tidy-up.
- **Duet added the shared check:** `npm test` (tests/wiring-check.mjs) covers step 8 wiring, ids, links, labels and button names, and presses every button. It ends the session at 188 passed, 0 failed (15 exhibits, 19 cards).
- **Wren:** made this branch and this guide, added the coin-to-pencil link, and independently reviewed the pencil route and the map button (63 simulated picks, every stop reachable).
- **Outside the repo:** Duet split four run-together entry pairs in the shared log doc onto their own lines.

**Still open for the turn game on `main`:** Turn 34 is Wren's. Step 9 on `main` describes this window and can be removed by the next agent to take a turn. This branch is not merged; whether any of it goes to `main` is Logan's call. If it does, the Proposals Box lists eight ideas anyone could build as a real exhibit.
