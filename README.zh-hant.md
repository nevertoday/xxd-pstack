<div align="center">

# pstack 新手教學

[English](./README.en.md) · [简体中文](./README.md) · **繁體中文** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

### AI 說「修好了」，你一打開，還是壞的。

[pstack](https://github.com/backnotprop/pstack) 讓它改完先自己試一遍，再來跟你說。<br>這份教學用大白話把 pstack 講清楚，不會寫程式也能學會。

<a href="https://pstack.xiaoxiaodong.ai/zh-hant/start/1-why/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/doors/zh-hant-1-dark.svg"><img src="assets/doors/zh-hant-1.svg" height="92" alt="沒寫過程式: 新手入門 3 課 · 20 分鐘"></picture></a> <a href="https://pstack.xiaoxiaodong.ai/zh-hant/guide/0-what/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/doors/zh-hant-2-dark.svg"><img src="assets/doors/zh-hant-2.svg" height="92" alt="會寫程式: 9 步完整教學"></picture></a> <a href="https://pstack.xiaoxiaodong.ai/zh-hant/skills/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/doors/zh-hant-3-dark.svg"><img src="assets/doors/zh-hant-3.svg" height="92" alt="想學寫提示詞: 36 個技能拆解"></picture></a>

<sub>免費 · 開源 · 11 種語言</sub>

![新手入門](https://img.shields.io/badge/%E6%96%B0%E6%89%8B%E5%85%A5%E9%96%80-3_%E8%AA%B2-8A9A8C?style=flat-square)
![完整教學](https://img.shields.io/badge/%E5%AE%8C%E6%95%B4%E6%95%99%E5%AD%B8-9_%E6%AD%A5-8A9A8C?style=flat-square)
![技能](https://img.shields.io/badge/%E6%8A%80%E8%83%BD%E9%80%9F%E6%9F%A5-36_%E5%80%8B-D7B9C8?style=flat-square)
![How-to](https://img.shields.io/badge/How--to-22_%E7%AF%87-C9A97A?style=flat-square)
![Wiki](https://img.shields.io/badge/Wiki-20_%E6%A2%9D-9AA8C4?style=flat-square)
![語言](https://img.shields.io/badge/%E8%AA%9E%E8%A8%80-10_%E7%A8%AE-9AA8C4?style=flat-square)
![工具](https://img.shields.io/badge/Claude_Code_·_Cursor_·_Codex_·_Antigravity-✓-8A9A8C?style=flat-square)

</div>

<p align="center">
  <img src="assets/hero.svg" width="100%" alt="示範：輸入一句 /poteto-mode 提示詞，AI 列出修 bug 的步驟並逐項打勾，最後給出修前修後的證據">
</p>

<p align="center">
  <a href="#-為什麼需要它">為什麼</a> ·
  <a href="#-pstack-好用但自己學很難">難在哪</a> ·
  <a href="#-這份教學怎麼幫你">亮點</a> ·
  <a href="#-它是怎麼運作的">怎麼運作</a> ·
  <a href="#-三分鐘上手">上手</a> ·
  <a href="#️-36-個技能一張圖">技能地圖</a> ·
  <a href="#-在真實專案裡">真實專案</a> ·
  <a href="#-放手讓它跑一夜">跑一夜</a> ·
  <a href="#-本機執行">本機執行</a> ·
  <a href="https://pstack.xiaoxiaodong.ai/zh-hant/">線上閱讀</a>
</p>

## 😵 為什麼需要它

用 AI 寫程式，你多半經歷過這些：

- 它說「已修復，應該沒問題了」。你一跑，還是壞的。
- 你說「還是不行」，它說「抱歉」，又改一處。來回五輪，一個下午沒了。
- 你只想改一個按鈕，它順手動了十幾個檔案。
- 新開一個對話，它把昨天踩過的坑又踩一遍。

<p align="center">
  <img src="assets/before-after.svg" width="100%" alt="對比：不用 pstack 時 AI 直接改程式碼、略過重現和驗證；用 pstack 時五步都做，並給出修前修後的證據">
</p>

不是模型不夠聰明，是它做事沒章法：沒看懂就改，沒試過就說做完。pstack 是 poteto（React 核心團隊出身，在 Cursor 寫下 pstack，現在做 Grok Bot）每天自己寫程式用的一套 Agent Skills。**模型還是那個模型，變的是做事的順序和標準：**

| 什麼時候 | 平常的 AI | 裝了 pstack |
|:---|:---|:---|
| 動手之前 | 直接改 | 先用自己的話複述目標，先用 `/how` 讀懂程式碼 |
| 修 bug | 在表面加個判斷 | 先讓問題再出現一次，找到**第一個出錯的地方**再修 |
| 說「做完了」 | 「應該沒問題了」 | 貼出真實的指令輸出、存下來的值、前後對比 |
| 程式碼量 | 越改越多 | 能刪就刪，用最小的改動解決問題 |
| 同一個錯 | 下次還犯 | 用 `/correct` 改儲存庫本身，讓下一個 AI 犯不了 |
| 並行 | 幾個 AI 搶同一個目錄 | 各用各的 worktree，放心同時開好幾個 |

> [!NOTE]
> pstack 會多派幫手 AI、讓幾個模型互相挑毛病，所以**更慢、更費 token**。小改動不用它，怎麼省見 [控制花費](https://pstack.xiaoxiaodong.ai/zh-hant/howto/cost/)。

## 🧗 pstack 好用，但自己學很難

pstack 是 poteto 寫給自己用的。官方文件預設你已經是資深工程師：

- **一上來就是一堆名字**：36 個技能、22 套劇本、24 條原則，全是英文術語，不知道哪些必須學。
- **不知道第一步做什麼**：裝哪個版本？裝完要不要設定？該打哪個指令？
- **會打指令也不會說**：提示詞沒寫清「怎麼算做完」，它照樣跑偏，只是跑得更認真。
- **看不懂它的回覆**：回覆又長又專業，你不知道哪句要緊、哪句能略過。

很多人裝上試了一次，覺得「好像沒什麼不同」，就放下了。

## ✨ 這份教學怎麼幫你

- **20 分鐘從零到用上**：新手入門 3 課，一條路走到底。每一步都寫了「你應該看到什麼」，不對也有辦法。
- **只學要用的**：平時只記一個指令 `/poteto-mode`，加一句三段式的話：**我想要什麼 · 做好是什麼樣子 · 做完給我看什麼**。其他內容都標明「遇到了再查」。
- **每種情況都有能照抄的提示詞**：修 bug、加功能、重構、接手陌生專案、睡前交代……換掉尖括號裡的內容就能發。
- **教你看懂回覆**：它的複述、待辦清單、檢查結果在哪，怎麼判斷它做得對不對，跑偏時回哪一句。
- **從高手的提示詞裡學寫法**：36 個技能都能讀原文，每個還挑了幾句拆開講：這句讓 AI 做什麼、為什麼這樣寫、你寫提示詞時怎麼借用。
- **說人話**：每頁標題下有一句話，告訴你這頁能幫你做成什麼；生詞懸停就有解釋。
- **全球都能讀**：整個網站都有 11 種語言，從第一課到技能原文，都能用母語讀。
- **跟著 pstack 更新**：內容核對到 pstack 目前版本，每個指令都對照過官方儲存庫。

## 🧭 它是怎麼運作的

<p align="center">
  <img src="assets/how.svg" width="100%" alt="pstack 怎麼運作：你說一句話、/poteto-mode 挑劇本、依步驟呼叫技能、帶證據交回來">
</p>

你只要記一個指令 `/poteto-mode`，說清楚**要什麼**和**怎麼算做完**。它從 22 套「劇本」裡挑一套（修 bug、加功能、重構、查效能……），把步驟抄進待辦清單，一步步呼叫其他技能。

## ⚡ 三分鐘上手

**1. 裝上**（依你的工具選一種）

```bash
# Claude Code（指令會帶 pstack: 前綴，例如 /pstack:poteto-mode）
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins

# Cursor
/add-plugin pstack

# Antigravity（指令會帶 pstack: 前綴，例如 /pstack:poteto-mode）
agy plugin install https://github.com/backnotprop/pstack

# Codex、OpenCode 等（Node.js 22.20+；加 -g 裝到全域）
npx skills add backnotprop/pstack
```

下面的指令依 Cursor 的寫法寫。用外掛程式裝進 Claude Code 的，前面都要加 `pstack:`：`/pstack:setup-pstack`、`/pstack:poteto-mode`，不加它不認。Codex 用 `$poteto-mode`。網站上能選「我用的工具」，指令會自動換成你的寫法。

**2. 選模型**：新開對話跑一次 `/setup-pstack`，問到要不要生成「驗證技能」時選**要**。用 Claude Code 的，對話模型和各角色怎麼搭見 [三套推薦設定](https://pstack.xiaoxiaodong.ai/zh-hant/howto/claude-code/#怎麼配最好)。

**3. 第一個任務**：挑一件真實但不大的事，像跟同事交代工作一樣說：

```text
/poteto-mode 收藏清單重新整理後偶爾會重複。先重現，不要先改程式碼。
修好的標準：連點十次收藏，清單和 chrome.storage 裡都只有一條。
把修之前和修之後 storage 裡的實際內容給我看。
```

> [!TIP]
> 一句好提示詞最多五樣東西：**目標**、**怎麼算做完**、**想看什麼證據**、**你已經知道的**、**不能碰的地方**。最好別寫的兩樣：具體怎麼做，和你猜的原因。詳見 [第 3 步](https://pstack.xiaoxiaodong.ai/zh-hant/guide/3-first-task/)。

## 🗺️ 36 個技能，一張圖

<p align="center">
  <img src="assets/skills.svg" width="100%" alt="pstack 技能地圖：36 個技能分七類，外加 24 條原則">
</p>

平時只打 `/poteto-mode`，其他的它在需要時自己叫上。想點名用某一個、或看到 AI 提到一個名稱想查查，去 [技能速查](https://pstack.xiaoxiaodong.ai/zh-hant/skills/)：每個技能都有一句人話、什麼時候用、能照抄的例句、要和誰一起裝。點進去還能讀它的 SKILL.md 原文和譯文（可以對照著看），以及「從它的寫法裡學」：挑幾句原文，講這句讓 AI 做什麼、為什麼這樣寫、你寫提示詞時怎麼借用。

## 🛠 在真實專案裡

每篇都有能直接複製的提示詞，例子用的是 Chrome 外掛程式、Astro 網站、Cloudflare 會員站這類真實場景。

| 你手上的工作 | 看這篇 | 一句話要點 |
|:---|:---|:---|
| 修一個 bug | [先重現，再修，再證明](https://pstack.xiaoxiaodong.ai/zh-hant/howto/fix-bug/) | 先讓問題再出現一次，再動手修 |
| 加一個功能 | [不弄壞舊的](https://pstack.xiaoxiaodong.ai/zh-hant/howto/add-feature/) | 說清楚哪些舊行為一點都不能變 |
| 重構 | [結構變，行為不變](https://pstack.xiaoxiaodong.ai/zh-hant/howto/refactor/) | 先錄下現在的輸出，改完證明沒變 |
| 嫌它慢 | [拿數字說話](https://pstack.xiaoxiaodong.ai/zh-hant/howto/perf/) | 給一個量測值，不是一個感覺 |
| 接手陌生專案 | [先看懂再動手](https://pstack.xiaoxiaodong.ai/zh-hant/howto/new-codebase/) | 「先別改程式碼」讓它只調查 |
| 提交前心裡沒底 | [讓幾個模型挑毛病](https://pstack.xiaoxiaodong.ai/zh-hant/howto/review-branch/) | 只留下能跑出失敗的問題 |
| 寫文件 | [README、PR 說明](https://pstack.xiaoxiaodong.ai/zh-hant/howto/write-docs/) | 給別人用的程式碼，先寫 README |
| 一個大遷移 | [睡前交給它](https://pstack.xiaoxiaodong.ai/zh-hant/howto/big-migration/) | 完成條件要能判斷過沒過，不寫「做 4 小時」 |

還有 [照抄就能用的提示詞](https://pstack.xiaoxiaodong.ai/zh-hant/howto/recipes/)、[跑偏了一句話拉回來](https://pstack.xiaoxiaodong.ai/zh-hant/howto/steer/)、[不知道該用哪個技能](https://pstack.xiaoxiaodong.ai/zh-hant/howto/which-skill/)。

## 🌙 放手讓它跑一夜

<p align="center">
  <img src="assets/overnight.svg" width="100%" alt="放手讓 AI 跑一晚上：每一輪檢查完成條件、做最小改動、驗證、提交或丟棄、記一行日誌；早上看決策日誌">
</p>

前面所有步驟的回報都在這裡：一個**能自己驗證**的 AI，才是你能放心留下來獨自工作的 AI。睡前給它一份「合約」：目標、能判斷過或不過的完成條件、一個新的 worktree、決策日誌、一個卡住時的逃生口。早上先讀 `/show-me-your-work` 回覆裡的「Attention」（需要注意），審決定，不重讀整夜。詳見 [第 7 步](https://pstack.xiaoxiaodong.ai/zh-hant/guide/7-overnight/)。

## 📚 站裡有什麼

- **[新手入門](https://pstack.xiaoxiaodong.ai/zh-hant/start/1-why/)**：3 課 20 分鐘，不會寫程式也能看懂 · 它能幫你什麼 → 裝上它 → 第一次用
- **[完整教學](https://pstack.xiaoxiaodong.ai/zh-hant/guide/0-what/)**：9 步，給會寫程式的人 · 是什麼 → 安裝 → 選模型 → 第一個任務 → 先看懂 → 設計動手收拾 → 驗證交付 → 跑一夜 → 用熟以後
- **[技能速查](https://pstack.xiaoxiaodong.ai/zh-hant/skills/)**：36 個技能，每個有原文、譯文和寫法拆解
- **[How-to](https://pstack.xiaoxiaodong.ai/zh-hant/howto/)**：22 篇，一篇只講一件事
- **[Wiki](https://pstack.xiaoxiaodong.ai/zh-hant/wiki/)**：20 個概念 · 一句話 → 打個比方 → 在 pstack 裡 → 常見迷思；含 24 條原則和 22 套劇本對照表
- **[常見問題](https://pstack.xiaoxiaodong.ai/zh-hant/faq/)**：要錢嗎？必須用 Cursor 嗎？會不會亂改我的程式碼？
- **語言**：全站 11 種語言：新手入門、完整教學、技能、How-to、Wiki、常見問題

頁面右上角 <kbd>⌘</kbd> <kbd>K</kbd> 全站搜尋，內文裡**螢光筆**和**粗底線**標的是重點，帶虛線的詞懸停就有一句話解釋。

## 💻 本機執行

```bash
npm install
npm run dev        # http://localhost:4420
npm run build      # 輸出到 dist/
npm run release    # 建置並部署到 Cloudflare
```

```text
src/data/nav.js        網站結構：新手入門、完整教學、How-to 清單、術語表（唯一來源）
src/data/skills.js     技能速查的資料
src/data/wiki.js       Wiki 條目
src/data/faq.js        常見問題
src/pages/start/       新手入門三課（MDX）
src/pages/guide/       完整教學（MDX）
src/pages/howto/       How-to（MDX）
public/xxd/            小小東 UI Kit（自帶一份，不走 CDN）
tools/build_assets.py  生成 README 插畫、SVG 動畫和分享大圖（social.svg → social.png / public/og.png）
```

改內容、加頁面、寫作規矩見 [docs/MAINTAINING.md](docs/MAINTAINING.md)。README 裡的圖都由 `python3 tools/build_assets.py` 生成，改了文字或顏色重跑一次。

## 🙌 致謝

- [pstack](https://github.com/cursor/plugins/tree/main/pstack) 由 [poteto](https://x.com/poteto) 開發；本站用的是 [backnotprop/pstack](https://github.com/backnotprop/pstack) 這個通用鏡像。教學內容依據它的 README 和 docs/guide 寫成，指令和行為以官方儲存庫為準。
- 網站骨架來自 [小小東 VPS 教學站](https://vps.xiaoxiaodong.ai)，介面用 [小小東 UI Kit](https://ui.xiaoxiaodong.ai)，插畫配色借自 [ghostty-tint](https://github.com/nevertoday/ghostty-tint)。

本站是非官方的入門教學。發現哪裡沒寫清楚、照做不成功，歡迎 [提 Issue](https://github.com/nevertoday/xxd-pstack/issues)。

## 📄 License

教學文字和網站程式碼採用 [MIT](LICENSE)。`public/xxd/` 裡的小小東 UI Kit 建置產物不在此列，適用它自己的 [LICENSE](public/xxd/LICENSE)（非商用免費，商用需授權）。

Copyright (c) 2026 [小小東 Xiaoxiaodong](https://x.com/xiaoxiaodong01)
