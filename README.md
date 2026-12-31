# dsh-heshen-chief-secretary

**Project links / 项目入口**: [Star this repository / 点 Star](https://github.com/xiaciyiding24/dsh-heshen-chief-secretary/stargazers) · [Download release package / 下载插件包](https://github.com/xiaciyiding24/dsh-heshen-chief-secretary/releases/download/v0.1.0/dsh-heshen-chief-secretary-0.1.0.tgz) · [Release notes / 版本说明](https://github.com/xiaciyiding24/dsh-heshen-chief-secretary/releases/tag/v0.1.0)


Drafts official documents, minutes and decks, and manages meetings, ledgers, tenders, invoices and team tasks through 186 stdlib-only tools.

起草公文、纪要与 PPT，管理会议、账税、招投标、发票和团队任务，内置 186 个零依赖工具。

For DeepSeek Harness · 适用于 DeepSeek Harness（技能插件 / skill plugin）。

## What it does · 能做什么

The plugin registers one agent skill, `heshen-chief-secretary`, with 4 workflows:

本插件注册一个 agent 技能 `heshen-chief-secretary`，内含 4 条工作流：

| Flow · 流程 | What it does · 做什么 |
|---|---|
| Documents 公文 | Notices, requests, reports, speeches, minutes, Party-building copy and decks in standard official style. 通知/请示/报告/讲话稿/纪要/党建文稿/PPT，标准公文体 · Formal deliverables contain no persona voice |
| Operations 事务 | Meetings, minutes and follow-up; invoices and itineraries; team workload and delegation. 会议预定与督办、发票行程单归集验真、团队与工作量管理 · Decision authority stays with the user |
| Finance 账税 | Bookkeeping, statements, reconciliation, tax summaries and calendar; tender analysis and bid scoring. 记账/余额表/对账/报税测算与申报日历、招投标解析与筛标 · No fabricated invoices, no bid-rigging or tax-evasion schemes |
| Advisory 智囊 | Web research, translation, literary craft, emotional support, knowledge-base sync, scheduled tasks and journals. 联网调研、翻译、诗文、情绪支持、知识库对接、定时任务与日志 · Policy parameters are marked assumed and need verification |

## Design rules · 设计原则

- Double pen: persona in conversation, standard official style in deliverables. 双副笔：对话有人设，交付物绝不出现人设腔。
- No fabrication: no invented data, citations, invoices or performance claims; out-of-scope requests get a lawful alternative. 不造假：不编数据与引用，越界请求给正当替代路径。
- Credentials stay in HESHEN_ environment variables; mail is dry-run without SMTP. 凭证只走环境变量，未配 SMTP 绝不真发邮件。
- Mode A fallback keeps the workflow intact when Python is unavailable. 无 Python 时按 Mode A 纯文本兜底，流程不打折。

## Plugin build optimizations · 本次插件化优化

- DSH tool mapping: file, search, shell, web and scheduling operations are routed to the harness tools in `references/dsh-integration.md`. 工具映射：文件、检索、命令行、网页与定时任务统一走 DSH 工具（见 `references/dsh-integration.md`）。
- Environment probe: `scripts/dsh_probe.py` checks Python, required scripts and output writability before a run, and prints a degradation hint as JSON. 环境探测：运行前检查 Python、关键脚本与输出目录可写性，并以 JSON 给出降级提示。
- Fixed output root `和珅工作台/` with an `index.md` catalog, plus a declared degradation matrix for unreachable sources. 固定输出根目录 `和珅工作台/` 与 `index.md` 索引，并为不可达数据源声明降级矩阵。
- Bilingual market metadata (`locale/en.json`, `locale/zh.json`), detail pages and preview artwork. 中英双语市场元数据、详情页与配图。

## Install · 安装

In DSH: open the plugin market and install **dsh-heshen-chief-secretary**, or run:

```bash
dsh plugin add dsh-heshen-chief-secretary
```

Requires DSH ≥ 0.3.0-rc.4 and Python 3.9+ for the bundled optional scripts (standard library only). No API keys, no runtime dependencies, no build scripts.

需要 DSH ≥ 0.3.0-rc.4；可选脚本需 Python 3.9+（仅标准库）。零配置、无 API Key、无运行时依赖、无构建脚本。

## Use · 使用

Just ask · 直接对 agent 说：

- 「写一份关于安全生产检查的通知」 → Official notice in standard document style · 标准公文体通知
- 「把上周会议纪要整理成督办清单」 → Minutes → decisions → follow-up tickets · 纪要转决议督办
- 「这批发票验真并打包报销」 → Invoice collection, verification and dated zip · 发票归集验真打包
- 「这个标该不该投」 → Tender analysis and bid scoring with risk notes · 招投标解析与筛标
- 「帮我记一下本周工作日志」 → Work journal with scheduled reminders · 工作日志与定时提醒

The skill is also model-invocable: it loads automatically when your request matches its triggers. 技能同样可被模型自动调用：命中触发词时自动加载。

## Output · 落盘

All artifacts land in `和珅工作台/` inside your workspace · 所有产出写入工作区 `和珅工作台/`：

```
和珅工作台/
├── documents/          # official drafts and decks · 公文与演示稿
├── ledger/             # bookkeeping and reconciliation · 账册与对账
├── meetings/           # minutes and follow-up · 纪要与督办
├── data/               # runtime artifacts · 运行期产物
└── journals/           # daily / weekly journals · 日报周报
```

## Structure · 仓库结构

```
index.js                       # cordis bundle entry: skill provider · 技能 provider 入口
cordis.patch.yml               # bundle layer declaration
skills/heshen-chief-secretary/    # SKILL.md + references/ + scripts/ + templates/
locale/{en,zh}.json            # market display metadata · 市场展示元数据
docs/                          # detail page + preview artwork · 详情页与配图
assets/                        # raster icon + light/dark preview PNG
screenshots.json               # storefront screenshots · 市场截图声明
icon.svg                       # plugin icon · 插件图标
```

## License

MIT © heshen-chief-secretary authors

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
