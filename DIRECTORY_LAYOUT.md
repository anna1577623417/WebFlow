# WebFlow 企业级工作区目录布局

本目录是 Leon CMS 个人求职网站的长期维护工作区。布局以“单体 Web 应用 + 清晰治理边界”为主，不提前引入 monorepo、微服务或后台 CMS 的目录复杂度。

## 顶层结构

```text
WebFlow/
├─ .agents/                  # AI Agent Skill、工作流、规则（现有）
├─ .config/                  # 跨工具配置片段
├─ .github/                  # GitHub 工作流、Issue/PR 模板
├─ content/                  # Git 管理的公开内容输入
├─ docs/                     # 工程治理、设计、质量与运维文档
├─ e2e/                      # Playwright 等浏览器验收
├─ infra/                    # CI、部署、可观测性、安全基础设施
├─ public/                   # 公开静态资产
├─ scripts/                  # 质量、内容、迁移、运维脚本
├─ src/                      # Next.js/React 应用源代码
├─ tests/                    # unit/integration/contract/fixtures
├─ AGENTS.md                 # 工作区 AI Agent Rule
└─ DIRECTORY_LAYOUT.md       # 本目录索引
```

## 详细职责

### 控制平面

```text
.agents/
├─ skills/                   # 可复用能力；每个 Skill 有独立 SKILL.md
└─ workflows/                # 跨任务工作流，如 Code Landing Output

.github/
├─ workflows/                # CI/CD workflow
├─ ISSUE_TEMPLATE/           # Issue 模板
└─ PULL_REQUEST_TEMPLATE/    # PR 模板

.config/
├─ eslint/                   # lint 共享片段
├─ prettier/                 # 格式化共享片段
├─ typescript/               # TypeScript 共享片段
└─ testing/                  # 测试工具共享片段
```

### 文档与知识

```text
docs/
├─ 00-governance/            # 规则、贡献约定、责任边界
├─ 01-product/               # 产品目标、用户、范围、路线
├─ 02-architecture/         # 架构、模块、接口、数据与技术基线
├─ 03-delivery/              # 交付计划、任务包、版本范围
├─ 04-quality/               # 测试策略、验收、质量报告
├─ 05-security/              # 威胁、秘密、权限和安全检查
├─ 06-operations/            # 运行、监控、容量、成本
├─ 07-decisions/             # ADR 与重要技术决策
├─ 08-runbooks/              # 可执行故障、部署、恢复手册
├─ 09-records/               # 变更、发布、审计记录
└─ templates/                # 文档、任务、ADR、验收模板
```

### 应用与内容

```text
src/
├─ app/                      # Next.js App Router 路由、layout、error、API handlers
├─ components/
│  ├─ layout/                # Header、Footer、页面壳
│  └─ ui/                    # 可复用、无业务归属的 UI
├─ features/
│  ├─ projects/              # 项目作品集领域能力
│  ├─ content/               # 文章、知识库、开发日志领域能力
│  └─ health/                # 健康、版本和运行信号
├─ config/                   # site/env 等运行时配置所有者
├─ lib/                      # 通用纯函数和基础库
├─ server/                   # 服务端专属适配器与边界
├─ styles/                   # 全局样式与设计 token
└─ types/                    # 跨模块共享类型

content/
├─ projects/                 # 项目 Markdown/frontmatter
├─ articles/                 # 文章 Markdown/frontmatter
├─ knowledge/                # 知识库 Markdown/frontmatter
└─ devlog/                   # 开发日志 Markdown/frontmatter

public/
├─ media/                    # 公开图片、视频封面等
├─ icons/                    # favicon、社交图标、UI 图标
└─ fonts/                    # 经审核并纳入版本控制的字体
```

### 验证、脚本与基础设施

```text
tests/
├─ unit/                     # 纯函数、Schema、配置、状态机
├─ integration/              # 适配器、Route Handler、服务端边界
├─ contract/                 # ContentReader/API/数据契约
└─ fixtures/                 # 虚构、可重复、无秘密测试数据

e2e/                         # 用户关键路径、权限失败、SEO/health 冒烟

scripts/
├─ quality/                  # lint、类型、格式、链接和内容检查
├─ content/                  # Markdown/frontmatter/导入检查
├─ migrations/               # 可审计的数据迁移工具
└─ ops/                      # 本地、Preview、发布和恢复辅助

infra/
├─ ci/                       # CI 设计和可复用片段
├─ deployment/               # Vercel/环境/发布说明
├─ observability/            # 日志、健康、监控和告警
└─ security/                 # 安全基线、扫描与策略说明
```

## 生命周期规则

- `src/`、`tests/`、`e2e/`、`scripts/`、`infra/` 的新文件必须由一个已批准 Landing 负责，并列出首个消费者。
- `content/` 只接收公开、可审查、可版本化的内容；私有内容进入未来明确授权的数据边界，不在此目录预留。
- `docs/` 记录意图与证据，不能用文档声称代码已存在。
- 生成物、报告、临时 staging 和浏览器产物不进入源代码目录；其生命周期由 `.gitignore` 和对应 Runbook 管理。
- 需要引入 `apps/`、`packages/`、`services/` 或第二运行时前，必须新增 ADR，说明迁移、构建、权限、发布和回滚成本。

## 当前状态

当前目录已创建结构边界，但网站代码尚未实施。对应 2.x M0 蓝图的 Code Landing 进度仍由 Output 记录维护。

