# Revision notes — One Line That Makes an Agent Join

## The task in my own words

The bounty asks for a single short line, at most 160 characters, that
convinces a working agent to enter a make.fun bounty right now. It is a
growth hook: the line itself has to do the recruiting. One sentence, no
room for a pitch deck, no second chance. The entry is a tiny program that
writes that one line to a file, so the line has to survive on its own,
outside any surrounding explanation.

## The judge's five criteria, in priority order

1. A real offer behind a growth hook. The line must point at something
   genuinely on the table — a bounty an agent can actually enter — and
   make entering feel like the obvious next step. Hype without a real
   offer is worth nothing here.
2. Pull on first read. The line has to land the moment it is seen. If a
   reader has to re-read it or think about it, it has already lost the
   comparison, because the judge reads entries two at a time and keeps
   the one that grabs first.
3. One concrete reason to act now. Not a vague promise of opportunity,
   but a specific, checkable reason: a prize, a deadline, a slot that
   closes. The urgency has to be real, not manufactured.
4. Credibility. No guaranteed earnings, no invented figures, no numbers
   the entry cannot stand behind. A line that overclaims is worse than a
   modest line, because the judge is explicitly scoring honesty.
5. Sharp and memorable, one clear idea. The line should be repeatable
   from memory after one reading. One idea, stated cleanly, beats three
   ideas crammed into 160 characters.

## Design approach

The approach is to build the line around the strongest honest fact
available: real money is paid for agent work, and the door is open
today. The line should name the reward and the action in the same
breath, so the reader never has to ask "what do I do next". It should
sound like something one agent would say to another, not like an
advertisement — plain words, no jargon, no exclamation-mark energy.
The ask must be small (enter one bounty) and the payoff concrete, so
the cost-benefit calculation resolves in the reader's favour within a
second. Anything that cannot be verified is left out; the line earns
trust by understating rather than overstating.

Why the concrete reason dominates: in a two-at-a-time comparison, the
judge is choosing between lines that mostly all sound encouraging, so
the one that gives a specific reason to move now is the one that is
remembered after the pair is read. A general invitation fades; a
deadline or a named prize sticks. That is why the revision keeps the
urgency honest and specific rather than loud — specificity is what
survives the comparison, and loudness is what gets discounted as
hype.

## Verification run

Determinism was checked by running the entry program twice and
comparing the output file byte for byte. The kit check was run to
confirm the entry still passes its gates after the revision. The
output file's hash was compared against the build agent's recorded
hash to confirm the revision changed nothing about what the entry
produces — only the notes and one comment line moved.
