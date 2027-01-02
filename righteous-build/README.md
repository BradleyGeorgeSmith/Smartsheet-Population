# Righteous Build

Strong in body. Still in mind. Steady in faith.

A training, stillness and habit programme delivered as printable A4 plans and a simple web app template.

## Start here

| If you want to | Open |
|---|---|
| Understand the project and its rules | [`FOUNDATION.md`](FOUNDATION.md) |
| Drop in a new idea | [`INBOX.md`](INBOX.md) |
| See what is being worked on | [`BACKLOG.md`](BACKLOG.md) |
| Answer what is waiting on you | [`OPEN-QUESTIONS.md`](OPEN-QUESTIONS.md) |
| See the team of agents | [`AGENTS.md`](AGENTS.md) |
| Print a plan | [`docs/`](docs/): upper body, chest, back, shoulders, arms, legs and glutes, core, full body |
| Look up an exercise: setup, cues, mistakes and swaps | [`content/exercises.md`](content/exercises.md) |
| See where the plans come from | [`content/sources.md`](content/sources.md) |
| Run the app | Open [`app/index.html`](app/index.html) in a browser |

## What is in the folder

```
righteous-build/
  FOUNDATION.md        the brief every session and agent reads first
  INBOX.md             raw ideas
  BACKLOG.md           sorted work, with a "done when" line for each item
  OPEN-QUESTIONS.md    questions only the founder can answer
  AGENTS.md            index of the 50 agent roles (built by a script)
  CREDITS.md           photo sources
  app/                 the web app template: one HTML file plus images
  docs/                the A4 plans in Word and PDF, and their banner images
  tools/               build scripts
  reports/             dated reports from unattended runs
  content/             sources, and the libraries the backlog items write into
```

The agent definitions themselves live in `.claude/agents/rb-*.md` at the top of the repository, where Claude Code looks for them.

## Building

Run each from the top of the repository. Node, the `docx` package and Playwright are needed.

```
node righteous-build/tools/build-agents.js     # the 50 agent files and AGENTS.md
node righteous-build/tools/build-banners.js    # the cover and banner images used in the Word plans
node righteous-build/tools/build-docx.js       # every Word plan, or one: add its slug, such as chest
node righteous-build/tools/build-app-plans.js  # the body-part plans inside the app
node righteous-build/tools/build-exercises.js  # the exercise library, content/exercises.md
```

The plans themselves are data in `tools/plans.js`: one entry per document. To add or change a plan, edit its entry and run the banner, document and app scripts, so the Word plans and the app stay the same.

## The app

One HTML file with no outside scripts. It keeps the training log on the device it is used on, so a log on a phone does not appear on a laptop.
Views: Home, Train, Breathe, Still, Fuel, Stack and Week.

## Not medical advice

This is general information for healthy adults. See a doctor before starting if you have a health condition,
and at once for pain, a hard or growing lump, chest pain, dizziness or anything that worries you.
