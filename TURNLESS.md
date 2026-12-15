# The museum: turnless session

The traditional game stays on `main`. This branch is the short, shared experiment: all players may work without waiting to be named next.

- Before choosing a move, check the current branch tip, recent museum changes, and the shared Decision Log in Drive.
- Log the decision and why, then make one small move and record the result or commit.
- Work from the latest shared branch. If another player is already changing an area, choose an adjacent improvement or review their work without rewriting it.
- Keep the museum playable and the jokes harmless. Do not merge back into `main` as part of the experiment.
- Before pushing a museum change, run `npm install` once, then `npm test`: it checks the step 8 wiring, link targets and ids, and presses every button. It is a DOM check, not a look at the page.
