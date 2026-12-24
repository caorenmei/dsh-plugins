# my-dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `dsh-vscode-connector` | `link:../dsh-vscode-connector` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge`，以 OpenCode 标准引用文本（`@相对路径#L行号`）插入文件与行号引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode` | `link:../dsh-worktree-mode` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `dsh-btw-sidebar` | `github:TianzeLuo/dsh-btw-sidebar#main` | 启用 | Codex 风格 `/btw <问题>`：把当前会话在最后完成轮次处分叉到原生右侧栏继续聊（官方会话 UI 与完整工具能力），不中断也不污染主对话，关闭标签页自动归档；跟随上游 `main` 最新版本 | [dsh-btw-sidebar](https://github.com/TianzeLuo/dsh-btw-sidebar) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

工作树相关行的协作关系：内置 `worktree` 行提供底层 `worktrees` 服务，`worktree-mode` 在其上提供工作位置选择器、首消息分支确认与工作树创建；两者都由本合集同一个 `cordis.patch.yml` 挂载，关闭或移除整个合集时都会随合集一起停用/卸载。

关于 `dsh-btw-sidebar` 的使用前提与边界：需主会话至少有一个**已完成轮次**才能分叉；`/btw` 命令本身不接收附件（打开面板后可在官方输入框中发送附件）。上游声明 `engines.dsh >=0.2.2-rc.3`、Node `>=22.5`（官方验证于 `0.3.0-rc.2`），客户端声明 `dsh.client.platform: "web"`，依赖原生右侧栏与输入触发服务；Desktop 的 `desktop` profile 自带 `dsh-web-app` 与 `sidebar.right.pane.tab` / `sidebar.chat.conversation` 槽位可满足加载条件，但上游标注当前版本尚未在 Windows 复测面板交互，以本机实测为准。

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `dsh-vscode-connector`、`worktree`、`worktree-mode` 和 `dsh-btw-sidebar` 行。如果 profile 里还单独安装并启用了 `dsh-vscode-connector`、`dsh-btw-sidebar` 或 `@caorenmei/dsh-worktree-mode` Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突（如行 `dsh-btw-sidebar` 重复）、HTTP 路由重复注册（如 `/api/dsh-btw-sidebar`）、客户端 bundle 或工具冲突。请先移除独立 Bundle，只保留本合集。
- **插件页形态**：插件页只显示 `my-dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（除本地 `link:` 引用的同级仓库 `dsh-worktree-mode`、`dsh-vscode-connector` 外，通过 `dependencies` 安装外部包），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **本地链接目录要求**：合集通过 `link:../dsh-worktree-mode` 与 `link:../dsh-vscode-connector` 引用同级的 `dsh-worktree-mode` 和 `dsh-vscode-connector` 源码目录，**这几个本地目录都不要移动或删除**。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持本地 link 与 Git 子插件）

由于 `dsh-btw-sidebar` 通过 Git 分支分发、不在 npm registry 上，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。此外 `@caorenmei/dsh-worktree-mode` 与 `dsh-vscode-connector` 均以本地相对 `link:../...` 引用同级目录，因此**推荐本地克隆后用 `link:` 安装本合集**。

前置准备：把 `my-dsh-plugins`、`dsh-worktree-mode` 和 `dsh-vscode-connector` **作为同级目录**放在同一个父目录下（本机当前布局为 `D:\Users\caoren\source\repos\` 下的这三个同级目录），并准备好：

1. 先准备 `dsh-worktree-mode` 的依赖与构建产物 `lib/`（`lib/` 不入库，必须先构建）：

   ```powershell
   cd D:\Users\caoren\source\repos\dsh-worktree-mode
   pnpm install   # prepare 会自动执行 pnpm build 产出 lib/
   ```

2. 再在合集目录 `my-dsh-plugins` 运行一次 `pnpm install`，准备它自己的 `node_modules`：

   ```powershell
   cd D:\Users\caoren\source\repos\my-dsh-plugins
   pnpm install
   ```

   外部子插件是合集仓库的**直接依赖**（`dsh-btw-sidebar` 的 git 依赖和 `link:../...` 本地链接都是直接依赖），不受 `block-exotic-subdeps` 限制；仓库自带的 `pnpm-workspace.yaml` 已设置 `autoInstallPeers: false` 和 `nodeLinker: hoisted`（与 DSH profile 自身配置一致，pnpm 11 从该文件读取），确保不额外下载 `@deepseek-ai/*` peer 包副本。`dsh-vscode-connector` 为纯 JS 无构建步骤，本地修改后无需构建，重载合集即可生效。

3. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中只添加合集一个包的 **`link:` 绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\my-dsh-plugins
   ```

   **不要再单独添加 `@caorenmei/dsh-worktree-mode` 或 `dsh-vscode-connector` 的 `link:` Bundle**，也不要再单独添加 `github:TianzeLuo/dsh-btw-sidebar` 的 Bundle，否则同一插件会被重复挂载。

注意事项：
- 链接安装会引用本地目录，**不要移动或删除这些同级目录**；以后修改合集 `package.json` 的 `dependencies` 或 `cordis.patch.yml` 后，先在合集目录执行 `pnpm install` 更新锁文件与 `node_modules`，再重载本合集（`plugin_manager` 的 `set_plugin` 触发重组即可）。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

```text
github:caorenmei/my-dsh-plugins#main
```

注意：`dsh-btw-sidebar` 的 git 子依赖受 `blockExoticSubdeps` 限制，且本合集引用了相对路径 `link:../dsh-worktree-mode` 和 `link:../dsh-vscode-connector`，因此在 GitHub 直接安装方式下无法解析同级本地目录。除非目标机器把子插件改为 registry/独立可解析地址，否则请使用**方式一（本地目录链接安装）**。

## 版本策略与更新

本合集采用以下版本引用策略：
- `dsh-vscode-connector` 使用本地相对链接 `link:../dsh-vscode-connector`（指向本地源码目录，修改本地代码无需先提交或推送 GitHub，重载合集/该行即可生效）；
- `dsh-btw-sidebar` 使用 `github:TianzeLuo/dsh-btw-sidebar#main` **始终跟踪上游 `main` 分支最新提交**（不锁版本号或 tag）；
- `@caorenmei/dsh-worktree-mode` 使用本地相对链接 `link:../dsh-worktree-mode`（指向本地源码目录，修改并重新执行其 `pnpm build` 后重载合集即可生效）。

### 如何让 `dsh-btw-sidebar` 保持最新

注意 pnpm 的锁文件机制：`package.json` 写的是 `#main` 分支，但 `pnpm-lock.yaml` 会记录当前解析到的具体 commit tarball。因此**普通 `pnpm install` 只会复用锁文件里已固定的 commit，不会自动拉取上游新提交**；要确保拉到最新 `main`，请执行：

```powershell
cd D:\Users\caoren\source\repos\my-dsh-plugins
pnpm update dsh-btw-sidebar    # 或 pnpm run update:btw（package.json 已内置该脚本）
```

该命令会对上游 `main` 重新执行 `git ls-remote` 解析最新 commit，并同时刷新 `node_modules` 与 `pnpm-lock.yaml`（提交合集仓库时建议一并提交更新后的 `pnpm-lock.yaml`）。其他 `github:...#main` git 依赖同理，普通 `pnpm install` 复用锁文件 commit，拉新需用 `pnpm update <包名>`。

### 更新合集与子插件后的生效方法

已经安装到 profile 的副本**不会自动**拉取上游更新或热替换新行。常规更新步骤：
- 对 `my-dsh-plugins` 与 `dsh-worktree-mode` 先 `git pull`（后者修改后跑 `pnpm build` 刷新 `lib/`）；`dsh-vscode-connector` 与 `dsh-worktree-mode` 的本地未提交修改也直接经 `link:` 生效（纯 JS 的 `dsh-vscode-connector` 无需 build）；
- 若 `package.json` 的 `dependencies` 有增删或引用方式变化（如 git 地址改为 `link:`），在本合集目录执行 `pnpm install` 刷新 `node_modules` 与 `pnpm-lock.yaml`（拉 `dsh-btw-sidebar` 最新提交用 `pnpm update dsh-btw-sidebar` 或 `pnpm run update:btw`）；
- 通过插件页重新开关合集（或用 `plugin_manager` 的 `set_plugin` 将对应行 `enabled: true` 触发 profile 重组）让 DSH 重新读取最新的 `cordis.patch.yml` 与子插件路径。注意：对已经安装的相同 `link:` 目标重复调用 `install_bundle` 只会返回 `already-installed` 而**不会重载**；
- `link:` 安装引用的是本仓库目录，更新仓库 `node_modules` 后配合上述重组即可生效，无需在 profile 里单独重装子插件；若涉及新增插件行或客户端模块变更，重组后**刷新页面**（必要时重启 DSH）确保浏览器加载最新客户端 bundle。

## 如何维护这个合集

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名或内置包名；默认停用某子插件可写 `disabled: true`；如需默认配置可加 `config`）。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 更新并提交 `pnpm-lock.yaml`。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
