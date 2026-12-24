# 参考库

写教程时参考的外部资料。每条记出处、可信度，和本站哪几页用到了它。

- 原文放在 `raw/`，只留在本地，不提交（`.gitignore` 里排除了）。仓库是公开的，别人的文章不整篇转载。
- 这里只写我们自己的笔记：要点、和本站的对照、还没用上的地方。
- 引用原话一次不超过一句；写进网站的内容用自己的话讲，并附原文链接。

## poteto：The Complete Guide to pstack

作者本人讲自己怎么用 pstack 的两篇长文，发在 X 上。

| 篇 | 原帖 | 本地副本 |
| --- | --- | --- |
| 第一部分：Verification is all you need（2026 年 8 月） | https://x.com/poteto/status/2094457600259842065 | `raw/poteto-complete-guide-pt1.md` |
| 第二部分：The art of supervising someone smarter than you | 地址待补 | `raw/poteto-complete-guide-pt2.md` |

**副本不完整。** 两份都是从 X 页面抓下来的，标题、列表、代码块和提示词都在，大段正文没抓到，有几段在句子中间断掉。配图只剩 twimg 链接。要核对原话，以原帖为准。

### 第一部分的要点

- 验证是和 AI 协作的地基，要当成基础设施来维护。
- 给自己的应用做一个验证 CLI，例子是 `control-atlas.mjs`：`doctor`、`new-session`、`send`、`snapshot`、`screenshot`、`wait-settle`、`feature-flag`。命令按「查看 / 导航 / 操作 / 性能 / 日志 / 健康检查」分组。
- 这个 CLI 的设计要求：接口好组合（Ousterhout 的深模块）；有副作用的命令带 `--dry-run`；用子命令一层层展开功能；报错要写清楚下一步该怎么做；`--help` 写全；输出用 JSON 这类机器能读的格式。
- 验证技能还要管：准备开发数据库、登录和测试账号、调测试或预发环境的 API、用同样的方式装好并跑起开发环境。
- 每个功能一份说明文件，例子是「Preferences」：子功能、用户怎么走到这里、用 CLI 怎么驱动、坑。
- 三句用法：做功能后验证并给录屏截图；派云端 AI 做同样的事；查性能先录 trace、对症修，再用 `/swarm` 确认变快。

本站已用：`howto/verify-app`（「作者自己怎么用」一节）。

### 第二部分的要点

- 开头的判断：AI 做错，通常是两个原因。一是你的意图没说清；二是它缺少把事做对所需的背景。
- 「In your own words」：让它复述，用 `/how`、`/why`、`/teach`、`/recall` 补背景。
- 「Working backwards」：先写新东西的教程，再做设计。文档分四类（教程、操作指南、参考、解释）。示例是一条三段的长提示词：`/recall` + `/how` + `/why` 找回背景，`/poteto-mode` + `/technical-writing` 从教程倒推新设计，最后 `/teach` 并证明新方案更好。
- 「Measure a hundred times, cut once」：两种失败。一是直接接受 AI 的第一个设计；二是没有实测证据就把计划越磨越细。解法是做几个原型，用 `/control-app` 录屏截图给人挑。
- `/architect` 的五步：先摸清现状；多个模型并行画设计草图（调用方怎么写、核心类型、函数签名、理由）；换一个模型按评分标准交叉评审；照草图实现，发现对不上就说出来；设计错了就整个推倒重来。
- 要计划文档时：`/poteto-mode turn this design into a plan`。
- 四个实例：查原因不明的 bug；设计新的服务边界（webhook 限流）；多 PR 迁移到 StyleX，结果要和原来一模一样，bug 也照留；把 Slack 上报的 bug 复现、修好、给录屏。

本站已用：四个实例和大部分提示词在 `guide/4-understand`、`guide/5-design-build`、`howto/recipes`、`howto/write-docs` 里，很多是从官方 `docs/guide` 来的，没有标这篇文章的出处。

