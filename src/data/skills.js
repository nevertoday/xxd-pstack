// 技能速查：pstack 的 36 个技能（另有 24 条原则，见 Wiki「24 条原则」）。技能速查页和搜索都读这里。
// name: 斜杠命令名 · zh: 一句话说人话 · use: 什么时候用 · get: 你会得到（跑完交回什么）· note: 要点（可选，只写真要提醒的：费 token、要先装、会直接改动）· ex: 例句 · needs: 要一起装的技能
// 除了 setup-pstack，所有技能都设了 disable-model-invocation：AI 不会自己决定启用，要么你点名，要么 /poteto-mode 按步骤去读。
// auto: true 表示 /poteto-mode 的步骤会用到它；manual: true 表示 README 写明「只在你亲手打时运行」。
// 依据：pstack 仓库 README 的技能表和「Install these together」表（2026-11 核对）。

export const SKILLS = [
  { id: "entry", title: "入口：先认识这三个", items: [
    { name: "poteto-mode", zh: "总入口。你说要什么、怎么算做完，它自己安排步骤。", use: "任何要认真做的事。一行就能改完的明显小事不用。", get: "做完的活，加一段简短汇报：开头复述你的目标，每条结论附证据或标明是实测、推断还是猜测，并点出用了哪些原则。", note: "能撤回的事它直接做不问你，只在部署、删数据、强推共享分支这类事前停下。", ex: "/poteto-mode 导出有时会写出重复的行。先让问题重现，再修，再证明修好了。", needs: ["所有 principle-* 原则", "大部分其他技能"], manual: true },
    { name: "poteto-help", zh: "问它「这事该用哪个技能」，它回答，并给一段能直接发的提示词。", use: "刚上手，或者拿不准该用哪个技能。", get: "一个直接的回答，最多一段能照抄发送的示例提示词，再附上答案出处文件的链接。", ex: "/poteto-help 我想审一下这个分支，该用哪个技能？", needs: ["你想问的那些技能"], manual: true },
    { name: "setup-pstack", zh: "帮你选模型：查你能用哪些模型、问预算，写成所有技能共用的配置。", use: "装完先跑它。想换模型、想省钱时再跑一次。", get: "一个模型配置文件，每个角色一行写明用哪个模型，所有技能共用。最后还会问要不要生成验证技能。", note: "每次运行都整个重写这个文件，改动只在新开的对话里生效。", ex: "/setup-pstack" },
  ]},
  { id: "listen", title: "先听懂你", items: [
    { name: "in-your-own-words", zh: "让 AI 用自己的话说一遍你要什么，理解错了马上能看出来。", use: "需求很乱，或是一长串讨论，怕 AI 理解偏。", get: "AI 用自己的话复述的你的目标和你想解决的问题，理解偏了你一眼就能看出。", ex: "/in-your-own-words", manual: true },
    { name: "sharpen", zh: "把提示词改准：补上行家会想到的步骤和检查办法。它不干活。", use: "一件重要的活，发出去之前想把要求说准。", get: "一版改写后的提示词：写进行家会做的事、该从哪些原始材料入手、用什么方法，以及怎么从外部证明结果对。", ex: "/sharpen 给 v2 配置格式写一份迁移指南。", manual: true },
    { name: "reframe", zh: "教你行家怎么称呼你在做的东西，再用这些词把你的描述重写一遍。", use: "说不清自己要做的是什么，没法跟 AI 讲明白。", get: "8 到 12 个行家术语，按影响排序，各附一句解释和一个带链接的真实例子，最后用这些词重写你的描述。", ex: "/reframe 设置页有的字段改完马上保存，有的要点提交才保存，大家老是丢改动。", manual: true },
  ]},
  { id: "understand", title: "看懂代码", items: [
    { name: "how", zh: "讲清楚一段代码现在怎么跑：流程、关键类型、容易踩的坑。", use: "改之前想先弄懂它，或者怀疑它哪里慢。", get: "一篇架构讲解，写给不熟这块的资深工程师，读完能在脑子里搭起整体结构，直接上手干活。", ex: "/how 我们是怎么给通知去重的？查订阅者的时候有没有 N+1 查询？", auto: true },
    { name: "why", zh: "查清「当初为什么这么做」：翻提交记录和 PR 讨论，每条结论都带出处。", use: "看到奇怪的代码或配置，想知道来历、理由还成不成立。", get: "一份有出处的答案：引用提交和 PR 讨论里作者的原话，自己的推断标成推断，查不到的直说查不到。", ex: "/why 重试上限为什么是 5？这个理由现在还成立吗？", auto: true },
    { name: "teach", zh: "把 /how 和 /why 合成一篇讲解，一张图一张图带你真正看懂。", use: "光看摘要不够，想真正弄懂一个改动或模块。", get: "一段聊天式的讲解：先用一两句给出最短的完整答案，再按你追问一层层加深，复杂的地方一张图一张图画给你看。", ex: "/teach 讲讲这个 PR 怎么改了重试。说服我它修的是真正的原因，不只是表面。", needs: ["how", "why"] },
    { name: "recall", needs: ["why", "unslop"], zh: "翻你最近的聊天和共享记录，帮你想起做到哪了、下一步做什么。", use: "隔几天回到老话题，或开新对话前想先找回进度。", get: "一份简报：最多 5 条现状要点，每条线索带状态标签，最多 5 个反复出现的问题，和一个最该做的下一步。", ex: "/recall 帮我回忆上周导出功能那块做到哪了" },
  ]},
  { id: "design", title: "设计和把关", items: [
    { name: "architect", zh: "写跨模块的代码前，先画两种方案：怎么调用、类型怎么定，挑更简单的那个。", use: "改动跨出一个函数，牵涉好几个模块。", get: "两种不同的设计草图（类型、函数签名、模块怎么分），加上它选的那个：状态归属清楚、调用方要知道的最少。", ex: "/architect 先设计导入流程，别急着写代码。我最在意别的代码怎么调用它。", needs: ["arena"], auto: true },
    { name: "arena", zh: "让几个 AI 各做一份，换一家模型打分，挑最好的，再吸收别家的好点子。", use: "命名、格式、算法这类以后很难改的决定，想多看几个方案。", get: "一份合成好的成品，附一段说明：选了谁当底稿、为什么，从别家吸收了哪些点子，弃掉了什么，验证结果如何。", note: "默认三个模型各做一整份，再加一个评委打分，token 花得多。", ex: "/arena 这个缓存键格式以后很难改，来 5 个方案。", auto: true },
    { name: "swarm", zh: "把活切成互不相干的几块，各派一个 AI 去做，最后汇总成一份报告。", use: "要挨个检查很多东西：每个包、每个功能都过一遍。", get: "一份汇总报告：一张结果表，每块标通过、有问题或卡住，问题各一行，再写明哪块没跑完。", ex: "/swarm 把 packages/ 下每个包都跑一遍它的 check.sh，一个包派一个，最后给我一份报告。", auto: true },
    { name: "interrogate", zh: "让几个不同的模型给改动挑错，只留下能跑出失败的问题。它只看不改。", use: "代码写完了心里没底，合并前想被挑一遍刺。", get: "一份报告：每个站得住的问题都附复现命令、命令的输出和它坏在哪；一个都没找到就直说没有。", note: "默认三个模型同时挑刺，每条问题都要真跑代码，token 花得多。", ex: "/interrogate 审一下整个分支，挑剔一点。不是真 bug 或功能倒退，就别报。", auto: true },
    { name: "blast-radius", zh: "一个小改动还会弄坏哪里？它找出来，并跑代码证明为什么安全。", use: "改动很小，但你不完全放心。", get: "一份报告：改动安全靠的那一个事实（跑代码证明过，或标明未证明），每条风险的代码位置，和合并前该跑的测试脚本。", ex: "/blast-radius 这个改动还会影响哪里？", needs: ["arena", "how", "why", "unslop"] },
    { name: "figure-it-out", zh: "现成的 22 种做法都不合适时，它现场设计一套，每步都能回头查。", use: "很大的活、没有现成做法的活，或你要离开、回来再审的活。", get: "它为这件事设计的一套步骤，严谨程度和理由，决策日志的位置，哪些已对照完成标准验证过，哪些还没做完。", note: "大活可能连跑好几个小时，开跑前会先给你看一次框架。", ex: "/figure-it-out 把所有调用方从同步 store 迁到新的异步 store，行为完全不变。", auto: true },
  ]},
  { id: "build", title: "动手和清理", items: [
    { name: "tdd", zh: "先写一个会失败的测试，再修，再跑一遍确认它通过。", use: "修 bug，而且在本地跑测试很方便。", get: "一个修之前失败、修之后通过的测试，附两次运行结果；不适合写测试时，说明原因和改用的检查。", ex: "/tdd implement" },
    { name: "typescript-best-practices", zh: "把类型原则变成 TypeScript 的写法，比如每种情况都处理到。", use: "改的是 .ts / .tsx 文件。它不会自己加载，要你点名。", get: "按规则写的 TypeScript：用 kind 字段区分各种情况，不用 as 强转，新增情况漏处理时编译就报错。", ex: "/typescript-best-practices" },
    { name: "unslop", zh: "去掉文字里的「AI 味」：套话、空话、排比、破折号。", use: "写 README、PR 说明、提交信息，或嫌 AI 的回复太啰嗦。", get: "改好的文字：意思和语气不变，去掉套话、AI 常用词、破折号和空泛的结尾。", ex: "/unslop 改一下 README 的新内容，不要破折号", auto: true },
    { name: "no-comments", zh: "审核前清理注释：只留许可证、公开 API 文档和外部规则的说明。", use: "代码拿去审核之前。", get: "清掉注释后的改动，加一份清单：删了几条、恢复了哪些、修了哪些绕路代码、还有什么没处理。", note: "不只删注释，注释背后的绕路代码它也会直接改掉。", ex: "/no-comments the diff", auto: true },
    { name: "technical-writing", zh: "按一套标准写文档，一句一句改到累了的工程师读一遍就懂。", use: "写文档、RFC、README、PR 说明或提交信息。", get: "改好的文档、PR 说明或提交信息：一篇只用一种写法，一句一个意思，写出真实的文件名和命令。", ex: "/technical-writing 审一下 README 的改动", needs: ["unslop"], auto: true },
  ]},
  { id: "verify", title: "验证", items: [
    { name: "create-verification-skill", zh: "给项目做一个「验证技能」，教 AI 像用户一样把功能真用一遍。", use: "还没有办法自动证明功能真能用。新手最该做的一件事。", get: "项目里一个 verify-<应用名> 技能：写明怎么启动、检查、操作应用、留证据和收尾，附 3 到 5 个主要功能的说明，已实跑一遍。", note: "项目得能在本机跑起来，起不来它会先修好或说清卡在哪。", ex: "/create-verification-skill", needs: ["maintain-verification-skill"] },
    { name: "maintain-verification-skill", zh: "应用改了，它逐个功能核对验证技能，过时就修。不碰产品代码。", use: "最好每天跑一次，可以设成定时任务。", get: "三种结果之一：全部正常（不开 PR），开一个只含已证实修正的 PR，或卡住并写明原因。发现的产品 bug 单独列给你。", ex: "/maintain-verification-skill" },
    { name: "create-formal-verification-skill", zh: "测试碰不到的情况（比如并发、重试），检查某条规则永远成立。", use: "有些地方出错代价很高，测试又很难触发。", get: "一个一条命令就能重跑的验证技能，加一份白话说明：验证了哪条规则、用了什么工具、范围多大、发现了什么、哪些没覆盖。", note: "发现 bug 只报告，除非你要求，它不改产品代码。", ex: "/create-formal-verification-skill 任务租约和重试逻辑。同一个任务绝不能同时跑两次。", needs: ["maintain-formal-verification-skill", "statechart"] },
    { name: "maintain-formal-verification-skill", zh: "验证过的代码改了，它更新并重跑检查，告诉你是检查过时还是真有 bug。", use: "合并或重构碰到了验证过的代码。", get: "每项检查一个结论：同步、已更新、真 bug 或卡住；真 bug 写成一步步的复现过程，附危害和引入它的提交。", ex: "/maintain-formal-verification-skill" },
    { name: "statechart", zh: "把用户会经历的状态画成图，标出违反规则的状态和怎么走到那里。也能把 Lean 4 证明画成图，标出没证完的地方。", use: "产品、设计这些不看代码的人，想「看见」程序怎么表现。", get: "Mermaid 状态图，标出违反规则的状态和走到那里的最短步骤；Lean 4 则给引理图和证明树，标出没证完的地方。", note: "要较新的 Node（22.18 起）、Bun 或 Deno；第一次跑 TLA+ 会联网装 Java 和 TLC。", ex: "/statechart 离线编辑笔记时用户会看到什么" },
    { name: "benchmark-checklist", zh: "用 7 个问题核对性能数字，结论只给快、慢、没差别、说不准。", use: "你测了性能，或者别人的数字好得可疑。", get: "先给结论：更快、更慢、没差别或说不准，再给带单位的数字、跑了几次、波动范围，和拖慢速度的那个瓶颈。", ex: "/benchmark-checklist 这个 40% 的提速写进 PR 之前先核一下", auto: true },
  ]},
  { id: "report", title: "汇报、复盘、越用越顺", items: [
    { name: "bro", zh: "把上一条回复用大白话重说一遍：更短，没有行话。", use: "AI 回得很专业，你看完还是不知道它说了啥。", get: "上一条回复的白话版：更短，没有行话，像人跟人说话。", ex: "/bro" },
    { name: "ketchup", zh: "「catch up」的谐音：告诉你变了什么、哪些事等你拍板。只看不改。", use: "离开一会儿回来，想快速知道进展。", get: "第一句说什么在等你，接着是截图或示意图、每件事一行的进展，最后是要你拍板的事，各附建议、证据和风险。", ex: "/ketchup", needs: ["bro"] },
    { name: "ketchup-video", zh: "和 /ketchup 一样，但做成一段带字幕的幻灯片小视频。", use: "想「看」进展，不想读。", get: "一段不超过 10 页的无声字幕小视频，嵌在回复里，下面用文字列出要你拍板的事。", ex: "/ketchup-video", needs: ["ketchup", "bro"] },
    { name: "show-me-your-work", zh: "让 AI 每做一个决定就记一行：做了什么、为什么、证据和结果。", use: "长任务，或者你要离开、让它自己跑的任务。", get: "一个 TSV 日志，每个决定一行：时间、阶段、做了什么、为什么、证据、结果；收尾附另一家模型审过后的提醒。", ex: "/show-me-your-work 把你昨晚做的事给我讲一遍", auto: true },
    { name: "reflect", zh: "做完一件事，它读一遍对话，只留下能改变以后做法的教训，你批准了才改。", use: "某次任务太慢、走了弯路，想下次别再犯。", get: "三张清单：采纳的教训（问题、改法、改哪个技能），不采纳的及理由，和留给以后做成检查的待办。", note: "你批准前不改任何技能，批准后改的是复制到你自己技能目录的副本。", ex: "/reflect 这次太慢了，把学到的记下来，下次别再重复。" },
    { name: "correct", zh: "找出 AI 反复犯的错，优先用结构和类型堵住，最后才写文档。", use: "同一个错，你要纠正第二次的时候。", get: "每类反复犯的错各一条：证据、选了哪一层来堵（结构、类型、测试或文档）、为什么更高一层不行；每类一个修复提交。", note: "它会直接改代码并提交，还会在 AGENTS.md 这类说明文件里加一张规则表。", ex: "/correct AI 老是绕过 repository 层直接调数据库客户端" },
    { name: "no-prose", zh: "清理写给 AI 的说明文件：能改成代码检查的就改掉，剩下的做对照试验，没帮上忙的删掉。", use: "AGENTS.md、CLAUDE.md、规则越写越长，不知道哪些还有用。", get: "精简后的 AGENTS.md、CLAUDE.md 等说明，能查的规则换成代码检查，附前后字节数；还留着说明时再给对照试验成绩表。", note: "对照试验要 3 组各跑 3 次再请评委，很费 token；没过线的文件直接删。", ex: "/no-prose CLAUDE.md 和 .claude/ 下的规则", needs: ["poteto-mode", "principle-encode-lessons-in-structure"] },
    { name: "automate-me", zh: "读你的聊天记录，按你的习惯做一个「<你的名字>-mode」技能。", use: "/poteto-mode 用熟了，想要一套更像你自己的。", get: "一个按你的习惯写的「<你的名字>-mode」技能文件，在新分支上开好 PR，不直接推到 main。", ex: "/automate-me" },
  ]},
  { id: "other", title: "其他", items: [
    { name: "make-bot-ui", zh: "做一个小网页，点按钮就唤醒 Grok Bot，密钥只留在你电脑上。", use: "你在用 Grok Bot，想要按钮式的操作界面。一般用不到。", get: "一个在你电脑上跑的小网页，给你两个 Tailscale 地址，点按钮就唤醒 Grok Bot，密钥只存在本机服务里。", note: "没装 Tailscale 会用 sudo 装上，要你在浏览器里批准这台电脑。", ex: "/make-bot-ui" },
  ]},
];

export const SKILL_COUNT = SKILLS.reduce((n, g) => n + g.items.length, 0);
