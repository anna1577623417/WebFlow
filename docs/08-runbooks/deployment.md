# GitHub CI 与 Vercel Preview 交付手册

状态：本地交付配置已落位；外部 GitHub/Vercel 尚未授权和连接  
Landing：L5 / M0  
最后更新：2026-08-07（Asia/Shanghai）

## 1. 目的与边界

本手册把一个已经通过本地门禁的 commit 连接到 GitHub Actions 和 Vercel Preview，并留下可以复查的 CI、部署身份、smoke 与恢复证据。

当前事实：本地分支是 `main`，没有 Git remote，没有 GitHub CLI 或 Vercel CLI 的既有项目连接。执行外部步骤前，必须由仓库所有者明确给出 GitHub owner/repository、可见性、Vercel team/project，并确认由谁执行 push 和 import。

本手册不授权创建或删除外部资源，不授权 Production 部署、正式域名、数据库、认证、第三方秘密或生产数据。

## 2. 本地交付门禁

从仓库根目录执行：

```powershell
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm verify
pnpm exec playwright install chromium
pnpm test:e2e:local
git diff --check
git status --short
```

只有全部通过且工作树符合预期时，才允许连接外部仓库。`playwright-report/` 与 `test-results/` 是可再生产物，不提交 Git。

## 3. GitHub 仓库与 CI 通电

### 3.1 授权前确认

记录但不要在文件中写入 Token：

| 项目 | 操作者填写 |
|---|---|
| GitHub owner/repository | 待授权 |
| 可见性 | 待授权 |
| 默认/受保护分支 | `main`，待外部确认 |
| 首次 push 操作者 | 待授权 |
| Vercel team/project | 待授权 |

### 3.2 仓库连接

由获授权操作者在 GitHub 创建空仓库。不要让平台生成 README、license 或 `.gitignore`，以免制造无意义历史分叉。随后按 GitHub 给出的目标 URL，在本地确认准确 owner/repository 后添加 `origin` 并推送 `main`。

首次 push 后，在 GitHub 的 Actions 页面确认 `CI` workflow 启动。它应有两个顺序 job：

1. `Quality gate`：frozen install 后执行 `pnpm verify`；
2. `Browser acceptance`：只在 quality 通过后执行 Chromium Playwright，失败时保留 7 天诊断产物。

workflow 只有 `contents: read` 权限，不使用 secrets，不自动修复代码，不自动 push，也不部署 Production。M0 故意不启用依赖缓存，减少隐藏状态和 fork PR 的供应链面；安装结果完全由 lockfile 决定。

### 3.3 CI 正负向证据

先保留一次正常全绿 run。随后在 disposable branch/PR 分三次制造并恢复故障，每类故障必须拥有独立红色 run：

1. lint：增加一个明确的未定义 JSX 标识符；
2. type：增加一个可稳定触发 `TS2322` 的类型赋值；
3. test：临时反转一个 Vitest 断言。

每次都只提交该探针，记录 commit、Actions run URL、失败 job/step，然后立即恢复。最终 PR 必须重新全绿；不得把探针合并到 `main`，不得使用同一个错误冒充三类证据。

完成后再启用 `main` 分支保护：至少要求 `Quality gate` 与 `Browser acceptance` 成功，并禁止绕过必需检查。具体设置名称以首次真实 run 暴露的 check 名称为准。

## 4. Vercel Preview 通电

### 4.1 Git 集成设置

由获授权操作者在 Vercel Dashboard 选择 New Project 并导入同一 GitHub 仓库：

| 设置 | M0 值 |
|---|---|
| Framework Preset | Next.js（平台检测结果需复核） |
| Root Directory | `.` |
| Production Branch | `main` |
| Install Command | 使用项目默认 pnpm/frozen lockfile 识别；若平台未 frozen 安装则停止并记录，不静默放宽 |
| Build Command | `pnpm build` 或平台识别出的等价命令 |
| Output Directory | Next.js 默认；不手填静态输出目录 |
| Preview secrets | 无 |

确认 Vercel 的系统环境变量可供构建使用，使 `VERCEL_GIT_COMMIT_SHA` 进入应用 build-info。若 Preview 显示 `development`，视为 commit 对账失败；先检查 Git 集成、系统变量开关和部署日志，不在代码中伪造 SHA。

为避免本阶段未经授权形成 Production 发布，第一次 import/deploy 前必须再次确认平台是否会把 `main` 当作 Production Branch。若用户只授权 Preview，应在平台侧采用经批准的非 production 分支策略，不得直接点击 Production promote。

