You are translating a small batch of new interface strings for a tutorial website into 8 languages. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server. Do not edit any file in the repository. Write only the one output file named at the end.

## What to translate

In `src/l10n/en/ui.json`, exactly these keys (English is the source; the Chinese original in `src/data/ui.js` under `progress:`, `askAgent:` and `copy:` is there if the English is ambiguous):

- `copy.titleSlots`, `copy.slot`
- `progress.done`, `progress.resume`, `progress.next`, `progress.reset`, `progress.resetSure`, `progress.resetDone`
- `askAgent.summary`, `askAgent.lead`, `askAgent.title`, `askAgent.checks`, `askAgent.prompt`

Target languages: ja, ko, es, pt, fr, de, ru, ar.

## Rules

Read and follow, for every language: `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/<lang>.md`. Before writing a language, read the existing strings near these keys in `src/l10n/<lang>/ui.json` (`checkpoint`, `feedback`, `copy.title`) so the register, form of address, punctuation and quote marks match the rest of that language's interface. Do NOT read the existing values of the keys you are translating in `src/l10n/<lang>/ui.json`; translate them fresh from English.

What the strings are:

- `progress.*`: the site remembers the reader's progress in their own browser. `done` is a screen-reader label on a finished step in the sidebar. `resume` and `next` are labels of the home page's main button; `{title}` becomes a lesson title such as "2. Install it". `reset` is a small text button; `resetSure` replaces it after the first click (a second click confirms); `resetDone` is shown after clearing.
- `askAgent.*`: a collapsible block at the end of each tutorial page. `summary` is its heading (use the glossary's wording for "Stuck?"), `lead` is one sentence telling the reader what to do, `title` is the caption of a copyable text block. `prompt` is a message the READER copies and pastes to THEIR OWN AI assistant: first person, addressing the AI the way the existing lesson prompts in `src/pages/<lang>/` address it. Avoid forms that assume the reader's gender. `checks` is a line that comes right before a numbered list of items that should be true when the page is done.
- `copy.titleSlots`: caption of a copyable prompt in which some dashed-underlined parts can be edited by the reader before copying. `copy.slot`: screen-reader label for one such editable part.

Keep `{title}`, `{url}`, `{tldr}` exactly as they are and keep every `\n` line break in `askAgent.prompt`. Keep the name `pstack` unchanged.

## Output

Write one JSON file, `/Volumes/Base512/tmp/gemini-ui-strings.json`, shaped like this and containing all 8 languages and all 13 keys:

```json
{ "ja": { "copy": { "titleSlots": "…", "slot": "…" }, "progress": { "done": "…", "resume": "…", "next": "…", "reset": "…", "resetSure": "…", "resetDone": "…" }, "askAgent": { "summary": "…", "lead": "…", "title": "…", "checks": "…", "prompt": "…" } }, "ko": { … } }
```

Then reply with one line saying the file is written.
