You are updating ONE language of a tutorial website about pstack. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server, do not run `npm`, do not commit. Edit ONLY `src/l10n/LANG/skills.json` and `src/l10n/LANG/ui.json`; never touch English, Chinese or another language's files.

The prompt that started you names your language code (`LANG`: one of ja, ko, es, pt, fr, de, ru, ar).

## Rules

Read and follow `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/LANG.md`. Ignore the "Output" section of STYLE.md: here you edit the files in place. Match the register, form of address, punctuation, quote marks and terminology that `src/l10n/LANG/skills.json` already uses in `one` and `use`. Translate from English. Keep skill names, commands, file names, flags and code exactly as in English.

## What changed

Every skill card and skill page now says what the reader gets back when they run the skill (`get`), and, for some skills, one caveat (`note`). Run `git diff -- src/l10n/en/skills.json src/l10n/en/ui.json` to see the new English.

1. `src/l10n/LANG/skills.json`: for each skill in `skills`, add `get` right after `use`, and `note` right after `get` only where English has one. Translate from `src/l10n/en/skills.json`. Keep each one as short and plain as the English: one or two short sentences a beginner understands, like the `one` and `use` lines around it.
2. `src/l10n/LANG/ui.json`: add `skills.get` (label "What you get", shown before the `get` text on cards and skill pages, next to the existing `skills.use` label) and `skillDoc.note` (label "Watch out", shown before the `note` text, next to the existing `skillDoc.needs` label). Put each right after its neighbour key, and word it like the neighbouring labels in LANG.

## Finish

Run `node scripts/l10n.mjs check LANG`. Fix every error it reports in your two files. Then reply with one line: the files you changed and whether the check is clean.
