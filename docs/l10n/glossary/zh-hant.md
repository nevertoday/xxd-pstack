| Simplified Chinese | Traditional Chinese (Taiwan) | rule |
| --- | --- | --- |
| Agent Skill | Agent Skill | Keep English; gloss on first use as `Agent Skill（教 AI 執行特定任務的說明書資料夾）`; shorten to `技能` afterward. |
| 技能 | 技能 | Translate (`skill`); keep `/skill-name` commands (such as `/how`, `/poteto-mode`) in English. |
| SKILL.md | `SKILL.md` | Keep English; exact filename, format as inline code when referring to the file. |
| 宿主 | 宿主 | Translate (`harness`; use `宿主工具` when source says `宿主工具`); without `<Term>`, gloss on first use as `宿主（真正執行 AI 的工具，如 Claude Code、Cursor、Codex）`. |
| 剧本 | 劇本 | Translate (`playbook`); keep literal English playbook names (`Investigation`, `Babysit`, `Shipping`) when source keeps them. |
| poteto-mode | poteto-mode | Keep English; skill/command name (`/poteto-mode`, `$poteto-mode`, `/pstack:poteto-mode`). |
| 子代理 | 子代理 | Translate (`subagent`); gloss `(subagent)` on first technical mention if helpful; use `幫手 AI` where source uses `帮手 AI`. |
| worktree | worktree | Keep English; gloss on first use as `worktree（同一個 Git 儲存庫的另一份工作目錄）`. |
| 待办清单 | 待辦清單 | Translate (`todo list`); keep `<Term k="待办清单" text="待辦清單" />` key unchanged; keep `TodoWrite` in English. |
| 验证技能 | 驗證技能 | Translate (`verification skill`); keep `/create-verification-skill` and `/verify-<你的應用名>` in English. |
| 形式化验证 | 形式驗證 | Translate (standard Taiwan CS term for `formal verification`); keep `<Term k="形式化验证" text="形式驗證" />` key unchanged. |
| 决策日志 | 決策日誌 | Translate (`decision log`); keep filenames such as `decisions.tsv` in English. |
| 原则 | 原則 | Translate (`principles` / `工程原則`); always keep individual principle names (`prove it works`, `fix root causes`, etc.) in English. |
| token | token | Keep English; gloss on first use as `token（AI 用量的計費單位，相當於「額度」）`. |
| 推理预算 | 推理預算 | Translate (`reasoning budget`); keep levels (`xhigh`, `high`, `medium`, `low`) in English and distinguish from `/setup-pstack` 的費用選項 `預算`（`large` / `medium` / `small`）. |
| PR | PR | Keep English; gloss on first use as `PR（Pull Request，請求審查並合併變更的申請）`. |
| 斜杠命令 | 斜線指令 | Translate (`slash command`; Taiwan uses `斜線` for `/` and `指令` for command, distinct from `命令列` for `command line`); keep `<Term k="斜杠命令" text="斜線指令" />` key unchanged. |
| 模型角色 | 模型角色 | Translate (`model roles`); keep config filenames (`pstack-models.md`) and role slugs in English. |
| Custom Mode | Custom Mode | Keep English (Cursor UI label); gloss on first use as `Custom Mode（Cursor 的「常駐模式」）`. |
| 提交 | 提交 | Translate (`commit`); use `提交` in Git prose (`提交紀錄`, `小而有序的提交`) and keep `git commit` commands in English; use `送出` for UI form submission. |
| 分支 | 分支 | Translate (`branch`); keep literal branch names such as `main` in English. |
| diff | diff | Keep English for Git/command diffs (`diff 為空`, `看 diff`); use `差異` for general non-code differences. |
| 提示词 | 提示詞 | Translate (`prompt`); optionally gloss `(prompt)` on first technical mention. |
| 检查点 | 檢查點 | Translate (`checkpoint` in prose/skill docs); translate the UI heading `做到这里，检查一下` as `做到這裡，檢查一下`. |
| 真正的原因 | 真正的原因 | Translate (`root cause`, or `真正原因` when concise); always keep the principle name `fix root causes` in English. |
| 验证 | 驗證 | Translate (`verify` / `verification`); keep `檢查` / `試一遍` where beginner prose uses plain wording. |
| 卡住了？ | 卡住了？ | Keep as `卡住了？` for the end-of-page troubleshooting heading and `askAgent.summary`. |
| 复现 | 重現 | Translate (`reproduce` / `repro`); standard Taiwan QA term (`先重現，再修，再驗證`, `重現步驟`). |
| 调用 | 呼叫 | Translate (`call` / `invoke`); standard Taiwan dev term (`自動呼叫`, `由誰呼叫`), never `調用`. |
| 性能 | 效能 | Translate (`performance`); standard Taiwan dev term (`效能問題`, `效能量測`), never `性能`. |
| 教程 | 教學 | Translate (`guide` / `tutorial`, e.g., `新手教學`, `完整教學`, `詳細教學`); keep `指南` where source says `指南`. |
| 代码 | 程式碼 | Translate (`code`, e.g., `寫程式`, `讀程式碼`). |
| 文件 | 檔案 / 文件 | Use `檔案` for a file (`SKILL.md` 檔案, 不要改任何檔案) and `文件` for documentation (`官方文件`, `寫 README、文件`). |
| 文件夹 | 資料夾 | Translate (`folder` / `directory`). |
| 仓库 | 儲存庫 | Translate (`repository`, e.g., `GitHub 儲存庫`). |
| 镜像 | 鏡像 | Translate (`mirror`, e.g., `pstack 鏡像`, `鏡像版`). |
| 官方原版 | 官方原版 | Translate (`official original`, matching `pstack 官方原版`). |
| 插件 | 外掛程式 / 外掛 | Translate (`plugin`, short form `外掛` in casual lists like `小網頁、小外掛、小工具`); use `外掛商店` for `插件商店` (keeping `marketplace` in CLI commands). |
| 默认 | 預設 | Translate (`default`). |
| 设置 | 設定 | Translate (`settings` / `setup` / `config`). |
| 运行 | 執行 | Translate (`run` / `execute`); casual `跑` (`放手讓它跑`, `它跑偏了`) stays `跑`. |
| 卸载 | 解除安裝 | Translate (`uninstall`). |
| 合并 | 合併 | Translate (`merge`). |
| 回滚 | 還原 | Translate (`revert` / `rollback`). |
| 回复 | 回覆 | Translate (`reply` / `response`); distinguish from `回復` (restore). |
| 记录 | 紀錄 / 記錄 | Use `紀錄` for nouns (`學習紀錄`, `提交紀錄`) and `記錄` for verbs (`記錄每天喝水`). |
| 常见误区 | 常見迷思 | Translate (`common misconceptions`). |
| 鼠标 | 滑鼠 | Translate (`mouse`). |
| 跳过 | 略過 | Translate (`skip`). |
| 反馈 | 回報 | Translate (`feedback` / `bug report`, e.g., `問題回報`). |
| 许可 | 授權 | Translate (`license`, e.g., `MIT 授權`). |
| 录屏 | 螢幕錄影 | Translate (`screen recording`). |
| 帮手 AI | 幫手 AI | Translate (`helper AI`, plain-words term for subagents in beginner prose). |
| babysit | babysit | Keep English in `/poteto-mode babysit` prompts and playbook name; gloss on first use as `babysit（盯著 PR 直到可以合併）`. |
| unslop | unslop | Keep English as the skill/command name (`/unslop`); gloss on first use as `unslop（去掉 AI 腔）`. |
| 需要注意 | Attention（需要注意） | Keep `Attention` in English when naming the `/show-me-your-work` reply heading, with `(需要注意)` on first mention. |
| 你应该看到 | 你應該看到 | Translate (`You should see` callout title). |

