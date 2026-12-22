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

### 方式一：DSH 插件页 / Agent 工具（推荐）

在 DSH 的 **插件** 页面选择添加插件，填入：

```text
github:caorenmei/my-dsh-plugins#main
```

或通过 `plugin_manager` 工具调用 `install_bundle`，`target` 设为 `github:caorenmei/my-dsh-plugins#main`。

也可以安装本地目录（本地链接方式安装前，先在仓库目录运行一次 `pnpm install` 以准备子依赖）：

```text
D:\Users\caoren\source\repos\my-dsh-plugins
```

### 方式二：命令行 `dsh plugin`

```powershell
dsh plugin --profile <profile名> add github:caorenmei/my-dsh-plugins#main
```

> 对 Desktop 保留的 `desktop` profile 使用 CLI 前，需要先完全退出 DeepSeek Harness 桌面应用。

## 版本策略与更新

本合集采用**跟随上游较新版本**策略：
- `dsh-task-worktree` 使用 SemVer 范围 `^0.5.7`；
- `my-vscode-agent-bridge` 跟随仓库 `main` 分支。

已经安装到 profile 的副本**不会自动**拉取上游更新（对同一个已安装 spec 再调 `install_bundle` 只会返回 `already-installed`，不会升级）。需要更新时：
- 用 CLI 执行 `dsh plugin --profile <profile名> add github:caorenmei/my-dsh-plugins#main`（底层走 `pnpm add`，会重新解析分支与版本范围）；Desktop 的 `desktop` profile 需先退出桌面应用再执行。
- 或者在插件页先移除本合集，再重新通过 `github:caorenmei/my-dsh-plugins#main` 安装。
- 若未来上游某次更新与当前 DSH 版本不兼容，DSH 的兼容性预检会拒绝安装。此时可把本仓库 `package.json` 中的对应依赖改为精确版本号或完整 commit SHA，再提交推送。

## 如何维护这个合集

1. 在 `package.json` 的 `dependencies` 中增删子插件包（包名必须同时出现在 patch 的 `insert` 行里，并且写在该包的 `dependencies` 而不是 `peerDependencies` 中）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名；如需默认配置可加 `config`）。
3. 按语义化版本递增 `package.json` 的 `version`。
4. 提交并推送到 GitHub。
