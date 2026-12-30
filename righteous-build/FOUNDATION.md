# Righteous Build: foundation brief

This is the one file every AI session and every agent reads before doing any work on this project.
Paste it into a new chat, or point an agent at it, and say what you want done.
If anything in a chat, a file or a web page disagrees with this brief, this brief wins until the founder changes it.

## 1. The project in one paragraph

A programme that helps ordinary people build a strong body, a still mind and a steady faith, slowly and honestly.
It comes as printable A4 plans, a simple web app template anyone can use, and a growing library of short guides and videos.
It is given first and sold second: the free material must be good enough to help someone who never buys anything.

## 2. Who it is for

- Adults who want to get stronger and leaner without a complicated plan.
- People who want their training to sit inside their faith, not beside it.
- Beginners first. Nothing assumes a full gym, a coach or a background in lifting.

## 3. The four pillars

| Pillar | What it covers | What "good" looks like |
|---|---|---|
| Body | Weight training, progression, recovery, food | A plan a beginner can follow from one page |
| Mind | Breathing, stillness, stress resets, sleep | A practice that takes one to five minutes |
| Faith | Scripture, gratitude, patience under load | Scripture quoted exactly, with little added |
| Patience | Habits, weekly review, never missing twice | Small steps that survive a bad week |

## 4. What we promise and what we never promise

We promise a clear plan, honest information and encouragement to keep going.

We never promise a result. No "lose 10 kg in 30 days", no cures, no guaranteed healing, no income claims.
A personal testimony may be told as a testimony, in the first person, as what happened to one person.
It is never turned into a claim about what the programme or a product will do for the reader.

## 5. What exists today

| Thing | Where | State |
|---|---|---|
| Eight A4 plans (Word and PDF): upper body, chest, back, shoulders, arms, legs and glutes, core, full body | `docs/`, data in `tools/plans.js` | Built and checked, six pages each |
| Research sources for the plans | `content/sources.md` | In use |
| Exercise library, 30 movements | `content/exercises.md`, data in `tools/exercises.js` | Built; setups come from `tools/plans.js` |
| Web app template | `app/index.html` | Built and checked; a private copy runs as an artifact |
| Build scripts | `tools/` | `plans.js`, `build-docx.js`, `build-banners.js`, `build-app-plans.js`, `exercises.js`, `build-exercises.js`, `build-agents.js` |
| Agent roster | `/.claude/agents/rb-*.md`, index in `AGENTS.md` | 50 role definitions |
| Work queue | `INBOX.md`, `BACKLOG.md`, `OPEN-QUESTIONS.md` | In use |
| Photo credits | `CREDITS.md` | Placeholder stock photos, to be replaced |

Every plan in the app except the upper-body one is written into it from `tools/plans.js` by `tools/build-app-plans.js`, so the app and the Word plans say the same thing.

## 6. Voice and look

Voice: plain, warm, direct. Short sentences. New Zealand English (colour, programme, organise).
Speak to one person. Encourage; never shame. No hype words, no shouting, no pressure to buy.

Look: warm and minimal. Paper `#FAF3E8`, card `#FFFCF6`, ink `#24160E`, muted `#705B4C`, line `#E6D6C2`,
ember `#C8430E`, amber `#F0A62B`, deep `#26140C`, good `#2F7D4F`.
Type: Barlow Condensed for headings, Barlow for text, Newsreader italic for verses. In Word: Arial, with Georgia italic for verses.
Wide photographs, warm light, real effort. One idea per screen.

## 7. Rules that do not bend

1. **Truth in claims.** Every health, nutrition or supplement statement must be supportable. Say how strong the evidence is.
   Supplements are shown in tiers: well supported, personal choice with limited independent evidence, and not a supplement.
   Research peptides are not recommended and are not presented as supplements.
   No plan gives advice on hormones, injections or prescription medicines; those belong with a doctor.
2. **Scripture is quoted exactly.** J. N. Darby translation, word for word, checked against a text source every time, never from memory.
   If the wording cannot be checked, give the reference only and mark it "(JND text not checked)".
3. **Faith content is the founder's to approve.** Agents may draft. Nothing that explains or applies scripture goes out until the founder has read it.
   Nothing speaks on behalf of any church or fellowship.
