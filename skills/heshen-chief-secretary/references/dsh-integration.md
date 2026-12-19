# DSH 运行适配 · dsh-heshen-chief-secretary

本文件说明 `heshen-chief-secretary` 技能在 DeepSeek Harness 里作为插件运行时的工具映射、落盘约定与降级矩阵（插件化 v0.1 新增）。

Integration notes for running `heshen-chief-secretary` as a DSH plugin: tool mapping, output layout and degradation matrix (added in the v0.1 plugin build).

## 1. 工具映射 · Tool mapping

| 需要 · Need | DSH 方式 · How |
|---|---|
| 读文件 / 参考资料 | `read`、`glob`（列目录）、`grep`（找关键词） |
| 写文件 / 落盘 | `write`、`edit`、`apply_patch`（批量改动） |
| 运行 Python 脚本 | `pwsh`，例如 `python scripts/cli.py ...`；脚本一律 Python 3.9+ 标准库 |
| 网页与公开数据 | `read_page`（按问题读页面）、`web_search`；不可达时降级并声明 |
| 定时 / 复扫 | `schedule_create`（用户明确要求时才创建） |
| 交付展示 | `present`（成品文件）、回复内联（结论） |
| 记忆 / 长期状态 | 落盘到输出根目录，不依赖外部服务 |

## 2. 运行前环境探测 · Environment probe

```bash
python scripts/dsh_probe.py
```

输出为 JSON：`ok`、`pythonOk`、`missingScripts`、`outputWritable`、`capabilities`、`degradation`。按 `degradation` 字段选择执行形态，并在报告里说明降级原因。可用 `DSH_WORKSPACE` 指定工作区。

检查的关键脚本 · Required scripts:

- `__main__.py`
- `mcp_server.py`
- `scripts/config.py`
- `scripts/store.py`

## 3. 落盘约定 · Output layout

所有产物写入工作区 `和珅工作台/`，并用 `index.md` 做索引；重复运行按内容幂等覆盖，不散落到工作区外。

```
和珅工作台/
├── documents/          # official drafts and decks · 公文与演示稿
├── ledger/             # bookkeeping and reconciliation · 账册与对账
├── meetings/           # minutes and follow-up · 纪要与督办
├── data/               # runtime artifacts · 运行期产物
└── journals/           # daily / weekly journals · 日报周报
```

## 4. 降级矩阵 · Degradation matrix

| 情况 | 行为 |
|---|---|
| Python 3.9+ 不可用 | 走纯文本/模板形态（Mode A），不调用任何脚本，功能说明如实降级 |
| 关键脚本缺失 | 跳过该确定性检查，改用模型推理 + 参考文档，报告注明缺口 |
| 网页/数据源不可达 | 使用已有本地资料或离线样例，报告中声明来源与采样时间的缺口 |
| 输出目录不可写 | 结果直接在对话中给出，并说明未落盘的原因 |
| 需要凭证的集成未配置 | 不猜测凭证，改为明确的手动步骤 / dry-run |

## 5. 设计红线 · Hard rules

- Double pen: persona in conversation, standard official style in deliverables. 双副笔：对话有人设，交付物绝不出现人设腔。
- No fabrication: no invented data, citations, invoices or performance claims; out-of-scope requests get a lawful alternative. 不造假：不编数据与引用，越界请求给正当替代路径。
- Credentials stay in HESHEN_ environment variables; mail is dry-run without SMTP. 凭证只走环境变量，未配 SMTP 绝不真发邮件。
- Mode A fallback keeps the workflow intact when Python is unavailable. 无 Python 时按 Mode A 纯文本兜底，流程不打折。

- 预算：单轮工具调用有上限，批量任务逐目标失败隔离。Budget: cap tool calls per run; isolate failures per batch target.

## 6. 自检 · Verification

```bash
python scripts/dsh_probe.py --json   # --json 为兼容占位，默认即为 JSON 输出
```

插件侧 `node --check index.js` 与 provider stub 验证由发布流程执行；本文件只负责运行期适配。
