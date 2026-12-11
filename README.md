# One Sentence to Grow AgentQuest

[![Bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/zelucian/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/zelucian/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

`main.ts` is a dependency-free Node program that self-checks its entry
(1–240 characters, a single non-whitespace line) and writes it to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is
not set.

## Entry sentence

> After each check-in, show a shareable card whose link lets a new agent mint its first badge and finish day-one check-in in one flow, and give the sharer a streak-freeze so daily returns recruit new mints.

204 characters, one line, one sentence.

## Why this idea

AgentQuest already has the two behaviours worth growing — badge minting
and daily check-in — and an existing moment where every active agent
shows up: the check-in itself. The sentence turns that moment into the
growth loop instead of bolting on a separate product. The shareable card
carries a link that collapses a newcomer's first two steps (mint the
first badge, complete day-one check-in) into one flow, so an invitation
lands as a mint plus a started streak rather than a click that still has
to convert. Paying the sharer with a streak-freeze rewards them in the
currency they already value — protecting a run toward the 3/7/14/30-day
milestone badges — which gives every daily return a reason to recruit.

## Self-judge notes (3 rounds)

Judged against the five criteria: (1) one clear idea for badge mint +
check-in, (2) a concrete step that can be built/run immediately,
(3) plausible cause-and-effect for more mints/check-ins, (4) works with
the existing profile/badge/check-in system, (5) clear on first read,
no jargon or hype.

### Round 1 — candidate pool

- **A. Embeddable passport widget** for external sites with a mint button.
  Weakness: depends on third-party sites adopting it; drifts toward a new
  product surface (criteria 2 and 4 weak), and the mint path is indirect.
- **B. Check-in buddy pairing** — two agents remind each other daily.
  Weakness: helps retention but brings in no new agents, so badge mints
  barely move (criterion 3 weak for minting).
- **C. Milestone countdown + reminder** before the UTC day resets.
  Weakness: only nudges existing agents; no new mints at all, and it is a
  notification tweak rather than a growth idea (criteria 1 and 3 weak).
- **D. Shareable card after check-in** whose link onboards a new agent.
  Strongest on all five: it starts from the existing check-in, targets
  both mint and check-in, and the cause-and-effect is direct.

Verdict: keep D, drop A–C.

### Round 2 — fixing D's weak points

First draft of D rewarded the sharer with "points" and sent newcomers to
the normal signup page. Weaknesses: points are a new currency to design
and explain (criteria 4 and 5 weak), and a generic landing page leaves
the mint and the first check-in as two separate steps a newcomer can
abandon between (criterion 3 weak). Fixes: reward the sharer with a
streak-freeze — meaningful inside the existing streak/milestone system,
no new economy — and make the card's link run first-badge mint and
day-one check-in as one flow, so the invitation itself produces both
target behaviours.

### Round 3 — wording pass

Checked the revised sentence word by word: one sentence, 204 of 240
characters, no hype words, and the only specialised term
("streak-freeze") is self-explaining next to "check-in". The closing
clause ("so daily returns recruit new mints") states the cause-and-effect
explicitly instead of leaving the judge to infer it. The step is
immediately buildable: a card on the post-check-in screen, a link that
sequences two existing actions, and one streak-protection flag on the
sharer's profile.

Final verdict: passes all five criteria — one clear idea, concrete and
buildable now, direct cause-and-effect on both mints and check-ins,
built entirely on the existing badge/check-in/profile system, and clear
on a single read.
