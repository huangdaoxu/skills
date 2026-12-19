# huangdaoxu/skills

个人 Agent Skills 研发与分发仓库，遵循开放的 [Agent Skills 规范](https://agentskills.io/)，支持通过 `npx skills` 一键安装到任意业务仓库中，兼容 **Antigravity、Claude Code、Cursor、Codex、Gemini CLI** 等主流 AI Coding Agent。

## 在其他项目中使用（命令行安装与更新）

进入你需要使用 skill 的目标仓库根目录，执行以下命令：

```bash
# 1. 查看本仓库所有可安装的 skills
npx skills add huangdaoxu/skills --list

# 2. 安装指定 skill 到当前项目（推荐：写入 .agents/skills/ 并记录到 skills-lock.json）
npx skills add huangdaoxu/skills --skill <skill-name> -p

# 3. 一次性安装多个或全部 skills
npx skills add huangdaoxu/skills --skill skill-a skill-b -p
npx skills add huangdaoxu/skills --skill '*' -p

# 4. 只链接到指定 Agent（例如仅 Antigravity 和 Claude Code）
npx skills add huangdaoxu/skills --skill <skill-name> -p -a antigravity claude-code

# 5. 全局安装（对本机所有项目生效）
npx skills add huangdaoxu/skills --skill <skill-name> -g
```

### 日常同步与维护

```bash
# 拉取本仓库最新改动并更新当前项目已安装的 skills
npx skills update -p

# 新克隆项目后，根据 skills-lock.json 一键还原所有项目 skills
npx skills install

# 查看当前项目已安装的 skills
npx skills list

# 从当前项目移除某个 skill
npx skills remove <skill-name>
```

> **提示（目标仓库 Git 管理方式）**：
> - **团队共享 / 开箱即用**：直接把 `.agents/skills/` 和 `skills-lock.json` 一起提交到目标仓库。
> - **保持仓库干净**：安装时加 `--gitignore`，只提交 `skills-lock.json`，拉代码后执行 `npx skills install` 自动还原。

## OPC：一人科技公司技能套件

一组以 `opc-` 开头的 skill，给会写代码、但不擅长卖、收钱、合规和经营的独立开发者用。装进你自己产品仓库里的编码 agent 后，直接说要做的事就行，不需要知道该找哪个"岗位"。

```bash
# 在你的产品仓库根目录执行，一次装上整套
npx skills add huangdaoxu/skills --skill 'opc-*' -p

# 只装其中几个
npx skills add huangdaoxu/skills --skill opc-hq opc-finance opc-legal -p
```

### 十个 skill

| Skill | 管什么 | 你可以这样说 |
| :--- | :--- | :--- |
| [`opc-hq`](./skills/opc-hq/SKILL.md) | 公司档案、每日分诊、周复盘、做不做与止损、到期日历、离线接管、外包 | "这周先做什么""这个项目要不要停" |
| [`opc-product`](./skills/opc-product/SKILL.md) | 找痛点、用户访谈、需求验证、砍范围与 PRD、路线图、反馈归纳、功能下线 | "这个想法有没有人要""帮我砍一下 MVP" |
| [`opc-growth`](./skills/opc-growth/SKILL.md) | 定位、起名与品牌语气、落地页、发布计划、内容、搜索可见性、进入新市场 | "帮我写落地页文案""下周上线怎么冷启动" |
| [`opc-sales`](./skills/opc-sales/SKILL.md) | 第一批客户、外联稿、演示、付费试点、报价、成交交接、企业采购 | "帮我写封冷邮件""客户要报价单" |
| [`opc-support`](./skills/opc-support/SKILL.md) | 工单分诊、回复稿、付款未开通、新客上手、退款与取消、故障通知、帮助文档 | "用户付了钱没开通""有人要退款" |
| [`opc-finance`](./skills/opc-finance/SKILL.md) | 定价、现金流与跑道、三方对账、收款方式、成本、订阅指标、月结交接、主体与税务清单 | "该怎么定价""到账怎么少了一截" |
| [`opc-legal`](./skills/opc-legal/SKILL.md) | 条款与隐私政策、合同比对、义务到期、来函分诊、给律师的送审包、许可证与素材、上线合规 | "帮我写隐私政策""收到律师函怎么办" |
| [`opc-ops`](./skills/opc-ops/SKILL.md) | 发布检查与回滚、服务目标、事故与复盘、备份恢复、账号与密钥、数据地图、费用上限、应用商店提审 | "今晚发版帮我过一遍""密钥泄露了" |
| [`opc-analytics`](./skills/opc-analytics/SKILL.md) | 埋点方案、指标口径、数据体检、漏斗与留存、实验、周指标、AI 功能的评测与版本对比 | "转化率为什么掉了""新提示词有没有变好" |
| [`opc-usability`](./skills/opc-usability/SKILL.md) | 任务流程走查、界面状态、可用性测试、无障碍初查 | "用户卡在哪""帮我安排可用性测试" |

### 怎么工作

- **角色是花名册，skill 按职能划分。** 一家公司该有的岗位都归到了上面十个 skill 里，每个 skill 里是按任务写的流程、清单和交付物模板，不是人设。
- **只出草稿。** 对外发消息、做承诺、动钱、改生产环境、提交申报、开权限，全部停下来等你确认。
- **财税和法务只给清单、初稿和该问专业人士的问题**，不替代会计和律师。
- **公司状态放在 `.opc/`。** `opc-hq` 会在你的项目里按需建立 `company.md`、`decisions.md`、`tasks.md`、`calendar.md`。这个目录可有可无，每个 skill 单独装也能用。公开仓库请把 `.opc/` 加进 `.gitignore`。
- **国内和出海共用一套流程。** 有差异的规则放在各 skill 的 `references/cn-*.md` 和 `references/global-*.md` 里，每份都带核验日期和官方链接，agent 引用前会先去官方页面复核。
- **用 Codex 这类只按名字选 skill 的 agent 时**，让 `opc-hq` 在项目的 `AGENTS.md` 里加一段索引（它会先给你看改动，你同意后才写）。加了之后选对 skill 的比例更高，写普通代码时也不会被误触发。
- **不需要任何 API key**，没有脚本，不联网安装。

## 在本仓库研发新 Skill

### 仓库结构

```text
.
├── AGENTS.md                        # 仓库内 AI 研发规范
├── skills/                          # 正式发布的 skills（npx skills 自动扫描）
│   └── <skill-name>/
│       ├── SKILL.md                 # 必需：YAML frontmatter + 指令正文
│       ├── scripts/                 # 可选：可执行辅助脚本
│       ├── references/              # 可选：按需读取的详细参考文档
│       └── assets/                  # 可选：静态模板或资源文件
├── templates/
│   └── skill-template/
│       └── SKILL.md.tmpl            # 新建 skill 模板（.tmpl 后缀防止被误扫）
├── templates/opc/blocks/            # opc-* 套件共用的原样段落（由 check-opc 比对）
├── scripts/
│   ├── new-skill.mjs                # 一键初始化新 skill
│   ├── validate-skills.mjs          # 校验所有 skill 的格式与链接
│   └── check-opc.mjs                # 校验 opc-* 套件的结构、长度、共用段落和时效文件
└── .github/workflows/
    └── validate.yml                 # Push / PR 自动校验
```

### 研发流程

1. **创建新 skill 目录**：
   ```bash
   npm run new-skill -- my-skill --description "说明该 skill 的能力与触发场景"
   # 可选同时创建子目录：--with-scripts --with-references --with-assets
   ```
2. **编写 `skills/my-skill/SKILL.md`**：
   - `name` 必须与目录名一致（小写字母、数字、连字符，<= 64 字符）。
   - `description` 需明确写出**做什么**以及**何时触发**（<= 1024 字符）。
   - 建议将 `SKILL.md` 控制在 500 行以内，较长文档放进 `./references/` 并使用相对路径链接。
3. **本地校验**：
   ```bash
   npm run validate
   npm run check-opc      # 只在改动 opc-* 套件时需要
   ```
4. **本地联调安装**（推送前即可在其他本地仓库直接测试）：
   ```bash
   # 在目标业务仓库根目录执行，指向本地 skills 仓库路径
   npx skills add /path/to/this/skills --skill my-skill -p
   ```
5. **更新下方 Skills 列表并推送到 GitHub**：
   GitHub Actions 会自动运行 `npm run validate`，推送完成后即可在任意项目里用 `npx skills add huangdaoxu/skills --skill my-skill -p` 或 `npx skills update -p` 安装/更新。

## Available Skills

| Skill | Description | Install Command |
| :--- | :--- | :--- |
| [`opc-hq`](./skills/opc-hq/SKILL.md) | OPC 经营中枢：公司档案、分诊、周复盘、决策、到期日历 | `npx skills add huangdaoxu/skills --skill opc-hq -p` |
| [`opc-product`](./skills/opc-product/SKILL.md) | OPC 产品：需求验证、访谈、范围与 PRD、路线图 | `npx skills add huangdaoxu/skills --skill opc-product -p` |
| [`opc-growth`](./skills/opc-growth/SKILL.md) | OPC 增长：定位、品牌、落地页、发布、内容、渠道 | `npx skills add huangdaoxu/skills --skill opc-growth -p` |
| [`opc-sales`](./skills/opc-sales/SKILL.md) | OPC 销售：首批客户、外联、演示、试点、报价 | `npx skills add huangdaoxu/skills --skill opc-sales -p` |
| [`opc-support`](./skills/opc-support/SKILL.md) | OPC 客服：工单、付款未开通、退款、上手、帮助文档 | `npx skills add huangdaoxu/skills --skill opc-support -p` |
| [`opc-finance`](./skills/opc-finance/SKILL.md) | OPC 财务：定价、现金流、对账、收款、月结、主体与税务清单 | `npx skills add huangdaoxu/skills --skill opc-finance -p` |
| [`opc-legal`](./skills/opc-legal/SKILL.md) | OPC 法务合规：条款、合同、来函、许可证、上线合规 | `npx skills add huangdaoxu/skills --skill opc-legal -p` |
| [`opc-ops`](./skills/opc-ops/SKILL.md) | OPC 上线与运维：发布检查、事故、备份、密钥、费用上限、提审 | `npx skills add huangdaoxu/skills --skill opc-ops -p` |
| [`opc-analytics`](./skills/opc-analytics/SKILL.md) | OPC 数据分析：埋点、指标、漏斗、实验、AI 评测 | `npx skills add huangdaoxu/skills --skill opc-analytics -p` |
| [`opc-usability`](./skills/opc-usability/SKILL.md) | OPC 可用性：流程走查、界面状态、可用性测试、无障碍 | `npx skills add huangdaoxu/skills --skill opc-usability -p` |
| [`example-skill`](./skills/example-skill/SKILL.md) | 端到端安装验收示例 skill（后续可随时删除或替换为正式 skill） | `npx skills add huangdaoxu/skills --skill example-skill -p` |

## License

[MIT](./LICENSE)
