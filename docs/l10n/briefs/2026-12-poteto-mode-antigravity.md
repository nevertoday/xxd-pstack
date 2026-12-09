You are updating ONE language of a tutorial website about pstack. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server, do not run `npm`, do not commit. Edit ONLY `src/l10n/LANG/skill-docs/poteto-mode.json`; never touch English, Chinese or another language's files.

The prompt that started you names your language code (`LANG`: one of ja, ko, es, pt, fr, de, ru, ar).

## Rules

Read and follow `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/LANG.md`. Ignore the "Output" section of STYLE.md: here you edit the file in place. Keep tool names, commands, paths, parameter names and code exactly as in English.

## What changed

Upstream pstack added Antigravity to the harness mappings of the poteto-mode skill. Run `git diff 4b5dbda -- src/l10n/en/skill-docs/poteto-mode.json` to see the English changes.

1. `blocks[32]` and `blocks[33]` are empty. Get their previous translation with `git show 4b5dbda:src/l10n/LANG/skill-docs/poteto-mode.json` and reuse it word for word. Add only what English added: Antigravity in the list of harnesses (block 32); in block 33, the `invoke_subagent` clause and the sentence pointing to `docs/harness/antigravity.md` (Subagents item), the Antigravity transcript path sentence (Transcripts item), `~/.gemini/config/skills/` (Antigravity) in the user skill folders (Skill folders item), `ask_question` in Antigravity (Questions item), and "Antigravity uses `schedule`" in the `/loop` sentence (last item). Keep the Markdown list structure, bold labels and inline code exactly.
2. `brief.sections[4]` gained Antigravity in its list of tools. Add it to the existing translation; change nothing else.

## Finish

Run `node scripts/l10n.mjs check LANG`. Fix every error it reports in your file. Then reply with one line: the file you changed and whether the check is clean.
