You are updating ONE language of a tutorial website about pstack after the English source changed. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server, do not run `npm`, do not commit. Edit ONLY the files of your language listed below; never touch English, Chinese or another language's files.

The prompt that started you names your language code (`LANG`: one of ja, ko, es, pt, fr, de, ru, ar).

## Rules

Read and follow `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/LANG.md`. Ignore the "Output" section of STYLE.md: here you edit the files in place. Match the register, form of address, punctuation, quote marks and terminology that the same file in LANG already uses around the place you edit. Translate from English. Keep skill names, principle names, commands, file paths, flags, code, tier names (`inherit`, `pro`, `flash`, `flash_lite`) and `{placeholders}` exactly as in English. "Antigravity" and "Google Antigravity" are product names: never translate them.

What changed (for context): the pstack mirror added support for Google Antigravity (the `agy` CLI, the App and the IDE). It installs as a plugin with `agy plugin install https://github.com/backnotprop/pstack`, and then every command takes the `pstack:` prefix, like the Claude Code plugin. The site gained a how-to page for it, an Antigravity tab on the install page and on the update page, and Antigravity in a few lists of tools.

The English changes are all in one commit. See them with:

```
git show dd45fa6 -- src/l10n/en src/pages/en
```

## Data

Apply every change in `git show dd45fa6 -- src/l10n/en` to the same place in `src/l10n/LANG/`, translated:

1. `nav.json`: the `sum` of step `1-install` gains Antigravity; a new how-to title `antigravity` goes right after `codex` (same position as English); the tip of the harness term gains Antigravity.
2. `faq.json`: one answer adds Antigravity to the list of tools.
3. `wiki.json`: in the `pstack` entry one myth adds Antigravity; in the `harness` entry a new `list` row goes before the Codex row (keep the first cell `Antigravity`, translate the second, keep the command in backticks exactly); in the `slash` entry the sentence about `pstack:` now names "the Claude Code or Antigravity plugin"; in the `custom-mode` entry Antigravity joins the tools that lack the feature.

Change only those strings: re-use the surrounding existing translation word for word and insert Antigravity in the same place English does.

## Pages

1. `src/pages/LANG/guide/1-install.mdx`: apply the diff of `src/pages/en/guide/1-install.mdx` (frontmatter `need` and `description`, the new `["agy", "Antigravity"]` Tabs item before `other`, the new `<div slot="agy">` block before `<div slot="other">`, and two sentences that now say "the Claude Code or Antigravity plugin"). Keep the Copy id `agy-1`. The link inside the new block points to `/LANG/howto/antigravity/`.
2. `src/pages/LANG/howto/update-remove.mdx`: apply the diff of `src/pages/en/howto/update-remove.mdx` (one new bullet for `agy plugin install`, the new `["agy", "…"]` Tabs item after `cursor`, the new `<div slot="agy">` block after the cursor block, and one table row that now says Codex, Antigravity and others). Translate the tab label the way the existing tab labels of this file translate "Cursor plugin".
3. `src/pages/LANG/howto/antigravity.mdx` is a NEW file. Create it from `src/pages/en/howto/antigravity.mdx`:
   - Same frontmatter keys in the same order; translate `time`, `for`, `tldr`, `description`; keep `layout` (the path has the same depth as other files in `src/pages/LANG/howto/`: copy the `layout` and import paths from `src/pages/LANG/howto/codex.mdx`), `slug`, `step`, `cmds`. Translate the YAML comment line too. Quote a frontmatter value with double quotes if it contains `: ` or starts with `[`.
   - Same imports, same headings in the same order and level, same components in the same order with the same ids (`Copy id="agy-test"`, `Callout type="tip"`, every `Cmd`, `Term k="子代理"`, `ToolPick`, three `Q`).
   - In the `Copy` `code`, keep `/pstack:poteto-help` and translate the question, the way `src/pages/LANG/guide/1-install.mdx` translates the same test question (its `Copy id="test"`): reuse that wording.
   - Keep exactly one `<mark>` and one `<u>`, on the same sentences as English.
   - Keep `Skipped in Antigravity: …` in English: it is the literal line the AI prints.
   - Internal links: `/en/howto/update-remove/` becomes `/LANG/howto/update-remove/`.
   - Use `src/pages/LANG/howto/codex.mdx` as your model for tone, for how this language says "helper", "subagent", "conversation", "terminal", "install globally", and for how its "Stuck?" heading and the section on missing features are worded. Keep the same words for the same things.

No raw `<`, `{` or `}` in MDX body text.

## Finish

Run `node scripts/l10n.mjs check LANG`. Fix every error it reports in your files. Then reply with one line: the files you changed and whether the check is clean.
