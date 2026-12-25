# my-dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `@caorenmei/dsh-vscode-connector`（行 id `dsh-vscode-connector`） | `git+https://github.com/caorenmei/dsh-vscode-connector.git#main` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge`，以 OpenCode 格式引用文本（`@路径#L行号`）插入文件与行号引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode` | `git+https://github.com/caorenmei/dsh-worktree-mode.git#main` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `@caorenmei/dsh-workspace-permission`（行 id `workspace-permission`） | `git+https://github.com/caorenmei/dsh-workspace-permission.git#main` | 启用 | 按工作区 `.dsh/permission.json`（Claude Code `permissions` 风格）扩展沙箱权限：`additionalDirectories` 额外可写目录、`allow` 提权命令自动批准一次、`deny`/`ask` 规则（优先级 `deny > ask > allow`），热重载与 `/workspace-permission` 命令 | [dsh-workspace-permission](https://github.com/caorenmei/dsh-workspace-permission) |
| `dsh-btw-sidebar` | `github:TianzeLuo/dsh-btw-sidebar#main` | 启用 | Codex 风格 `/btw <问题>`：把当前会话在最后完成轮次处分叉到原生右侧栏继续聊（官方会话 UI 与完整工具能力），不中断也不污染主对话，关闭标签页自动归档；跟随上游 `main` 最新版本 | [dsh-btw-sidebar](https://github.com/TianzeLuo/dsh-btw-sidebar) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

工作树相关行的协作关系：内置 `worktree` 行提供底层 `worktrees` 服务，`worktree-mode` 在其上提供工作位置选择器、首消息分支确认与工作树创建；两者都由本合集同一个 `cordis.patch.yml` 挂载，关闭或移除整个合集时都会随合集一起停用/卸载。

关于 `@caorenmei/dsh-workspace-permission`（自定义插件，工作区权限规则）：
- **按会话有效工作目录读取** `<workspace>/.dsh/permission.json`（取 `ctx.workingDirectory.get(session)`，与沙箱 `workspaceRoot` 同源，**不是向上查找的 Git 根**；随工作目录移动自动切换）。格式为 `permissions.allow` / `deny` / `ask` / `additionalDirectories`（也兼容顶层直接写这四个字段）。文件不存在时按无规则运行，绝不自动创建。
- **纯钩子挂载，不改官方沙箱行**：`lib/` 零外部 npm 依赖，只做沙箱策略/审批钩子与只读权限文件监听，不替换 `fs` 或 `sandboxPolicy` 服务。内置保护：插件自身绝不写 `permission.json`；Agent 用文件工具修改 `<workspace>/.dsh/permission.json` 一律先弹人工确认且不可被 `allow` 豁免。
- **安装时自动构建**：入口为 `lib/index.js`（`lib/` 不入库），已通过仓库 `package.json` 的 `prepare` 脚本支持 `git+https` 安装时自动编译。
- **常用命令**：`/workspace-permission`（查看当前状态/规则）、`/workspace-permission validate [路径]`（只读校验格式）、`/workspace-permission reload`（立即重新加载并刷新额外目录授权）。

关于 `dsh-btw-sidebar` 的使用前提与边界：需主会话至少有一个**已完成轮次**才能分叉；`/btw` 命令本身不接收附件（打开面板后可在官方输入框中发送附件）。上游声明 `engines.dsh >=0.2.2-rc.3`、Node `>=22.5`（官方验证于 `0.3.0-rc.2`），客户端声明 `dsh.client.platform: "web"`，依赖原生右侧栏与输入触发服务；Desktop 的 `desktop` profile 自带 `dsh-web-app` 与 `sidebar.right.pane.tab` / `sidebar.chat.conversation` 槽位可满足加载条件，但上游标注当前版本尚未在 Windows 复测面板交互，以本机实测为准。

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `dsh-vscode-connector`、`worktree`、`worktree-mode`、`workspace-permission` 和 `dsh-btw-sidebar` 行。如果 profile 里还单独安装并启用了 `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`dsh-btw-sidebar` 或 `@caorenmei/dsh-worktree-mode` Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突（如 `workspace-permission` 或 `dsh-btw-sidebar` 重复）、权限钩子重复裁决、`/workspace-permission` 命令或本地路由重复注册。请先移除独立 Bundle，只保留本合集。
- **插件页形态**：插件页只显示 `my-dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（全部子插件均从 GitHub 通过 `dependencies` 安装），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **GitHub 子依赖与自动构建**：四个外部子插件均通过 GitHub 分支安装（`git+https://...git#main` 或 `github:...#main`），**不使用本地目录 `link:`**。其中 `dsh-worktree-mode` 和 `dsh-workspace-permission` 的 `lib/` 构建产物不入库，通过各自 `package.json` 的 `prepare` 脚本在 `pnpm install` 拉取 git 依赖时自动构建；本仓库 `pnpm-workspace.yaml` 的 `allowBuilds` 按 `包名@git+https://github.com/...git` 键放行这两个仓库的构建（`pnpm` 11 对 git 源码包默认拦截未在 `allowBuilds` 放行的 `prepare`，按包名写不带仓库地址无法匹配非 SemVer 的 tarball `depPath`）。注意 `dsh-worktree-mode` 的 `prepare` 内部会再调用一次 `pnpm install`，因此执行 `pnpm install` 时 **PATH 中需要有可执行的 `pnpm` 命令**（本机若直接用 `node .../pnpm.mjs` 而没有全局 `pnpm`，请先放一个指向该 `pnpm.mjs` 的临时 `pnpm.cmd` 到 PATH 目录，否则会在 `dsh-worktree-mode` 的 git 准备阶段报 `ERR_PNPM_PREPARE_PACKAGE ... 'pnpm' is not recognized`）。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持本地 link 与 Git 子插件）

由于外部子插件（`dsh-btw-sidebar` 以及三个 `@caorenmei` 作用域的自定义插件）均通过 GitHub 分发，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。因此**推荐本地克隆后用 `link:` 安装本合集**（注意：`link:` 只针对合集自身目录，合集内部的子插件仍全部从 GitHub 拉取）。

前置准备：只需把本仓库 `my-dsh-plugins` 克隆到本地（不要求子插件作为同级目录存在），并在合集目录安装好自身 `node_modules` 与锁文件：

1. 在合集目录 `my-dsh-plugins` 执行一次 `pnpm install`：

   ```powershell
   cd D:\Users\caoren\source\repos\my-dsh-plugins
   pnpm install   # 拉取 git 子插件，并按 prepare 自动构建含 lib/ 的包
   ```

   外部子插件是合集仓库的**直接依赖**（git 依赖是直接依赖，不受 `block-exotic-subdeps` 限制），`prepare` 编译需要的 `devDependencies`（`typescript`/`tsdown` 等）由 pnpm 在构建 git 依赖时安装；仓库自带的 `pnpm-workspace.yaml` 已设置 `autoInstallPeers: false` 和 `nodeLinker: hoisted`（与 DSH profile 自身配置一致），避免额外安装宿主 `@deepseek-ai/*` peer 包副本（`dsh-worktree-mode` 自身的普通依赖 `schemastery` 除外，属其运行所需）。

2. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中只添加合集一个包的 **`link:` 绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\my-dsh-plugins
   ```

   **不要再单独添加这四个子插件（`@caorenmei/dsh-vscode-connector`、`dsh-btw-sidebar`、`@caorenmei/dsh-worktree-mode`、`@caorenmei/dsh-workspace-permission`）各自的 GitHub 或本地 Bundle**，否则同一插件会被重复挂载。

注意事项：
- 合集通过 `link:` 链接到 profile，因此**不要移动或删除 `my-dsh-plugins` 目录本身**（子插件从 GitHub 安装到合集自己的 `node_modules`，不依赖本地同级子仓库目录）；修改合集 `package.json` 的 `dependencies` 或 `cordis.patch.yml` 后，先在合集目录执行 `pnpm install` 更新锁文件与 `node_modules`，再重载本合集。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

```text
github:caorenmei/my-dsh-plugins#main
```

注意：所有子插件都是 git 子依赖，直接从 GitHub 把本合集作为 `github:...` 子依赖安装会受 pnpm 11 `blockExoticSubdeps` 限制（以及远端构建脚本审批策略限制）。因此请使用**方式一（本地目录链接安装）**。

## 版本策略与更新

本合集采用以下版本引用策略：
- `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-worktree-mode`、`@caorenmei/dsh-workspace-permission` 均使用 `git+https://github.com/caorenmei/<repo>.git#main` 跟踪各自 GitHub 仓库的 **`main` 分支**（提交并推送到子仓库 `main` 后，在合集目录拉取更新；其中 `@caorenmei/dsh-vscode-connector` 对应仓库 `caorenmei/dsh-vscode-connector`）；
- `dsh-btw-sidebar` 使用 `github:TianzeLuo/dsh-btw-sidebar#main` **始终跟踪上游 `main` 分支最新提交**（不锁版本号或 tag）；

### 如何拉取 GitHub 子插件的最新 `main`

注意 pnpm 的锁文件机制：`package.json` 写的是 `#main` 分支，但 `pnpm-lock.yaml` 会记录当前解析到的具体 commit。因此**普通 `pnpm install` 只会复用锁文件里已固定的 commit，不会自动拉取上游新提交**；要确保拉到最新 `main`，请执行：

```powershell
cd D:\Users\caoren\source\repos\my-dsh-plugins
pnpm run update:btw       # 更新 dsh-btw-sidebar
pnpm run update:custom    # 一次更新三个自定义插件（dsh-vscode-connector / workspace-permission / worktree-mode）
# 也可单独更新某一个：pnpm update @caorenmei/dsh-workspace-permission
```

`pnpm update <包名>` 会对上游 `main` 重新执行 `git ls-remote` 解析最新 commit（含 `lib/` 的包会重新执行 `prepare` 编译），并同时刷新 `node_modules` 与 `pnpm-lock.yaml`（提交合集仓库时建议一并提交更新后的 `pnpm-lock.yaml`）。若 `git` 直连 GitHub 超时/重置，可在当前 PowerShell 临时设置 `HTTPS_PROXY` / `GIT_CONFIG` 代理后再运行 `pnpm update`。

### 更新合集与子插件后的生效方法

已经安装到 profile 的副本**不会自动**拉取上游更新或热替换新行。常规更新步骤：
- 先把子插件源码改动 commit 并推送到各自 GitHub 仓库的 `main`（合集用的是 `git+https` 依赖，不会读取本地子仓库未提交代码）；
- 在本合集目录执行 `pnpm run update:custom` 或 `pnpm run update:btw` 刷新 `node_modules` 与 `pnpm-lock.yaml`；
- 通过插件页重新开关合集（或用 `plugin_manager` 的 `set_plugin` 将对应行 `enabled: true` 触发 profile 重组）让 DSH 重新读取最新的 `cordis.patch.yml` 与子插件路径。注意：对已经安装的相同 `link:` 目标重复调用 `install_bundle` 只会返回 `already-installed` 而**不会重载**；
- `link:` 安装引用的是本仓库目录，更新仓库 `node_modules` 后配合上述重组即可生效，无需在 profile 里单独重装子插件；若涉及新增插件行或客户端模块变更，重组后**刷新页面**（必要时重启 DSH）确保浏览器加载最新客户端 bundle。

## 如何维护这个合集

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名或内置包名；默认停用某子插件可写 `disabled: true`；如需默认配置可加 `config`）。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 更新并提交 `pnpm-lock.yaml`。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
