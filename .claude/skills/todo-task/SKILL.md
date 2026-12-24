---
name: todo-task
description: Expand one short To Do or Todoist entry into a full task brief, then build its Word document, write-back text and Claude Code prompt. Use when the user gives a brief task entry or an idea in a few words, or asks to expand, brief or build out a task.
argument-hint: [the entry text, or a Todoist task id]
---

# Expand one entry into a brief

The entry: `$ARGUMENTS`

If no entry was given, ask for it. If it is a Todoist task id or link, read the task with
the Todoist connector and use its content as the entry and the owner's own part of its
description as the notes. A line that starts with one of the `claude_note_starts` in
`todo-task/config.json` was written by another routine: if more text follows it, that line
and everything under it is the routine's, and if it is the last line the whole description
is. Leave the routine's part out of the notes and build nothing on it.
Keep the entry exactly as written, mistakes included. It is never edited.

## Steps

1. **Start the task folder.** Write the entry's details to a JSON file outside the
   repository (the scratchpad or a temporary folder):

   ```json
   {"text": "<the entry, word for word>", "notes": "<the owner's own notes, or empty>",
    "source": "<Todoist | Microsoft To Do | Manual>", "task_id": "<id, or empty>",
    "captured_on": "<capture date, YYYY-MM-DD>", "labels": ["<labels on the task, if any>"]}
   ```

   Then, from `todo-task/`:

   ```bash
   python -m todotask new --from-json <that file> --out ../briefs
   ```

   Never put the entry or the notes on the command line: the shell changes `$`, backticks
   and quotes. The command prints the paths of the Word file and of `brief.json`, which
   holds the entry and an empty brief.

2. **Write the brief.** Read `todo-task/spec/expand-json-prompt.txt` and follow its rules
   exactly. Read `todo-task/spec/examples/tomato-timelapse.json` for the layout, length and
   tone only. Fill in `task_type`, `brief` and `writeback` in the folder's `brief.json`.
   Work only from the entry and its notes. Do not use anything else you know about the owner
   unless the owner asked you to in this conversation.

3. **Check it.** Run `python -m todotask check <folder>/brief.json` and fix what it lists.
   Then read the brief against the entry using `todo-task/spec/brief-checklist.md` and fix
   every high or medium failure. If the owner asked for a thorough check, have the
   `brief-checker` agent do that reading instead. One round is enough.

4. **Build the files.** Run `python -m todotask render <folder>/brief.json`. This writes the
   Word document, `prompt.md` (the brief), `session-prompt.md` (the text for a Claude Code
   session: the brief and, for a Todoist task, a "Task record" line) and `writeback.txt`.

5. **Hand it over.** Show the title, the description line, anything marked "(to confirm)"
   and what is needed from the owner. Give the path of the Word document and send the file
   if you can. Do not change the task in Todoist and do not start a session unless the owner
   asks; `/todo-task-sweep` does both.

## Rules

- `briefs/` is git-ignored. Never commit a brief, a Word document or an entry.
- If `python -c "import docx"` fails, run `pip install python-docx` first.
- An errand (buy, pay, book, call, reply) or an unreadable entry gets a short brief whose plan
  says no Claude session is needed. That is a correct result, not a failure.
- End with: Completed; Waiting on; Next action; Completion evidence.
