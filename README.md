# my-dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `my-vscode-agent-bridge` | `github:caorenmei/vscode-opencode-bridge#main&path:/dsh-plugin` | 启用 | Agent Bridge 宿主与浏览器桥接 | [vscode-opencode-bridge](https://github.com/caorenmei/vscode-opencode-bridge/tree/main/dsh-plugin) |
| `@caorenmei/dsh-worktree-mode` | `link:../dsh-worktree-mode` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `dsh-task-worktree` | `^0.5.7` | **停用（默认）** | 第三方任务级 Git worktree 插件；随合集一并安装，默认关闭以避免与 `worktree-mode` 的选择器和首消息钩子竞争，可在插件页手动切换 | [dsh-task-worktree](https://github.com/Letter2025/dsh-task-worktree) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

关于 `dsh-task-worktree` 与 `worktree-mode` 切换：两个行都由本合集同一个 `cordis.patch.yml` 挂载，**默认 `worktree-mode` 开启、`dsh-task-worktree` 停用**。如需改用第三方 `dsh-task-worktree`，请在 DSH「插件」页先停用 `worktree-mode` 行，再手动启用 `dsh-task-worktree` 行（不要同时开启两行，否则工作位置选择与首消息处理会互相干扰）。关闭或移除整个合集时两者都会随合集一起停用/卸载。

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `my-vscode-agent-bridge`、`dsh-task-worktree`、`worktree` 和 `worktree-mode` 行。如果 profile 里还单独安装并启用了 `dsh-task-worktree`、`my-vscode-agent-bridge` 或 `@caorenmei/dsh-worktree-mode` Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突、HTTP 路由重复注册或工具冲突。请先移除独立 Bundle，只保留本合集。
- **插件页形态**：插件页只显示 `my-dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（除本地 `link:` 引用的同级仓库 `dsh-worktree-mode` 外，通过 `dependencies` 安装外部包），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **本地链接目录要求**：合集通过 `link:../dsh-worktree-mode` 引用同级的 `dsh-worktree-mode` 源码目录，**两个本地目录都不要移动或删除**。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持本地 link 与 Git 子插件）

由于 `my-vscode-agent-bridge` 通过 Git 分支分发、不在 npm registry 上，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。此外 `@caorenmei/dsh-worktree-mode` 以本地相对 `link:../dsh-worktree-mode` 引用，因此**推荐本地克隆后用 `link:` 安装本合集**。

前置准备：把 `my-dsh-plugins` 和 `dsh-worktree-mode` **作为同级目录**克隆到同一个父目录下（本机当前布局为 `D:\Users\caoren\source\repos\my-dsh-plugins` 与 `D:\Users\caoren\source\repos\dsh-worktree-mode`），并分别安装/构建好：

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

   外部子插件是合集仓库的**直接依赖**（`my-vscode-agent-bridge` 的 git 依赖和 `link:../dsh-worktree-mode` 都是直接依赖），不受 `block-exotic-subdeps` 限制；仓库自带的 `pnpm-workspace.yaml` 已设置 `autoInstallPeers: false` 和 `nodeLinker: hoisted`（与 DSH profile 自身配置一致，pnpm 11 从该文件读取），确保不额外下载 `@deepseek-ai/*` peer 包副本。

3. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中只添加合集一个包的 **`link:` 绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\my-dsh-plugins
   ```

   **不要再单独添加 `dsh-worktree-mode` 或 `dsh-task-worktree` 的 `link:` Bundle**，否则同一插件会被重复挂载。

注意事项：
- 链接安装会引用本地目录，**不要移动或删除这两个目录**；以后修改合集 `package.json` 的 `dependencies` 或 `cordis.patch.yml` 后，先在合集目录执行 `pnpm install` 更新锁文件与 `node_modules`，再通过插件页重新安装/重载本合集。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

```text
github:caorenmei/my-dsh-plugins#main
```

注意：除 `my-vscode-agent-bridge` 的 git 子依赖受 `blockExoticSubdeps` 限制外，本合集还引用了相对路径 `link:../dsh-worktree-mode`，因此在 GitHub 直接安装方式下同样无法解析同级本地目录。除非目标机器把子插件改为 registry/独立可解析地址，否则请使用**方式一（本地目录链接安装）**。

## 版本策略与更新

本合集采用以下版本引用策略：
- `dsh-task-worktree` 使用 npm SemVer 范围 `^0.5.7`；
- `my-vscode-agent-bridge` 跟随仓库 `main` 分支；
- `@caorenmei/dsh-worktree-mode` 使用本地相对链接 `link:../dsh-worktree-mode`（指向本地源码目录，修改并重新执行其 `pnpm build` 后重载合集即可生效）。

已经安装到 profile 的副本**不会自动**拉取上游更新。更新方法：
- 对 `my-dsh-plugins` 与 `dsh-worktree-mode` 先 `git pull`（后者修改后跑 `pnpm build` 刷新 `lib/`）；
- 在本合集目录执行 `pnpm install`（或 `pnpm update dsh-task-worktree my-vscode-agent-bridge`），刷新 `node_modules` 与 `pnpm-lock.yaml`；
- 通过插件页重新开关合集（或使用 `plugin_manager` 重新安装合集）让 DSH 重新读取最新的 `cordis.patch.yml` 与子插件路径。

## 如何维护这个合集

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名或内置包名；默认停用某子插件可写 `disabled: true`；如需默认配置可加 `config`）。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 更新并提交 `pnpm-lock.yaml`。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
