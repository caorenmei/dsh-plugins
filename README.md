# my-dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并加载下面列出的所有子插件，不需要逐个安装。

## 包含的插件

| 插件包 | 依赖声明 | 说明 | 来源 |
| --- | --- | --- | --- |
| `my-vscode-agent-bridge` | `github:caorenmei/vscode-opencode-bridge#main&path:/dsh-plugin` | Agent Bridge 宿主与浏览器桥接 | [vscode-opencode-bridge](https://github.com/caorenmei/vscode-opencode-bridge/tree/main/dsh-plugin) |
| `dsh-task-worktree` | `^0.5.7` | 任务级 Git worktree 隔离与侧边栏面板 | [dsh-task-worktree](https://github.com/Letter2025/dsh-task-worktree) |

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` / peer 依赖检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `my-vscode-agent-bridge` 和 `dsh-task-worktree` 两行。如果 profile 里还单独安装并启用了这两个 Bundle，同一插件会被挂载两次，导致 HTTP 路由重复注册或工具冲突。请先移除这两个独立 Bundle，再安装本合集。
- **插件页形态**：插件页只显示 `my-dsh-plugins` 一个合集 Bundle，展开可看到两个插件行；不再有两个独立的 Bundle 条目。关闭或移除合集将同时停用或移除这两个插件。
- **不包含的内容**：不包含 DSH 内置组合包（如 `dsh-base`、`dsh-web-app` 等），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **网络要求**：安装目标机器需要能访问 npm registry 以及 GitHub（`github.com` / `codeload.github.com`）。合集本身只声明依赖引用，不内嵌第三方插件源码。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持 Git 子插件）

由于 `my-vscode-agent-bridge` 通过 Git 分支分发、不在 npm registry 上，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。推荐改用本地目录链接安装：

1. 将本仓库克隆到本地（或直接使用已有本地仓库），本机当前位置为 `D:\Users\caoren\source\repos\my-dsh-plugins`。
2. 在该目录运行一次 `pnpm install`，准备它自己的 `node_modules`：

   ```powershell
   cd D:\Users\caoren\source\repos\my-dsh-plugins
   pnpm install
   ```

   这里的两个子插件是仓库的**直接依赖**，不受 `block-exotic-subdeps` 子依赖限制；仓库自带的 `pnpm-workspace.yaml` 已设置 `autoInstallPeers: false` 和 `nodeLinker: hoisted`（与 DSH profile 自身配置一致，pnpm 11 从该文件读取这两项），确保不会额外下载 `@deepseek-ai/*` peer 包副本，运行时由 DSH 宿主提供核心模块。

3. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中填入 **`link:` 加绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\my-dsh-plugins
   ```

注意事项：
- 链接安装会引用本地目录，**不要移动或删除该目录**；以后修改 `package.json` 的 `dependencies` 后，需要在该目录重新执行 `pnpm install` 并让 profile 重新加载（无 HMR 时需重启）。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

以下地址仅在目标 profile 的 pnpm 允许 git 间接依赖（例如显式关闭 `blockExoticSubdeps`）或未来两个子插件都改为 npm registry 包时才可直接安装：

```text
github:caorenmei/my-dsh-plugins#main
```

不建议仅为安装本合集全局关闭 pnpm 的 `blockExoticSubdeps` 安全策略。

## 版本策略与更新

本合集采用**跟随上游较新版本**策略：
- `dsh-task-worktree` 使用 SemVer 范围 `^0.5.7`；
- `my-vscode-agent-bridge` 跟随仓库 `main` 分支。

已经安装到 profile 的副本**不会自动**拉取上游更新。采用方式一（本地链接安装）时，更新子插件的方法：
- 在本仓库目录执行 `pnpm update dsh-task-worktree my-vscode-agent-bridge`（或先 `git pull` 更新合集自身后再执行 `pnpm install` / `pnpm update`），让 `node_modules` 中的子插件刷新到新的 `main` 提交或 `^0.5.7` 版本。
- 如果合集自身的文件（如 `cordis.patch.yml`、`package.json`）也变了，DSH 会在下次 profile 重载时重新读取本地链接目录；必要时在插件页重新开关合集或重启 Host。
- 若未来上游某次更新与当前 DSH 版本不兼容，DSH 的兼容性预检会拒绝安装。此时可把本仓库 `package.json` 中的对应依赖改为精确版本号或完整 commit SHA，再提交推送。

## 如何维护这个合集

1. 在 `package.json` 的 `dependencies` 中增删子插件包（包名必须同时出现在 patch 的 `insert` 行里，并且写在该包的 `dependencies` 而不是 `peerDependencies` 中）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名；如需默认配置可加 `config`）。
3. 按语义化版本递增 `package.json` 的 `version`。
4. 提交并推送到 GitHub。