### 还没用上的地方

做完一条就从这里删掉。

- **第二部分没有标出处。** 补上原帖地址以后，加进第 5 步和 `howto/write-docs` 的延伸阅读。

已经用上的（2026-11-12）：
- 「AI 做错的两个原因」写进了第 3 步，指向第 4 步。
- 第二部分的三段长提示词写进了第 5 步「大功能：先写教程，再定设计」，用自己的话改写，没有照抄。
- 「没有证据就把计划越磨越细」和 `/architect` 推倒重来，写进了第 5 步。
- 第一部分的验证 CLI 六条要求和功能文件的格式，`howto/verify-app` 早就讲了（「把它当成项目的基础设施」和「你会得到什么」两节）。

## 别人的实测、作者的演讲和对谈（2026-11-21 收集）

给 `howto/field-notes`（用过的人怎么说）找的资料。本站只写现在（0.15.46）还成立的用法，每条附原文链接。很多文章写的是旧版：23 套剧本、51 个技能、`/orchestrate`、`unlimited` 预算、`with checkpoint`、`skip:` 标记，引用前要核对。

**作者本人**（一手，可信度高；作者现在做 Grok Bot，pstack 是在 Cursor 时写的）

| 资料 | 地址 | 要点 |
| --- | --- | --- |
| 演讲 All Code Is Slop (Except Mine)，2026-11（本站解读：`talks/all-code-is-slop`） | https://www.youtube.com/watch?v=O_zcc6Xl12g | 力气先花在代码和架构，再是 lint、类型、测试，再是运行时验证，规则文件最后；纠正写成确定的检查；大部分 token 花在验证；个人每月约 3000 个 PR，花了约半年 |
| 和 Matt Pocock 的直播对谈，2026-10-02（本站解读：`talks/matt-pocock-live`） | https://www.youtube.com/watch?v=MN9dGgmLyso | 机械的部分放进 CLI，AI 只做判断；坏模式先记进文件，过几天一起找共同原因；夜里放手，早上读提交记录，抽查而不是逐个审 |
| Loops You Can Trust，2026-06-24 | https://x.com/poteto/article/2069824386283319343 | 验证是限制步骤；每一环都能叫停；复现要两次并录屏；第一份手做，再写脚本加检查；StyleX 迁移改成每天一个叶子组件 |
| 「先从验证开始」帖子，2026-10-11 | https://x.com/poteto/status/2109436202554372476 | 先让 AI 能像用户一样跑自己的成果；好的证据比 diff 更容易审 |
| How I Use Cursor，2026-05-25 | https://x.com/poteto/article/2058975157503570132 | 先往深里用再往宽里铺；七个带结束条件的提示词例子。里面的 `/orchestrate` 已删 |

**别人的实测和教程**