### 4.2 Preview smoke 与 commit 对账

取得 commit 专属 Preview URL 和该部署的完整 Git SHA 后，在 PowerShell 运行：

```powershell
$previewBaseUrl = 'https://replace-with-commit-preview-url.vercel.app'
$deploymentCommit = 'replace-with-full-git-sha'
$unknownPath = '/m0-smoke-not-found-7f0f0b'

$homeResponse = Invoke-WebRequest -Uri "$previewBaseUrl/" -UseBasicParsing
$missingResponse = Invoke-WebRequest -Uri "$previewBaseUrl$unknownPath" -SkipHttpErrorCheck -UseBasicParsing
$healthResponse = Invoke-WebRequest -Uri "$previewBaseUrl/api/health" -UseBasicParsing
$healthBody = $healthResponse.Content | ConvertFrom-Json
$expectedShortCommit = $deploymentCommit.Substring(0, [Math]::Min(12, $deploymentCommit.Length))

[pscustomobject]@{
  HomeStatus = $homeResponse.StatusCode
  MissingStatus = $missingResponse.StatusCode
  HealthStatus = $healthResponse.StatusCode
  HealthKeys = (($healthBody.psobject.Properties.Name | Sort-Object) -join ',')
  HealthVersion = $healthBody.version
  HealthCommit = $healthBody.commit
  ExpectedCommit = $expectedShortCommit
  CommitMatches = ($healthBody.commit -eq $expectedShortCommit)
}
```

验收结果必须为：首页 `200`、未知路径 `404`、health `200`、字段严格为 `commit,status,version`、`status=ok`、`CommitMatches=True`。再用浏览器在 360px 和 1440px 检查根页、404 恢复链接、Footer 版本/commit、键盘首焦点 SkipLink 和水平溢出。

如 Preview 启用了访问保护，smoke 必须由有权访问的操作者在受控会话执行；不得把绕过令牌写入仓库、Output 或截图。

## 5. Preview 恢复与未来 Production 回滚

### Preview 恢复

每个 commit Preview 是不可变的验收目标。新的 Preview 失败时：

1. 停止合并，不删除失败 deployment；
2. 打开“上一成功 commit 专属 Preview URL”确认仍可访问；
3. 回退或修复 Git commit，推送后生成新的 Preview；
4. 对新的 Preview 重跑完全相同的 smoke；
5. 记录失败 deployment、上一成功 deployment、新恢复 deployment 与各自 commit。

不要把 Preview 恢复称为 Vercel Instant Rollback。大多数从未承载 Production 域名的 Preview 不具备 Instant Rollback 资格。

### 未来 Production 回滚

M0 不执行 Production。未来单独授权 Production 后，Vercel Instant Rollback 只用于曾经承载 Production 域名且符合平台资格的 deployment；回滚后仍要重跑 smoke，并注意旧构建不会自动吸收后来修改的环境变量。Hobby 计划通常只能回到紧邻的上一 Production deployment，平台能力与按钮必须在当次操作前重新核验。

不要为了“清理”而删除 deployment：删除会破坏 PR 链接和未来恢复证据。外部项目或 deployment 的删除必须另行确认。

## 6. 证据记录

不得用“已配置”代替真实运行。把以下非敏感事实写入 M0 Output：

| 证据 | 状态/值 |
|---|---|
| L5 本地 commit | 待本地 Landing commit |
| clean-clone frozen install / verify / E2E | 待本地演练 |
| 正向 Actions run URL + commit | blocked：等待 GitHub 授权 |
| lint/type/test 三个失败 run URL | blocked：等待 GitHub 授权 |
| 恢复后的全绿 run URL | blocked：等待 GitHub 授权 |
| commit Preview URL / deployment ID / commit | blocked：等待 Vercel 授权 |
| Preview smoke 与 360/1440 检查 | blocked：等待 Preview |
| 上一成功 Preview 恢复演练 | blocked：至少需要两个 Preview |

外部证据齐全前，L5 与 M0 状态必须保持 `blocked` 或 `in-progress`，不能标记为 `verified`/`complete`。

## 7. 参考依据

- GitHub Actions：checkout、setup-node、upload-artifact 均以完整 commit SHA 固定；注释保留核验过的上游 tag。
- Vercel Git 集成：<https://vercel.com/docs/git>
- Vercel GitHub 集成与 commit metadata：<https://vercel.com/docs/git/vercel-for-github>
- Vercel 环境与 Preview：<https://vercel.com/docs/deployments/environments>
- Vercel Instant Rollback：<https://vercel.com/docs/instant-rollback>
