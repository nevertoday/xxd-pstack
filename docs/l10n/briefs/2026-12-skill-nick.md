You are updating ONE language of a tutorial website about pstack. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server, do not run `npm`, do not commit. Edit ONLY `src/l10n/LANG/skills.json` and `src/l10n/LANG/ui.json`; never touch English, Chinese or another language's files.

The prompt that started you names your language code (`LANG`: one of ja, ko, es, pt, fr, de, ru, ar).

## Rules

Read and follow `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/LANG.md`. Ignore the "Output" section of STYLE.md: here you edit the files in place. Match the register, form of address, punctuation and quote marks that `src/l10n/LANG/skills.json` already uses. Keep skill names, commands and code exactly as in English.

## What changed

Skill names are English words, and most of them are a small joke or image: ketchup sounds like "catch up", slop was pig swill, blast radius, an arena, a swarm, an interrogation. 25 skills now have a `nick` line, shown under the skill name with the label "The name", that tells the reader what the name means so it sticks. Run `git diff -- src/l10n/en/skills.json src/l10n/en/ui.json` to see the English.

1. `src/l10n/LANG/skills.json`: add `nick` right after `use` for each skill that has one in `src/l10n/en/skills.json`, and only those.
   - Keep the English word the joke is about (ketchup, catch up, slop, potato, poteto, bro, sicko, prose, comment-sicko, TDD, test-driven development, "show your work") in English, and explain it in LANG. The reader must get the joke without knowing English.
   - Keep it light and friendly, like a friend explaining the name, but every claim stays accurate. Same length as English or shorter: one or two short sentences.
   - Where LANG has its own common image for the same idea (a sharpened blade, an architect's plan, a bee swarm, an interrogation, a blast radius), use it.
2. In the same file, `skills.ketchup.one`: English no longer starts with the "sounds like catch up" pun (it moved to `nick`). Delete that opening clause from the LANG `one` and keep the rest of the sentence as it is, so it starts with what changed and which decisions are waiting.
3. `src/l10n/LANG/ui.json`: add `skills.nick` (label "The name"), right after `skills.use`, short like the neighbouring labels.

## Finish

Run `node scripts/l10n.mjs check LANG`. Fix every error it reports in your two files. Then reply with one line: the files you changed and whether the check is clean.