- **Register and address**: Address the reader as `你` in a friendly, practical Taiwanese tutorial tone (`不會寫程式也能學`). Refer to the author only as `poteto` or `作者` — never `他` or `她`.
- **Taiwan Traditional Chinese orthography**: Use standard Taiwan characters (`裡`, `為`, `著`, `才`, `計畫`) and Taiwan noun/verb distinctions (`紀錄` vs `記錄`, `回覆` vs `回復`). Avoid Mainland phrasing such as `調用`, `復現`, `性能`, `鼠標`, `單詞`, `閃存`, `默認`, `卸載`, `誤區`, `管用`, `干活`.
- **Punctuation and quotes**: Keep Chinese full-width punctuation (`。`, `、`, `：`, `？`, `！`, `（…）`, `…`) and corner quotes `「…」` (`『…』` inside `「…」`). Never convert `「…」` to `“…”`.
- **Spacing**: Put a half-width space between Chinese characters and half-width Latin words or digits (`24 條原則`, `在 Claude Code 裡`), with no extra space next to full-width Chinese punctuation.
- **Unchanged tokens and `<Term>` keys**: Keep skill/command names (`/poteto-mode`, `/how`), principle names (`prove it works`, `fix root causes`), fixed phrases (`new task`, `land the stack`, `/unslop that, no emdashes`, `/loop until done`, `babysit`), product names, paths, flags, and `<Term k="…" />` keys verbatim. Add `text="…"` with the Traditional Chinese term on every `<Term>`.
| 循环 | 迴圈 | Translate (`loop`); never `循環` for a program or agent loop. |
| 视图 | 檢視 | Translate (`view`, e.g. the `--view` module in statechart). |
| 依赖（装的包） | 相依套件 | Use for packages a project installs; keep `依賴` for "depends on" and for `依賴圖` / `依賴鏈`. |
| 数据 | 資料 | Translate (`data`). |
| 命令 | 指令 | Translate (`command`); `命令句` only for an imperative sentence. |
| 评审小组 | 審查小組 | The review panel; `評審` only for the arena judge. |
| 靠谱 / 不灵 | 可靠 / 失效 | Not `靠得住`, not `不靈`. |
| 会话 | 對話 | For chat sessions; `工作階段` only for terminal / tmux sessions. |
| 评委 | 評審 | The arena judge. |
| babysit（标题里） | babysit | Gloss in body text only, never inside a heading. |
