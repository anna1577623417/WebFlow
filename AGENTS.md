# WebFlow 工作区 AI Agent Rule

## 项目身份

- 工作区路径：`F:\Code\Web\WebFlow`
- 产品名称：Leon CMS 个人求职网站
- 当前阶段：M0 项目基础设施；不得提前进入 M1 内容系统、M4 Supabase、M5 Owner CMS 或 M6 Block Inspector。
- 文档工作区：`F:\Code\Note\2.个人求职网站\个人求职网站\01_项目工作区\01_活跃项目\Leon-CMS`

## 企业级工作区目录边界

目录总览与职责说明位于 `DIRECTORY_LAYOUT.md`。根目录采用单体 Web 应用布局，不引入 `apps/`、`packages/` 等 monorepo 层级；这与当前 Leon-CMS 2.x 蓝图的 `src/` 根路径一致。

- `.agents/`：AI Agent Skill、工作流与自动化规则；由 Agent 规则拥有。
- `.github/`：Pull Request、Issue 和 GitHub Actions 集成；不存放业务代码。
- `.config/`：跨工具的 ESLint、Prettier、TypeScript、测试配置片段；应用运行配置归 `src/config/`。
- `docs/`：代码仓库内的治理、产品、架构、交付、质量、安全、运维、决策、Runbook 和记录文档。
- `src/`：应用源代码；路由在 `src/app/`，共享组件在 `src/components/`，领域能力在 `src/features/`，配置/库/服务端/样式/类型各自归边界目录。
- `public/`：不需要构建处理的公开媒体、图标和字体；不得放秘密或私有附件。
- `content/`：版本化公开内容输入；不得放 Owner 私有知识、Token 或生产数据库导出。
- `tests/`：unit、integration、contract、fixtures；跨浏览器路径统一放 `e2e/`。
- `scripts/`：质量、内容、迁移和运维脚本；每个脚本必须有调用者和验证方式。
- `infra/`：CI、部署、可观测性和安全基础设施描述/配置；平台写操作仍需授权。

空目录只代表边界预留，不代表对应功能已经实现。创建新顶级目录、改变目录所有权或引入 monorepo 必须先更新架构说明/ADR，并同步 `DIRECTORY_LAYOUT.md`。

## 必用 Skill

当任务涉及需求拆解、代码落位蓝图、多文件施工计划、基础设施规划、迁移方案或蓝图审计时，必须先读取并使用：

`$web-code-landing-architect` → `.agents/skills/web-code-landing-architect/SKILL.md`

遵循 Skill 中的固定 Landing 契约、双向需求覆盖、Foundation → Power-On、验证、回滚与遗漏审计。除非用户明确授权实现，否则蓝图任务只写文档，不修改网站业务代码。

## 设计依据与优先级

冲突时按以下顺序处理，并明确报告冲突：

1. Accepted ADR；
2. Approved 需求与范围基线；
3. Approved 总体/专项设计说明书；
4. 已接受代码落位蓝图；
5. 当前任务说明与聊天简写。

本阶段的 1.x 设计基线包括 `1.0`—`1.8` 全部文件。开始 Landing 前必须读取与该 Landing 直接相关的文件，不得只依据标题编码。

## 文档编号规则

- 一次生成使用同一代号：根文件为 `X.0`，同批同级文件为 `X.1`、`X.2`、`X.3`……
- `generation` 始终填写根代号，例如 `2.0`；`document_id` 填写该文件自身编号。
- 修改既有文档只提升 `revision`；只有形成新的同级生成批次时才提升 `generation`。
- 保持 Obsidian `depends_on`、`source_baselines` 和双向链接可追溯。

## 同系列文件导航规则

- 每个 `X.x` 文件都必须知道同一 `X.x` 系列的其他文件；不得只在总览文件中维护导航。
- 每个系列文件的 YAML frontmatter 必须包含 `series_files` 列表，按编号顺序列出该系列全部已存在文件（包括自身），每项写成带引号的 Obsidian wikilink，例如 `- "[[1.1_需求规格与范围基线]]"`。Obsidian 会在“笔记属性”区域把这些值显示为可点击内部链接。
- `series_files` 专门表达同系列导航；`depends_on` 只表达当前文件成立所依赖的上游文件。禁止为了显示链接而把所有同系列文件塞入 `depends_on`。
- 同一 Vault 内文件名唯一时使用 `[[文件名]]`；若发生重名，使用 `[[Vault相对路径/文件名]]`。frontmatter 链接不使用显示别名，避免 Properties 类型与批量维护产生歧义。
- YAML frontmatter 必须保持文件最顶部。frontmatter 结束后、正文标题之前，立即放置“同系列文件导航”表格，确保打开笔记首先看到跳转入口。
- 表格至少包含：`编号`、`跳转`、`项目相对路径`、`方向与大致内容`。
- Obsidian 环境优先使用 `[[文件名]]` wikilink；若表格中必须使用别名，写成 `[[文件名\|显示名称]]`，必须转义别名分隔符，避免被 Markdown 表格误判为新列。同时保留相对于 Leon-CMS 根目录的路径，使非 Obsidian 环境也能定位。
- `series_files` 与正文表格必须覆盖该代全部已知文件，包括当前文件，并保持相同顺序。新增、移动、重命名同系列文件时，必须在同一次任务内同步更新该系列所有文件的属性和导航表。
- 导航只描述方向和边界，不复制正文；文件尚未创建时不得放入可点击导航，可在正文“计划文件”中说明。

