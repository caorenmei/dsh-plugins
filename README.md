# my-dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `dsh-vscode-connector` | `github:caorenmei/dsh-vscode-connector#main` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge` 并以原生 chip 插入文件引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode` | `link:../dsh-worktree-mode` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `dsh-btw-sidebar` | `github:TianzeLuo/dsh-btw-sidebar#main` | 启用 | Codex 风格 `/btw <问题>`：把当前会话在最后完成轮次处分叉到原生右侧栏继续聊（官方会话 UI 与完整工具能力），不中断也不污染主对话，关闭标签页自动归档；跟随上游 `main` 最新版本 | [dsh-btw-sidebar](https://github.com/TianzeLuo/dsh-btw-sidebar) |
| `dsh-memory-palace`（行 id `memory-palace`） | `github:lovezi0/dsh-memory-palace#main` | 启用 | 跨会话持久化的人类可读 Markdown 记忆：用户级/项目级 `MEMORY.md` 与 `rules/` 规则注入、`memory_*` 读写/删除/重整工具、`/memory_reorganize` 会话命令、记忆子代理与设置页「记忆」面板 | [dsh-memory-palace](https://github.com/lovezi0/dsh-memory-palace) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

工作树相关行的协作关系：内置 `worktree` 行提供底层 `worktrees` 服务，`worktree-mode` 在其上提供工作位置选择器、首消息分支确认与工作树创建；两者都由本合集同一个 `cordis.patch.yml` 挂载，关闭或移除整个合集时都会随合集一起停用/卸载。

关于 `dsh-btw-sidebar` 的使用前提与边界：需主会话至少有一个**已完成轮次**才能分叉；`/btw` 命令本身不接收附件（打开面板后可在官方输入框中发送附件）。上游声明 `engines.dsh >=0.2.2-rc.3`、Node `>=22.5`（官方验证于 `0.3.0-rc.2`），客户端声明 `dsh.client.platform: "web"`，依赖原生右侧栏与输入触发服务；Desktop 的 `desktop` profile 自带 `dsh-web-app` 与 `sidebar.right.pane.tab` / `sidebar.chat.conversation` 槽位可满足加载条件，但上游标注当前版本尚未在 Windows 复测面板交互，以本机实测为准。

关于 `dsh-memory-palace`（记忆宫殿）：
- **包名与行 id 不同**：包名是 `dsh-memory-palace`，入口导出的 Cordis `name` 是 `memory-palace`，因此 `cordis.patch.yml` 行必须写 `id: memory-palace`、`name: dsh-memory-palace`（与上游官方 patch 一致）。本合集不传 `config` 覆盖，配置全部由上游 `Config` schema 填默认值，用户在 **设置 → 记忆** 面板中的修改（字段均为 `.volatile()`）会即时生效，不会被 bundle 层覆盖。
- **会读写工作区外的文件**：默认在用户主目录 `~/.deepseek-harness/`（本机即 `C:\Users\<你>\.deepseek-harness\`）读写 `MEMORY.md` 与 `rules/`；项目内读写 `.deepseek-harness/`（`MEMORY.md`、`rules/`、`memory/<日期>.md` 日志），若项目已有 `.workbuddy/memory/` 或 `.codebuddy/memory/` 会桥接读写对应目录（可在设置中关闭桥接）。停用或卸载插件**不会删除**已写入磁盘的 Markdown 记忆文件。
- **每日工作日志默认开启**：`dailyLogEnabled` 默认为 `true`，每轮结束会调用记忆子代理整理今日日志（会产生额外模型调用与 token 消耗）。上游 README 建议在重度使用场景下关闭每日工作日志（设置 → 记忆 → 关闭「每日工作日志」，对应 `dailyLogEnabled: false`），保留主 AI 主动维护 `MEMORY.md`。默认 `silentPresets` 为 `["minimal"]`（极简模式下整体静默）。
- **版本与兼容性**：当前上游 `main` 为 `1.9.0-alpha.1`（对应 tag `v1.9.0-alpha.1`；注意 npm 上 `latest` 标签仍是 `1.8.7`，`1.9.0-alpha.1` 在 `alpha` 标签下），新增 `rules/` 规则系统并将旧「自定义指令」迁移为规则。其 `engines.dsh` 为 `^0.2.1-rc.5 || ^0.3.0-rc.1`，DSH 宿主兼容性检查开启 `includePrerelease`，当前 `0.3.0-rc.4` 判定满足。
- **为什么合集声明了 `@deepseek-ai/dsh-llm` / `@deepseek-ai/dsh-tools` 的 `peerDependencies`**：上游代码从 `@deepseek-ai/dsh-llm` 和 `@deepseek-ai/dsh-tools` 导入运行时函数，但只把 `@deepseek-ai/schemastery` 写进了 `peerDependencies`，其余两个放在上游 `devDependencies`（git 安装时不会安装）。在 `link:` 合集内，DSH 对链接目录下插件模块的运行时解析（`routeLinked`）按**祖先包 `peerDependencies` 声明**把依赖拦截到 DSH 安装目录自带的副本；因此在合集 `package.json` 声明这两个 `peerDependencies`（配合 `autoInstallPeers: false`，**不会从 npm 下载第二份副本**），使其与上游的 `schemastery` 一起全部解析到 DSH 宿主自带实例，避免模块缺失报错或双份模块实例。这两个包是宿主服务/契约包，故按 `worktree` 内置行同理**不写入 `dependencies`**。
  - 因此在本合集目录执行 `pnpm install` 时会看到 `[WARN] Issues with peer dependencies found`（`pnpm peers check` 报 `missing peer @deepseek-ai/schemastery` 并以退出码 1 结束），这是**刻意保留的预期提示**——宿主包由 DSH 运行时提供，**不要**为了消除警告去 `pnpm add` 安装它们。

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `dsh-vscode-connector`、`worktree`、`worktree-mode`、`dsh-btw-sidebar` 和 `memory-palace` 行。如果 profile 里还单独安装并启用了 `dsh-vscode-connector`、`dsh-btw-sidebar`、`dsh-memory-palace` 或 `@caorenmei/dsh-worktree-mode` Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突（如行 `dsh-btw-sidebar` 或 `memory-palace` 重复）、HTTP 路由重复注册（如 `/api/dsh-btw-sidebar` 或记忆设置路由）、`memory_*` 工具/设置节（`memory-palace`）重复注册或记忆重复注入。请先移除独立 Bundle，只保留本合集。
- **插件页形态**：插件页只显示 `my-dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（除本地 `link:` 引用的同级仓库 `dsh-worktree-mode` 外，通过 `dependencies` 安装外部包），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **本地链接目录要求**：合集通过 `link:../dsh-worktree-mode` 引用同级的 `dsh-worktree-mode` 源码目录，**两个本地目录都不要移动或删除**。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持本地 link 与 Git 子插件）

由于 `dsh-vscode-connector` 通过 Git 分支分发、不在 npm registry 上，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。此外 `@caorenmei/dsh-worktree-mode` 以本地相对 `link:../dsh-worktree-mode` 引用，因此**推荐本地克隆后用 `link:` 安装本合集**。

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

   外部子插件是合集仓库的**直接依赖**（`dsh-vscode-connector` 的 git 依赖和 `link:../dsh-worktree-mode` 都是直接依赖），不受 `block-exotic-subdeps` 限制；仓库自带的 `pnpm-workspace.yaml` 已设置 `autoInstallPeers: false` 和 `nodeLinker: hoisted`（与 DSH profile 自身配置一致，pnpm 11 从该文件读取），确保不额外下载 `@deepseek-ai/*` peer 包副本。

3. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中只添加合集一个包的 **`link:` 绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\my-dsh-plugins
   ```

   **不要再单独添加 `@caorenmei/dsh-worktree-mode` 的 `link:` Bundle**，也不要再单独添加 `github:TianzeLuo/dsh-btw-sidebar`、`github:lovezi0/dsh-memory-palace` 或 `dsh-vscode-connector` 的 Bundle，否则同一插件会被重复挂载。

注意事项：
- 链接安装会引用本地目录，**不要移动或删除这两个目录**；以后修改合集 `package.json` 的 `dependencies` 或 `cordis.patch.yml` 后，先在合集目录执行 `pnpm install` 更新锁文件与 `node_modules`，再通过插件页重新安装/重载本合集。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

```text
github:caorenmei/my-dsh-plugins#main
```

注意：除 `dsh-vscode-connector`、`dsh-btw-sidebar` 与 `dsh-memory-palace` 的 git 子依赖受 `blockExoticSubdeps` 限制外，本合集还引用了相对路径 `link:../dsh-worktree-mode`，因此在 GitHub 直接安装方式下同样无法解析同级本地目录。除非目标机器把子插件改为 registry/独立可解析地址，否则请使用**方式一（本地目录链接安装）**。

## 版本策略与更新

本合集采用以下版本引用策略：
- `dsh-vscode-connector` 跟随仓库 `main` 分支；
- `dsh-btw-sidebar` 使用 `github:TianzeLuo/dsh-btw-sidebar#main` **始终跟踪上游 `main` 分支最新提交**（不锁版本号或 tag）；
- `dsh-memory-palace` 使用 `github:lovezi0/dsh-memory-palace#main` 跟随上游 `main` 分支（拉取最新提交用 `pnpm update dsh-memory-palace`）；
- `@caorenmei/dsh-worktree-mode` 使用本地相对链接 `link:../dsh-worktree-mode`（指向本地源码目录，修改并重新执行其 `pnpm build` 后重载合集即可生效）。

### 如何让 `dsh-btw-sidebar` 保持最新

注意 pnpm 的锁文件机制：`package.json` 写的是 `#main` 分支，但 `pnpm-lock.yaml` 会记录当前解析到的具体 commit tarball。因此**普通 `pnpm install` 只会复用锁文件里已固定的 commit，不会自动拉取上游新提交**；要确保拉到最新 `main`，请执行：

```powershell
cd D:\Users\caoren\source\repos\my-dsh-plugins
pnpm update dsh-btw-sidebar    # 或 pnpm run update:btw（package.json 已内置该脚本）
```

该命令会对上游 `main` 重新执行 `git ls-remote` 解析最新 commit，并同时刷新 `node_modules` 与 `pnpm-lock.yaml`（提交合集仓库时建议一并提交更新后的 `pnpm-lock.yaml`）。`dsh-memory-palace` 等其他 `github:...#main` git 依赖同理，普通 `pnpm install` 复用锁文件 commit，拉新需用 `pnpm update <包名>`。

### 更新合集与子插件后的生效方法

已经安装到 profile 的副本**不会自动**拉取上游更新或热替换新行。常规更新步骤：
- 对 `my-dsh-plugins` 与 `dsh-worktree-mode` 先 `git pull`（后者修改后跑 `pnpm build` 刷新 `lib/`）；
- 在本合集目录执行 `pnpm install`（更新 git 分支子插件用 `pnpm update dsh-vscode-connector` / `pnpm update dsh-btw-sidebar` / `pnpm update dsh-memory-palace`），刷新 `node_modules` 与 `pnpm-lock.yaml`；
- 通过插件页重新开关合集（或用 `plugin_manager` 的 `set_plugin` 将对应行 `enabled: true` 触发 profile 重组）让 DSH 重新读取最新的 `cordis.patch.yml` 与子插件路径。注意：对已经安装的相同 `link:` 目标重复调用 `install_bundle` 只会返回 `already-installed` 而**不会重载**；
- `link:` 安装引用的是本仓库目录，更新仓库 `node_modules` 后配合上述重组即可生效，无需在 profile 里单独重装子插件；若涉及新增插件行或客户端模块变更，重组后**刷新页面**（必要时重启 DSH）确保浏览器加载最新客户端 bundle。

## 如何维护这个合集

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。子插件运行时依赖的宿主契约包（如 `@deepseek-ai/dsh-llm`、`@deepseek-ai/dsh-tools`）如需在 `link:` 下拦截到宿主副本，只在合集 `peerDependencies` 中声明（`autoInstallPeers: false` 下不会下载副本），不要写进 `dependencies`。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一，`name` 写子插件包名或内置包名；默认停用某子插件可写 `disabled: true`；如需默认配置可加 `config`）。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 更新并提交 `pnpm-lock.yaml`。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