| 资料 | 可信度 | 要点 |
| --- | --- | --- |
| [productize.life](https://productize.life/blog/pstack-skills/en)（0.15.15） | 高，两个真实任务 | 埋 bug 证明测试会失败；只拿五个工具不用总开关；Claude Code 里多模型步骤变成一个模型 |
| [Flavio Copes：poteto-mode](https://flaviocopes.com/poteto-mode/) | 高 | 提示词写结果和怎么验证，不列技能；arena 从 2 个候选加到 4 个 |
| [azukiazusa](https://azukiazusa.dev/en/blog/pstack-agent-skills/) | 高，真实线上 bug | 修 bug 同时修了产生坏数据的代码；让 `/architect` 写实现前停下看公开接口 |
| [Rob Shocks 对比（文字版）](https://the-agent-daily.org/agentnews-experimental/deep-dives/pstack-is-agent-overkill-use-it-anyway) | 中，一次 A/B | 同一应用 30 分钟对 1 小时，pstack 版更扎实；决策日志抓到三处编造 |
| [justmao 系列](https://justmao.com/en/posts/pstack-install-routing/)（0.15.43） | 中高 | 无人值守提示词六部分；限制交给权限和花费上限，不靠提示词 |
| [redreamality 0.15.43 实测](https://redreamality.com/cn/blog/pstack-0-15-43-hands-on/) | 高（版本事实） | 技能文字缩短约两成；更新后重跑 `/setup-pstack` |
| [kayvane](https://www.kayvane.com/posts/building-a-multi-skill-system)（很早的版本） | 高（设计分析） | 派活都走 poteto-agent |
| [codesook](https://codesook.dev/en/posts/pstack-the-right-way/) | 中 | 先做验证技能再用 poteto-mode；搭配 Matt Pocock 的技能 |
| 五里墩茶社 B 站 [BV1LLWY6yEch](https://www.bilibili.com/video/BV1LLWY6yEch/)、[BV1xfsM6wE39](https://www.bilibili.com/video/BV1xfsM6wE39/)、[BV1WGsi6MEJm](https://www.bilibili.com/video/BV1WGsi6MEJm/)（0.15.36） | 高，唯一的中文一手实测 | 交接四项；验证按方面分三路；找方案的共同遗漏 |
| V2EX 译文 [1247444](https://www.v2ex.com/t/1247444)、[1247460](https://www.v2ex.com/t/1247460)、[1247995](https://www.v2ex.com/t/1247995)、[1248228](https://www.v2ex.com/t/1248228) | 中（译文） | 回复里有人质疑「不看 PR」和 PR 数字 |
| X 上的回复（10 秒教程那条 https://x.com/poteto/status/2110757066709356851 下面） | 一手，零散 | 一周额度 8 小时用光；预算管想多久不管总花费；自动套上 poteto-mode 待办太多 |

没用上、可以再看的：知乎三篇（抓取时 403）、linux.do（403）、zenn 上 karamage 的文章、YC Lightcone 播客。

## meow 整理的「跟着土豆姐学 AI 编程，11 个值得收藏的 Agent 实战技巧」（2026-12-11 收集）

https://x.com/meow2149/status/2131425675798270280 ，本地副本 `raw/meow-11-tips.md`。

**可信度：中文二手转述，原帖都找到了。** 11 条心得都出自作者在 X 上说过的话，有原帖的 10 条转述和原文一致（2026-12-12 用 `api.fxtwitter.com` 逐条核对）。本站引用一律链作者原帖；文章本身作为中文读物列在 `howto/field-notes`。原帖是在 [poteto.fyi 的帖子合集](https://poteto.fyi/en/prompts/)里找到的，这个站是第三方整理，只用来找链接，不作出处。

| # | 一条 | 作者原帖 | 本站哪页 |
| --- | --- | --- | --- |
| 1 | 让它复述需求；先用语音说十分钟 | [2104744961904394699](https://x.com/poteto/status/2104744961904394699)、[2104745542828122358](https://x.com/poteto/status/2104745542828122358) | `howto/plan`、`guide/3-first-task` |
| 2 | 学新词，你只能要你想得到的东西；用 `/reframe` | [2128224903812006072](https://x.com/poteto/status/2128224903812006072)、[2128227297828421937](https://x.com/poteto/status/2128227297828421937) | `howto/plan`、`howto/recipes` |
| 3 | 提示词要有点妄想：快 100 倍、删掉一半代码 | [2126754224843473374](https://x.com/poteto/status/2126754224843473374) | `howto/perf` |
| 4 | 别接受第一版 | 无单独原帖，见官方 `docs/guide/04-design.md` | `guide/5-design-build`、`howto/perf` |
| 5 | 快速修补有害，补丁会被下一个 AI 照抄 | [2121646643124809848](https://x.com/poteto/status/2121646643124809848) | `howto/fix-bug` |
| 6 | 提示词里加 empirical(ly) | [2127183911050690606](https://x.com/poteto/status/2127183911050690606) | `howto/steer` |
| 7 | 对抗式审查多半浪费 token，不如实证加形式化验证 | [2117437607940681849](https://x.com/poteto/status/2117437607940681849) | `howto/review-branch` |
| 8 | 审计并删减写给 AI 的文字（四步提示词） | [2128595523787431957](https://x.com/poteto/status/2128595523787431957) | `guide/8-make-it-yours`（`/no-prose`） |
| 9 | 信任 AI 的倒金字塔 | [2111133080526495985](https://x.com/poteto/status/2111133080526495985) | `guide/8-make-it-yours`（四级梯子图） |
| 10 | 并行很多个时，只看要你拍板的事 | [2109024196760305861](https://x.com/poteto/status/2109024196760305861) | `guide/7-overnight`（`/ketchup`） |
| 11 | 别问该不该做，做出来给我看 | [2121417335055831368](https://x.com/poteto/status/2121417335055831368) | `guide/5-design-build`、`howto/plan` |

另外用到的一条：用 `/create-formal-verification-skill` 给状态机建模、`/statechart` 画出最重要的用户流程（[2119521036660314339](https://x.com/poteto/status/2119521036660314339)），在 `howto/plan` 的「画图」一节。

**和仓库不一致的地方。** 第 7 条作者说「会少用 `/interrogate`，可能删掉」。0.15.51 仍在用它，本站照仓库写，只在 `howto/review-branch` 的折叠项里讲作者的看法。下次同步 pstack 先看它还在不在。

## 作者的公开演讲、播客视频清单（2026-12-23 核对）

给「视频解读」栏目（`src/pages/talks/`）挑题用，只列资料，不写解读。标题、频道、日期、时长、字幕用 `yt-dlp` 读 YouTube 页面得到；日期是这个视频的上传日期，不一定是录制日期。线索来自 [Yeeooc3 的帖子](https://x.com/Yeeooc3/status/2135586195921084770)，只用来找视频。

**授权和条款（2026-12-24 查）。** 下面的 YouTube 视频都没有标 Creative Commons，`license` 字段为空，按保留所有权利对待。我们只用自己的话写笔记、极少量短引用、链回原处。这是我们自己的理解，不是法律意见。

- **AI Engineer**（[条款](https://ai.engineer/tos)第 6 条）：活动内容归主办方等权利人；未经书面同意，参加者不得分发，也不得为商业目的改编。
- **Syntax**（[条款](https://syntax.fm/pages/terms-of-service)「Quoting Syntax」一节）：允许在文章里短引用，要写明 Syntax 并链到那一期；不许转载整期或大段逐字稿、不许让引用代替收听、不许暗示得到认可。其他用途要书面同意。
- **X**（[条款](https://x.com/en/tos)）：内容归发布者；复制、改编、分发平台内容要用它提供的接口和方式；禁止抓取。没有写到自己写的笔记。解读页只链到作者原帖，不嵌视频、不搬内容。
- **Matt Pocock**：视频在 YouTube，没有找到频道自己的条款；[AI Hero 的条款](https://www.aihero.dev/privacy)管的是那个网站。[YouTube 条款](https://www.youtube.com/static?template=terms)不许未经许可复制、分发内容，没有写到自己写的笔记。
- **Maven**（[条款](https://maven.com/terms)）：未经讲师书面同意，不得把课程内容「或任何指向它的链接」分享给第三方；除明确允许的以外，不得作其他使用。**所以这一场不做解读。** 想做，要先拿到讲师的书面同意。

「人工字幕」指上传者提供的字幕；写「没有」的，只有 YouTube 自动字幕。

| 视频 | 频道、日期、时长 | 人工字幕 / 官方逐字稿 | 值得做吗 |
| --- | --- | --- | --- |
| [All Code Is Slop (Except Mine)](https://www.youtube.com/watch?v=O_zcc6Xl12g) | AI Engineer，2026-11-14，17:31 | 没有人工字幕；主办方有[逐字稿和幻灯片说明](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine) | **已做样稿** `talks/all-code-is-slop` |
| [here's how i shipped 2,500 PRs last month to production](https://x.com/poteto/status/2102050467505430555) | 作者本人的 X，2026-09-21，38:02。YouTube 上有别人转传的，时长一样 | 官方逐字稿查不到；解读依据转传版的英文自动字幕 | **已做** `talks/shipping-2500-prs`。链接只给 X 原帖 |
| [LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX](https://www.youtube.com/watch?v=MN9dGgmLyso) | Matt Pocock，2026-10-03，65:36 | 没有；官方逐字稿查不到 | **已做** `talks/matt-pocock-live`，依据英文自动字幕 |
| [Poteto's secret to quality AI Code](https://www.youtube.com/watch?v=oUxt3qG3QvE)（线索里没有，搜到的） | Syntax，2026-12-16，28:46 | 有英文人工字幕；节目有[官方逐字稿](https://syntax.fm/show/1064/stop-writing-markdown-for-your-ai/transcript) | **已做** `talks/syntax-interview`，依据人工字幕，只写演讲里没有的 |
| [Software factories, the future of engineering, and mindset](https://www.youtube.com/watch?v=7_kbBlaCQ9k)（线索里没有，搜到的） | Matt Palmer，2026-12-11，92:41 | 没有；官方逐字稿查不到 | **可以做**。章节里有金字塔第二版，但很长 |
| [Why AI Agents Are Turning Into Bots](https://www.youtube.com/watch?v=wyM8cSv85hk) | Latent Space，2026-12-04，62:38 | 没有人工字幕；节目页有[官方逐字稿](https://latent.space/p/deep_dive_on_grok_bot_1_0_lauren_tan_matt_palmer_spacexsi/) | **可以做**。主要讲 Grok Bot，只挑评测技能那几段 |
| [The Rise Of AI Coworkers](https://www.youtube.com/watch?v=y1-9yeYLJUo) | Y Combinator（Lightcone），2026-11-14，60:06 | 没有；官方逐字稿查不到 | 先不做。讲和 bot 共事，离 pstack 远 |
| [Grok Bot Q&A with Lauren Tan](https://www.youtube.com/watch?v=doLKqG8TefU) | Matt Palmer，2026-11-20，86:32。线索写 11-13，可能是 X 直播的日期，没查到 | 有英文人工字幕 | 先不做。Grok Bot 产品问答 |
| [We Built Grok Bot. Here Are Our 14 Best Bots](https://www.youtube.com/watch?v=xZ5TEaleUdg) | Peter Yang，2026-09-27，45:04 | 没有；[节目页](https://creatoreconomy.so/p/grok-bot-team-14-best-bots-peng-zheng-lauren-tan)的完整版要付费，有没有逐字稿查不到 | 先不做。讲 bot 用法 |
| [Are Agents About to Replace Software Engineering?](https://www.youtube.com/watch?v=A63sedG-p5Q)（和 Roshan Sadanani） | MTS，2026-08-13，28:41 | 没有；官方逐字稿查不到 | 先不做。讲 Grok Bot 和模型 |
| How Cursor Turned AI Agents Into Better Engineers（线索里的「Lauren Tan, xAI Grokbot」） | Maven 免费课，2026-08-12，页面写 60 分钟。YouTube 上的两份是别人转传，不给链接 | 逐字稿查不到 | **不做**。条款不许，见上面 Maven 一条 |
| How a SpaceX AI Engineer Builds a Team of AI Agents（线索里的「Lauren Tan's Agent Team」） | Perfology，2026-09-26，55:04 | 没有 | **不做**。二次剪辑，不给链接：自动字幕约九成和上面那节 Maven 课重合，标题也和内容不符 |

标「已做」的四场，字幕全文读过。其余的「值得做吗」是按标题、章节和简介判断的。
