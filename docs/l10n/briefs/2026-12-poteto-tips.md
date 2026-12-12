You are updating ONE language of a tutorial website about pstack after the English source changed. Work in the repository /Volumes/T7-usb/js/xxd-pstack. Do not start any server, do not run `npm`, do not commit. Edit ONLY the files of your language listed below; never touch English, Chinese or another language's files.

The prompt that started you names your language code (`LANG`: one of ja, ko, es, pt, fr, de, ru, ar).

## Rules

Read and follow `docs/l10n/STYLE.md`, `docs/l10n/DECISIONS.md` and `docs/l10n/glossary/LANG.md`. Ignore the "Output" section of STYLE.md: here you edit the files in place. Match the register, form of address, punctuation, quote marks and terminology that the same file in LANG already uses around the place you edit. Translate from English. Keep skill names, principle names, commands, file paths, flags, code, URLs and `{placeholders}` exactly as in English.

What changed (for context): the site gained a how-to page, "Before you build", that walks a reader from an idea to requirements, a design, a data-flow diagram and a plan. Several existing pages gained a short addition quoting the author's X posts (each with a link to the post), and a few pages now link to the new page.

Words that need care:
- "the author" is poteto. Never use he/she for the author; repeat "the author" or rephrase, as the existing translations do.
- English phrases the reader types to the AI stay in English inside the prompt only when the English page keeps them in English: `fix root causes.`, `be empirical.`, `prove empirically`. Translate the rest of the sentence around them, the way this language already does on `howto/steer.mdx` and `howto/fix-bug.mdx`.
- "optimistic UI" is a term the reader should learn: keep it in English and translate its explanation.
- "delusional" (prompts should feel a little delusional): use a word that means slightly unrealistic, over-ambitious, not a medical term.
- mermaid.live is a site name; keep it.

The English changes are in two commits. See them with:

```
git show d2b4004 -- src/l10n/en src/pages/en
git show 6a25745 -- src/pages/en
```

## Data

1. `src/l10n/LANG/nav.json`: add the new how-to title `plan` as the FIRST entry of the how-to titles, before `fix-bug` (same position as English).
2. `src/l10n/LANG/figs.json`: add the new figure `h-plan` with the same keys as English (`steps` with five `t`/`d` pairs, `gate`, `cap`). Place it right before `h-bug`, as English does. Keep `/teach` as is.

## Pages

1. `src/pages/LANG/howto/plan.mdx` is a NEW file. Create it from `src/pages/en/howto/plan.mdx`:
   - Same frontmatter keys in the same order; translate `time`, `for`, `tldr`, `description`; keep `layout`, `slug`, `step`. Copy the `layout` and import paths from `src/pages/LANG/howto/add-feature.mdx`. Quote a frontmatter value with double quotes if it contains `: ` or starts with `[`.
   - Same imports, same headings in the same order and level, same components in the same order with the same ids (`Copy` ids `plan-restate`, `plan-reframe`, `plan-teach`, `plan-chart`, `plan-plan`; `Fig id="h-plan"`; `Term k="PR"`; four `Q`).
   - Translate the prompts inside every `Copy` `code`, keeping the skill command at the start (`/reframe`, `/teach`, `/poteto-mode`; in `plan-chart` the prompt starts with a plain sentence, then names `/create-formal-verification-skill` and `/statechart`) and every other skill name exactly.
   - The table keeps 3 columns and 3 rows; keep the skill names in backticks.
   - Keep exactly one `<mark>`, on the same sentence as English.
   - Internal links `/en/...` become `/LANG/...`; external links stay.
   - Use `src/pages/LANG/howto/add-feature.mdx` and `src/pages/LANG/guide/5-design-build.mdx` as your model for tone and for how this language says "prototype", "design", "plan", "restate", "PR".
2. Apply the diff of each of these English pages to the same place in the LANG page, translated, and change nothing else in them:
   - `guide/3-first-task.mdx`: one sentence added at the end of the first `Q`, linking to `/LANG/howto/plan/`.
   - `guide/5-design-build.mdx`: the `Q` about writing a plan now holds one sentence and a link to `/LANG/howto/plan/`; its old prompt and the `Term` are gone, and so is the `import Term` line.
   - `howto/which-skill.mdx`: one sentence added after the list, at the end of the paragraph that links to the skills reference, linking to `/LANG/howto/plan/`.
   - `howto/perf.mdx`: a new section before "Stuck?", with `Copy id="perf-big"` and three bullets.
   - `howto/fix-bug.mdx`: a new last `Q`.
   - `howto/review-branch.mdx`: a new `Q` before the `/no-comments` one. It contains `<Term k="token" />` and `<Term k="形式化验证" />`: keep both keys exactly (the keys are Chinese on purpose).
   - `howto/steer.mdx`: a new last `Q`. It says `be empirical` is plain English, not a pstack principle name.
   - `howto/field-notes.mdx`: the version `0.15.46` becomes `0.15.51`, and one new bullet at the end of the reading list.

No raw `<`, `{` or `}` in MDX body text.

## Finish

Run `node scripts/l10n.mjs check LANG`. Fix every error it reports in your files. Then reply with one line: the files you changed and whether the check is clean.
