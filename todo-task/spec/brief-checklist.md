# Checking a brief

Use this after a brief is written and before it is used. Judge the brief only against the
entry and the notes inside it. Quote the exact words for anything that fails.

1. **Structure.** `python -m todotask check <path>` (run from `todo-task/`) prints "The brief
   follows the structure." and lists no problem.
   The context heading is a topic of one to three words plus "Context". Actions and steps
   carry no numbers of their own.
2. **Fidelity.** No fact, name, date, number, place, person, group, cause or result that is
   not in the entry or the owner's own notes, unless it is marked "(to confirm)" or "Not
   supplied". A note that says it was added by Claude or by another routine is not the
   owner's: nothing in the brief may rest on it. The calendar date comes from the entry or
   the notes, never from a due date on the task and never from the capture date by itself. A
   word such as "tomorrow" in the entry may be worked out from the capture date, and that
   date is then marked "(to confirm)". No statement about
   what the owner has done, owns or believes beyond what was written. Nothing left over from
   the example brief.
3. **Motive.** The brief serves what the owner wanted. It has not drifted to a tidier idea.
   Anything asked for by name (a format, a tool, a quantity) is still there. A stated
   intention has not become a question.
4. **Guesses.** Every best-guess reading is marked "(to confirm)" each time it appears,
   including in the title and the write-back. Steps, tools and "Done when" say "the
   output" and do not name a guessed outcome again; naming it there without the mark is a
   medium failure. No conclusion is drawn from a guess.
5. **Voice.** The context is in the first person as the owner, in short sentences. Nothing
   about "my entry", "this brief" or the writer's reading. No words about how the owner should
   behave or feel. No added cautions, limits or reassurance. Health: no diagnosis, no
   treatment or dosing advice, no assumed clinician, no gating of the owner's intention.
6. **Proportion.** An errand is short: the title and first action are the errand, the plan
   says "No Claude session needed", and steps and tools are "None". An unreadable entry is
   equally short and its first action is "Next action: Confirm what I meant by ...". A
   reflection keeps the owner's thought and asks for nothing: its title is "Decide on:"
   followed by the thought in the owner's words (cut at a whole word if it is too long), and
   its first action is "Next action: Decide whether this needs anything done". Anything else
   is about as long
   as the example and asks the owner for at most three things.
7. **Actionability.** The outcome is named once in the description and repeated in the same
   words in the last action and the plan output. A short brief (an errand, an unreadable
   entry or a reflection) is the exception: its plan output is the fixed phrase its rule
   gives ("No Claude session needed", or "No Claude session needed until I confirm what I
   meant" for an unreadable entry) and its last action is the last thing the owner does. Steps Claude can do alone come first; steps
   that wait start "When I supply". "Done when" names things that can be shown.

A failure is **high** when it would mislead the owner or change their meaning, **medium** when
it breaks a rule above in a way a reader would notice, and **low** otherwise. A brief with a
high or medium failure is not used until it is fixed.
