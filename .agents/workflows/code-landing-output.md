# Code Landing Output 工作流

## 1. 触发条件

以下任一情况发生后，在结束任务前执行本工作流：

- 完成或尝试一个 Code Landing；
- 一次任务同时完成多个 Landing；
- 修改网站代码、配置、测试、CI、部署或 Agent 工作区文件；
- 修订蓝图、规则或关键设计，并对后续施工产生影响；
- 达到蓝图最终形态或执行最终验收。

纯问答、只读分析且没有任何文件/外部状态变化时不创建记录。

## 2. 确定 Output 文件

Output 根目录：

`F:\Code\Note\2.个人求职网站\个人求职网站\01_项目工作区\01_活跃项目\Leon-CMS\05_开发记录\01_AI操作记录_Output`

1. 识别本次实施依据的蓝图与所属内容流，但不得从蓝图编号推导 Output 编号。
2. 使用用户指定的独立 Output 编号；若用户未指定，先扫描现有 Output 并选择下一个未占用的内容编号。
3. 第一份累积记录命名为 `<输出编号>【Output】<蓝图或里程碑>代码落位与AI操作记录.md`。本轮 M0 固定使用 `4.0【Output】M0代码落位与AI操作记录.md`。
4. 同一内容流的后续 Landing 全部追加到其已选定的同一份 Output；不得为单次 Landing 新建新编号。
5. 只有出现独立的第二类内容时才使用新的 Output 编号；新的文件必须加入其自身同系列导航，并且不得复用既有编号。
6. 创建前扫描现有 Output，禁止因为未读取旧记录而重复建档。

Output frontmatter 至少包含：

```yaml
project: Leon-CMS
document_type: ai-operation-output
status: active
generation: <输出编号>
document_id: <输出编号>
revision: 1.0
parent_blueprint: 2.0
updated: YYYY-MM-DD
series_files:
  - "[[<输出编号>【Output】<蓝图或里程碑>代码落位与AI操作记录]]"
```

## 3. Obsidian 与非 Obsidian 标记

- Obsidian 文件中的每次操作标题必须使用 `==【...】==`，例如 `==【L1 Next.js 工程骨架】==`。
- 同一次任务完成多个 Landing 时，在同一 Output 中依次写多个高亮标题；不要合并成含糊的一段。
- 非 Landing 变更使用 `==【Operation YYYY-MM-DD 名称】==`。
- 达到最终形态使用 `==【Blueprint Final 最终形态】==`。
- 在聊天、终端、GitHub、普通 Markdown 渲染器或其他非 Obsidian 上下文中，只写 `【L1 Next.js 工程骨架】`，不带前后 `==`。

## 4. 每次追加的固定结构

```markdown
==【Lx Landing 名称】==

- 时间：YYYY-MM-DD HH:mm（Asia/Shanghai）
- 类型：Code Landing / Documentation / Rule / Fix / Validation
- 状态：verified / failed / blocked / partial
- 依据：[[2.x_对应蓝图]]

### 做了什么

- 按文件与符号列出真实变更，不写计划态内容。

### 为什么这样做

- 说明设计依据、取舍和未采用路径。

### 为后续建立的基础

- 列出可以被下一 Landing 依赖的文件、接口、脚本、保证和证据。

### 验证与证据

- 命令/检查：
- 结果：
- 未执行项及原因：

### 蓝图进度

- 当前完成：Lx
- 已验证：n / total
- blocked/failed：
- 是否达到最终形态：否/是

### 偏差、风险与遗留

- 无则明确写“无”；不得用 TODO 隐藏失败门禁。

### 下一步

- 只写一个当前允许的下一 Landing 或用户决策点。
```

一次任务包含多个 Landing 时，每个 Landing 各用一套固定结构，但文件级公共验证可以在最后增加 `==【本次联合验证】==`，不得重复制造多份 Output 文件。

## 5. 进度计算

- `total` 取蓝图中计划实施的 Landing 数，不把总蓝图和覆盖账本算作代码 Landing。
- 只有完成该 Landing 全部门禁并有证据时才计入 `verified`。
- `partial`、`blocked`、`failed` 均不计入完成数。
- 文档已经写完不等于代码 Landing 已完成；必须分别报告“蓝图文档状态”和“代码实施状态”。
- Output 是事实日志，不反向篡改历史记录。状态变化通过追加新记录说明；必要时更新 frontmatter revision/updated。

## 6. 最终形态触发器

同时满足以下条件才可声明蓝图最终形态已达到：

1. 全部计划 Landing 为 `verified`；
2. 覆盖账本没有未解释的 unmapped、failed 或 blocked；
3. 蓝图全局完成门禁全部通过；
4. 自动、人工、外部平台和回滚证据完整；
5. 没有用范围外后续工作掩盖当前缺口。

满足后必须执行三件事：

1. 在 Output 追加 `==【Blueprint Final 最终形态】==`；
2. 在聊天中不带高亮符号地明确提示：`【蓝图最终形态已达到】`；
3. 输出并保存验收指南。

## 7. 最终验收指南结构

```markdown
### 验收前提
- commit、环境、账号、URL 和测试数据。

### 自动验收
1. 命令；
2. 预期退出码与关键断言；
3. 证据保存位置。

### 人工验收
1. 操作步骤；
2. 可观察结果；
3. 视口、键盘、权限或内容检查。

### 外部交付验收
- CI、Preview/Production、commit 对账、日志和监控。

### 回滚验收
- 回滚目标、操作、恢复后 smoke 和数据检查。

### 验收结论
- 通过 / 有条件通过 / 不通过；
- 已知限制；
- 下一阶段是否获准开始。
```

## 8. 质量门禁

- Output 中只能记录实际发生的操作和实际结果。
- 文件路径、Landing ID、commit、URL、命令退出状态必须可复查；未知项写 `未验证`。
- 不复制秘密、Token、私有内容、完整环境变量或敏感日志。
- Output 文件必须在 frontmatter 具备可点击的 `series_files` 属性，同时具备同系列顶部导航表；两处文件集合和顺序必须一致，并同步 Obsidian 链接审计。
- 任务最终回复必须指出 Output 落位路径和当前蓝图实施进度。
