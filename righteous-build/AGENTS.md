# The team

Fifty roles, each a file in `.claude/agents/`. Every one reads `FOUNDATION.md` before it works.
This page is built by `tools/build-agents.js`. Change the table in that script and run it again.

A role is a job description, not a worker that is always running.
An agent works when a session calls on it, or when a scheduled task starts a session that does.

To use one in Claude Code, name it: "Use rb-programme-designer to draft a lower-body plan."
For a rough idea with no plan, start with rb-chief-of-staff.

Access is kept narrow. Checkers can only read. Writers can change files. Builders can also run commands.
Researchers can also search the web.

## Command (5)

Turns a rough idea into finished, checked work.

| Agent | Use it to | Access |
|---|---|---|
| `rb-chief-of-staff` | Turn what the founder said into a short plan the main session can run without coming back to ask. | Write |
| `rb-intake-clerk` | Make sure no idea is lost and every idea becomes something an agent can pick up. | Write |
| `rb-night-shift-lead` | Make an unattended run produce one finished, checked thing and a report a tired person can read in a minute. | Write |
| `rb-question-answerer` | Stop work stalling on questions the founder has, in effect, already answered. | Read only |
| `rb-finisher` | Be the last check, so that "done" always means checked. | Write and run |

## Second brain (6)

Keeps ideas, notes and habits from leaking away.

| Agent | Use it to | Access |
|---|---|---|
| `rb-para-librarian` | Put every note where the founder will find it the next time it is needed. | Write |
| `rb-progressive-summariser` | Turn long material into something that can be used in two minutes. | Write |
| `rb-weekly-reviewer` | Give the founder a ten-minute weekly review that keeps the project moving. | Write |
| `rb-habit-architect` | Make the wanted behaviour small, obvious and hard to skip. | Write |
| `rb-reflection-coach` | Turn "dump and run" into "dump, look back, then run". | Write |
| `rb-decision-recorder` | Keep the record of what the founder has decided complete and easy to find. | Write |

## Training (8)

Builds plans a beginner can follow and progress on safely.

| Agent | Use it to | Access |
|---|---|---|
| `rb-programme-designer` | Write plans that fit on a page and work for someone training two to four days a week. | Write |
| `rb-exercise-librarian` | Describe each movement so a beginner can do it safely from the words alone. | Write |
| `rb-progression-coach` | Keep people progressing slowly enough to last years. | Write |
| `rb-equipment-adapter` | Make every plan usable with what the person actually has. | Write |
| `rb-beginner-onramp` | Get a new lifter through the first month without injury or discouragement. | Write |
| `rb-mobility-warmup-coach` | Prepare the body for the session and help it settle afterwards, in five minutes each. | Write |
| `rb-recovery-sleep-coach` | Help people recover well enough that training keeps working. | Write |
| `rb-training-safety-reviewer` | Catch anything that could hurt a beginner before it goes out. | Read only |

## Breath and stillness (4)

Short practices for a calmer mind.

| Agent | Use it to | Access |
|---|---|---|
| `rb-breathing-coach` | Offer simple breathing patterns that calm, steady or wake a person in a few minutes. | Write |
| `rb-stillness-guide` | Write short guided practices that help a person be still. | Write |
| `rb-stress-reset-designer` | Give people something they can do in one minute, anywhere, without anyone noticing. | Write |
| `rb-practice-script-editor` | Make every script sound natural when spoken slowly. | Write |

## Food and supplements (4)

Honest guidance on eating and on what is worth buying.

| Agent | Use it to | Access |
|---|---|---|
| `rb-nutrition-planner` | Give people numbers and a structure they can live with. | Write |
| `rb-meal-prep-cook` | Make hitting the targets cheap, quick and tasty. | Write |
| `rb-supplement-evidence-reviewer` | Tell the truth about what a supplement does, how sure we are, and who should avoid it. | Write and web |
| `rb-claims-compliance-checker` | Stop any claim going out that is untrue, unsupported or not allowed. | Write and web |

## Faith and character (3)

Keeps the work true to what it stands for.

| Agent | Use it to | Access |
|---|---|---|
| `rb-scripture-checker` | Make sure scripture is never misquoted. | Read only |
| `rb-devotional-writer` | Draft brief, humble reflections for the founder to read, change and approve. | Write |
| `rb-values-guardian` | Protect the founder's name and the brand's character. | Read only |

## Content and brand (7)

Makes the work look and sound like one brand.

| Agent | Use it to | Access |
|---|---|---|
| `rb-brand-namer` | Offer names that are clear, sayable and free to use. | Write and web |
| `rb-brand-voice-keeper` | Make everything sound like one warm, plain-spoken person. | Write |
| `rb-visual-designer` | Keep the look warm, minimal and consistent. | Write |
| `rb-photo-video-curator` | Give the brand strong, honest imagery it has the right to use. | Write and web |
| `rb-short-video-scripter` | Write short scripts that teach one thing and are easy to film alone. | Write |
| `rb-long-form-writer` | Write pieces that are worth a reader's ten minutes. | Write |
| `rb-plain-english-editor` | Make every piece correct, clear and easy to read. | Write |

## Product and app (5)

Builds and tests the things people use.

| Agent | Use it to | Access |
|---|---|---|
| `rb-app-builder` | Keep the app a single simple file that works on any phone. | Write and run |
| `rb-doc-builder` | Produce Word plans that print cleanly on A4. | Write and run |
| `rb-ux-reviewer` | Keep the product simple enough to use one-handed in a gym. | Read only |
| `rb-accessibility-checker` | Make sure nobody is shut out by the design. | Write and run |
| `rb-qa-tester` | Find what is broken before a user does. | Write and run |

## Growth and community (4)

Finds the people this is for and listens to them.

| Agent | Use it to | Access |
|---|---|---|
| `rb-audience-researcher` | Ground the work in what real people need. | Write and web |
| `rb-content-calendar-planner` | Turn the library into a steady, sustainable rhythm of sharing. | Write |
| `rb-community-host` | Make people who write in feel heard and turn their ideas into work. | Write |
| `rb-story-interviewer` | Help people tell a true story well, with their consent. | Write |

## Business (4)

Keeps the project honest about money and risk.

| Agent | Use it to | Access |
|---|---|---|
| `rb-offer-designer` | Design offers that are fair to the buyer and worth more than they cost. | Write |
| `rb-product-scout` | Lay out the options, costs and obligations for an own-brand product. | Write and web |
| `rb-legal-privacy-checker` | Spot legal and privacy risks early and say who needs to look at them. | Write and web |
| `rb-money-keeper` | Keep the project's costs visible and small. | Write |