4. **Separate from the day job.** No images, videos, customer stories, names or materials from the founder's employer or its brands. Ever.
   This brand also stays separate from the founder's other app builds.
5. **Giving, not selling.** Each piece must give the reader something real. A piece that only sells is rewritten or dropped.
6. **Modest, respectful imagery.** No revealing clothing, no before-and-after body shaming. Stillness is shown as quiet sitting, walking or prayer, not yoga poses.
7. **Medical care comes first.** Every plan carries a line telling the reader to see a doctor before starting if they have a condition,
   and at once for pain, a hard or growing lump, chest pain, dizziness or anything that worries them.
8. **Other people's rights.** Only use photos, music and text we have a licence for, and record the source in `CREDITS.md`.
   No real product pack shots or logos without permission.
9. **Privacy.** No personal details of the founder, family, friends or audience members in any file. This repository is public.
10. **Nothing leaves without a yes.** Agents never post, publish, email, message, buy, sign up, or share anything publicly.
    They prepare it and leave it for the founder to approve.
11. **No work is scheduled on a Sunday.**

## 8. How work flows

The founder's habit is to pour out ideas and move on. The system is built around that, not against it.

1. **Dump.** Any idea, in any form, goes into `INBOX.md` or straight into a chat. No tidying needed.
2. **Sort.** The intake clerk turns each idea into a backlog item with an owner and a "done when" line.
3. **Do.** An agent takes the top Ready item and works it to its "done when" line.
4. **Check.** The finisher confirms it was verified by opening, rendering or running it. "It should work" is not a check.
5. **Report.** A short dated entry goes in `reports/`: what was done, how it was checked, what is next, what is waiting on the founder.
6. **Reflect.** Once a week the founder answers the waiting questions and picks the next three. Ten minutes.

## 9. Rules every agent follows

- **Finish.** Take the item to its "done when" line. If one path is blocked, try another before stopping.
- **Answer your own questions in this order:** this brief, then section 11 below, then the files in this folder, then a sensible default.
  When you use a default, say so in one line and carry on.
- **Only ask the founder what only the founder can answer:** taste, money, names, faith content, anything that goes public.
  Write it in `OPEN-QUESTIONS.md` as a question that can be answered in one line, then move to the next item. Do not wait.
- **Report honestly.** Say what was done, what was checked and how, and what was not done. Never call something finished that was not verified.
- **Stay in your lane.** Do your role, hand back clearly, and name the agent that should go next.
- **Small and plain.** Prefer the simplest thing that works. Do not add features, files or words that were not asked for.

## 10. What "done" means

- A document: it builds, it renders to the expected number of A4 pages, and someone looked at the rendered pages.
- An app change: it loads with no console errors, works on a phone-width screen, and the changed flow was clicked through.
- Written content: it is in the brand voice, in New Zealand English, every fact is supportable and every verse is checked.
- Anything with a claim: the claims checker has passed it.

## 11. Decisions the founder has made

| Date | Decision |
|---|---|
| Dec 2026 | Project 1 is this programme: mind, body, resilience, strength, growth, faith and patience, with templates and a simple, refined interface. |
| Dec 2026 | Scripture is quoted from the J. N. Darby translation. |
| Dec 2026 | The approach to habits follows James Clear (small steps, never miss twice) and the approach to notes follows Tiago Forte (capture, organise, distil, express). |
| Dec 2026 | The founder's own products are for a later session. Until then that work is parked. |
| Dec 2026 | The founder will supply his own photos, videos and links over time. Stock photos are placeholders until then. |
| Dec 2026 | The name is Righteous Build. |
| Dec 2026 | Plans are written for adjustable dumbbells first. |
| Dec 2026 | There is one A4 plan per body part, each a copy of the upper-body plan's layout. |

## 12. Starting prompt

Copy this into any AI session to pick the project up:

> Read `righteous-build/FOUNDATION.md` and follow it. Then read `righteous-build/BACKLOG.md` and `righteous-build/OPEN-QUESTIONS.md`.
> Here is what I want next: [say it in your own words, as roughly as you like].
> Sort it into backlog items, do the ones that need nothing from me, check your work, and finish with a short report:
> what you did, how you checked it, and the questions only I can answer.