## 代码落位 Output 工作流

每次代码 Landing 或其他产生文件变更的 AI 操作完成后，必须执行：

`.agents/workflows/code-landing-output.md`

Output 文件统一存放在：

`F:\Code\Note\2.个人求职网站\个人求职网站\01_项目工作区\01_活跃项目\Leon-CMS\05_开发记录\01_AI操作记录_Output`

- 一套蓝图使用一份累积 Output；多个 Landing 按时间顺序追加到同一文件，不为每个 Landing 新建 Output。
- Output 编号属于内容流，独立于蓝图编号，禁止从蓝图编号自动推导。用户已指定的编号必须原样使用，例如本轮 M0 采用 `4.0【Output】...md`；不同内容必须新建不同的独立 Output 编号，不能共用编号。
- 同一内容流中的多个 Landing 继续追加到该内容流选定的同一份 Output 文件；本轮 L1—L5 均追加至 `4.0【Output】M0代码落位与AI操作记录.md`。每个 Landing 的“代码落位 + Output 小节”构成一个独立 AI 执行周期。
- Obsidian Output 内的每次记录标题使用 `==【名称】==` 高亮。聊天汇报、终端、GitHub 或其他非 Obsidian 环境只写 `【名称】`，不得带 `==`。
- 每次记录必须说明：做了什么、为什么这样做、为后续建立了什么基础、验证证据、蓝图进度、偏差/风险和下一步。
- 达到蓝图最终形态时，必须再次明确提示“蓝图最终形态已达到”，追加 Final 记录，并给出可逐项执行的验收指南；没有证据时不得宣称完成。

## 代码实施纪律

- 先核验仓库事实，再说明目标状态；不存在的文件、脚本、路由、测试或部署不得写成“已有”。
- 一次只实施一个已接受 Landing；完成当前 Landing 的全部门禁后才进入下一个。
- 每个 Landing 只有一个主要可观察结果，列出允许新增/修改/生成/移动/删除的具体文件与符号。
- 新基础设施必须在同一 Landing 或已声明的下一 Landing 中被首个真实消费者通电。
- 新依赖必须有设计依据、首个消费者和验证；不得一次安装未来阶段的全部依赖。
- 默认替换旧路径。兼容层、feature flag、双轨或迁移桥必须有证据、截止条件和删除 Landing；禁止静默 fallback 与长期双写。
- 变更结束必须执行该 Landing 约定的格式、lint、类型、测试、构建和手工验收，并保留失败证据。
- 文件变更和验证结束后，在结束对话前追加本次 Output；Output 本身也要进入文件清单和链接校验。

## Web 边界

- 默认使用 React Server Component；只有真实交互需要时才建立 Client Component 边界。
- 密钥、服务端文件系统、数据库管理权限和私有内容不得进入客户端依赖图、日志、截图、fixture 或 `.env.example`。
- 环境变量必须定义作用域、校验、失败行为和 Preview/Production 差异；`NEXT_PUBLIC_*` 一律视为公开。
- 私有、草稿、Preview、Admin 和 Owner 内容不得进入公开缓存、静态产物、sitemap、feed 或搜索索引。
- UI 变更同时考虑 loading、empty、error、键盘、焦点、语义结构、360/768/1024/1440 宽度和 reduced-motion。
- 外部 GitHub、Vercel、域名、数据库或第三方账号写操作必须有用户明确授权；蓝图可以列出人工步骤，但不得假定已获授权。

## 架构漂移门禁

以下变化必须先暂停实现并新增或修订 ADR：框架、数据库、认证/角色模型、托管商、内容类型、公共 URL 策略、重大依赖、跨服务拆分、自由页面搭建能力或权限扩大。

局部命名与格式问题可按现有约定处理，但要在 Landing 记录依据。不得用 TODO 掩盖未通过的安全、测试、数据或发布门禁。
