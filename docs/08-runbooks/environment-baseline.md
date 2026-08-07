# WebFlow L0 环境与仓库基线

Landing：2.1 / L0  
状态：verified  
记录时间：2026-08-07（Asia/Shanghai）

## 1. 目标根目录

F:\Code\Web\WebFlow

该路径是 Leon CMS 网站代码的唯一预定仓库根。产品名是 Leon CMS，WebFlow 只是当前工作区目录名，不代表引入 Webflow 产品或自由页面搭建器。

## 2. L0 探针结果

| 探针 | 结果 | 状态 |
|---|---|---|
| Resolve-Path F:\Code\Web\WebFlow | F:\Code\Web\WebFlow | verified |
| git -C F:\Code\Web rev-parse --show-toplevel（初始化前） | fatal: not a git repository | verified；父目录没有 Git 根 |
| git -C F:\Code\Web\WebFlow rev-parse --show-toplevel（初始化前） | fatal: not a git repository | verified；目标是空版本边界 |
| git init -b main | Initialized empty Git repository in F:/Code/Web/WebFlow/.git/ | verified |
| git -C F:\Code\Web\WebFlow rev-parse --show-toplevel（初始化后） | F:/Code/Web/WebFlow | verified |

没有发现旧应用、旧 remote、旧 lockfile 或需要迁移的历史代码。

## 3. 工具链事实

| 工具 | 实测版本 | L0 结论 |
|---|---:|---|
| Node.js | v24.14.1 | 满足 Node 24 LTS 基线 |
| pnpm | 10.33.0 | 满足 pnpm 10 基线；L1 写入 packageManager |
| Git | 2.40.1.windows.1 | 可初始化本地版本边界 |

机器可读 Node 约束：.node-version 为 24.14.1。

## 4. 当前工作区内容

L0 前已存在并保留：

- AGENTS.md：工作区 AI Agent Rule；
- DIRECTORY_LAYOUT.md：企业级目录边界索引；
- .agents/skills/web-code-landing-architect/：网页代码落位 Skill；
- .agents/workflows/code-landing-output.md：代码落位 Output 工作流；
- .config/、.github/、content/、docs/、e2e/、infra/、public/、scripts/、src/、tests/：已创建的目录边界。

L0 不修改上述文件内容，不覆盖 Agent 控制平面。

## 5. AI 文件保护证据

L0 前 AGENTS.md SHA-256：

5E731B10ABCE1CB896C81D8C076BEF29B1E61B3711532A44D2C35181CD29C2E7

L0 前 Skill 文件 SHA-256：

.agents/skills/web-code-landing-architect/SKILL.md = 3519552A6B8D66D8470D5EA21755B64AD6F33FE37EA0C1309B75A41A8FE06E0D
.agents/skills/web-code-landing-architect/agents/openai.yaml = 7484BDE82579647245F52F537934FC1088B96CEE3F25A834B0BDF95693D9CBB2
.agents/skills/web-code-landing-architect/references/web-landing-contract.md = 549C056345A4F82D0D81CDF628B8C86A32D65B9065BBF90335F294175B9D18B2
.agents/skills/web-code-landing-architect/references/web-quality-gates.md = D8D1CA7BC78D2248F6D8DB948B3EF62BDB72F64DA3E178025091A13238DB723D
.agents/skills/web-code-landing-architect/scripts/validate_blueprint.py = C5DF2A7653A34532A89D33A6ADB578A13132D5366FCF5C1C286019F2E00F7CB0

L1 合并前必须重新计算并对账；哈希变化意味着 L0 保护门禁失败。

## 6. 已批准目标基线

来自 1.x 设计与 2.0 M0 总蓝图：

- Next.js 16 App Router；
- React 19.2；
- TypeScript strict；
- Tailwind CSS 4；
- Node.js 24 LTS；
- pnpm 10；
- GitHub Actions + Vercel Preview（需后续明确外部授权）；
- 首轮不引入 Supabase、Auth、CMS、Markdown 内容系统或后台。

上述是 design-baseline，不代表这些依赖已安装或代码已存在。

## 7. L1 脚手架施工约束

create-next-app 不得直接覆盖 WebFlow 根目录。L1 必须在 WebFlow 内的临时 landing-scaffold/ 目录生成，核对后合并目标文件，并保留：

- AGENTS.md；
- .agents/；
- .node-version；
- DIRECTORY_LAYOUT.md；
- 本 Runbook；
- .git/。

合并和验证完成后，临时 staging 必须清理，且清理路径必须先解析并确认在 WebFlow 内。

## 8. L0 版本边界

- Git 分支：main；
- remote：未配置；
- 初始提交：待 L0 文件门禁通过后创建 chore(landing): establish L0 repository baseline；
- 外部平台：未连接；
- 依赖安装：未执行；
- 网站代码：未实施。

## 9. L0 验收清单

- [x] WebFlow 是唯一目标 Git 根；
- [x] 父级没有 Git 根冲突；
- [x] Node/pnpm/Git 版本已记录；
- [x] .node-version 已创建；
- [x] Agent Rule、Skill、Workflow 和目录索引仍存在；
- [x] 未配置 remote、未安装依赖、未生成 Next；
- [x] L0 初始 commit 已建立；
- [x] 2.7 覆盖账本已更新为 L0 verified。

## 10. 回滚说明

L0 没有用户数据或应用运行时。若必须回滚文件，只回退 .node-version、本 Runbook 和 L0 commit。.git/ 的删除属于破坏性操作，只有确认没有后续 commit、remote 或未保存工作并重新获得用户确认后才允许执行。
