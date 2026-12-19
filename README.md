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
├── scripts/
│   ├── new-skill.mjs                # 一键初始化新 skill
│   └── validate-skills.mjs          # 校验所有 skill 的格式与链接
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
| [`example-skill`](./skills/example-skill/SKILL.md) | 端到端安装验收示例 skill（后续可随时删除或替换为正式 skill） | `npx skills add huangdaoxu/skills --skill example-skill -p` |

## License

[MIT](./LICENSE)
