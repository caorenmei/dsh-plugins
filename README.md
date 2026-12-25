# dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `@caorenmei/dsh-vscode-connector`（行 id `dsh-vscode-connector`） | `github:caorenmei/dsh-vscode-connector#main` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge`，以 OpenCode 格式引用文本（`@路径#L行号`）插入文件与行号引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode`（行 id `worktree-mode`） | `github:caorenmei/dsh-worktree-mode#main` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `@caorenmei/dsh-workspace-permission`（行 id `workspace-permission`） | `github:caorenmei/dsh-workspace-permission#main` | 启用 | 按工作区 `.dsh/permission.json`（Claude Code `permissions` 风格）扩展沙箱权限：`additionalDirectories` 额外可写目录、子进程直接提权（`allow` 命令命中时按 `allowTargetMode` 运行）/自动批准、`deny`/`ask` 规则（优先级 `deny > ask > allow`），热重载与 `/workspace-permission` 命令 | [dsh-workspace-permission](https://github.com/caorenmei/dsh-workspace-permission) |
| `@chromoany/dsh-notify-me`（别名键，上游 npm 包名 `dsh-notify-me`；行 id `notify-me`） | `npm:dsh-notify-me@^1.28.18` | 启用 | 桌面/系统消息提醒：离开 DSH 页面也能收到「需要你操作」与「回复完成」提醒（系统通知、提示音、标签页标题标记），支持审批快捷按钮；Windows 原生通知默认开启 | [dsh-notify-me](https://github.com/chromoany/dsh-notify-me) |
| `@lkzc19/dsh-workspace-virtual-groups`（行 id `workspace-virtual-groups`） | `^0.4.0`（npm） | 启用 | 侧边栏工作区手动虚拟分组：内置默认组、多层嵌套创建/重命名/删除、拖拽归组与排序；「视图选项 → 分组方式」可选「按虚拟分组」，项目仍在原目录、不改官方工作区数据 | [dsh-workspace-virtual-groups](https://github.com/lkzc19/dsh-workspace-virtual-groups) |
| `dsh-group-status`（行 id `dsh-group-status`） | `^0.7.0`（npm） | 启用 | 侧栏折叠分组聚合状态徽标：收起的文件夹行显示待审批黄点、进行中转圈与未读已完成绿点，可合并定时任务、等待评审等外部状态源，带计数与悬停明细及 5 项显示设置；同槽位注册并禁用官方 `ui-workspace` 行，客户端整包替换侧栏工作区 | [dsh-group-status](https://github.com/dsh-plugin-collection/dsh-group-status) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

工作树相关行的协作关系：内置 `worktree` 行提供底层 `worktrees` 服务，`worktree-mode` 在其上提供工作位置选择器、首消息分支确认与工作树创建；两者都由本合集同一个 `cordis.patch.yml` 挂载，关闭或移除整个合集时都会随合集一起停用/卸载。

关于 `@caorenmei/dsh-workspace-permission`（自定义插件，工作区权限规则）：
- **按会话有效工作目录读取** `<workspace>/.dsh/permission.json`（取 `ctx.workingDirectory.get(session)`，与沙箱 `workspaceRoot` 同源，**不是向上查找的 Git 根**；随工作目录移动自动切换）。格式为 `permissions.allow` / `deny` / `ask` / `additionalDirectories`（也兼容顶层直接写这四个字段）。文件不存在时按无规则运行，绝不自动创建。
- **纯钩子挂载，不改官方沙箱行**：`lib/` 零外部 npm 依赖，只做沙箱策略/审批钩子与只读权限文件监听，不替换 `fs` 或 `sandboxPolicy` 服务。内置保护：插件自身绝不写 `permission.json`；Agent 用文件工具修改 `<workspace>/.dsh/permission.json` 一律先弹人工确认且不可被 `allow` 豁免。
- **安装时自动构建**：入口为 `lib/index.js`（`lib/` 不入库），已通过仓库 `package.json` 的 `prepare` 脚本支持 `git+https` 安装时自动编译。
- **常用命令**：`/workspace-permission`（查看当前状态/规则）、`/workspace-permission validate [路径]`（只读校验格式）、`/workspace-permission reload`（立即重新加载并刷新额外目录授权）。

关于 `@chromoany/dsh-notify-me`（桌面消息提醒，上游 `chromoany/dsh-notify-me`）：
- **以 npm 包别名 + 本地补丁挂载**：合集 `dependencies` 键为作者小写 scope 别名 `@chromoany/dsh-notify-me`（值为 `npm:dsh-notify-me@^1.28.18`），并通过 `patches/dsh-notify-me.patch` 把安装后包内 `package.json` 的 `name` 与客户端模块 `id` 对齐为该别名；挂载行 `id` 沿用上游行 id `notify-me`、`name` 写 `@chromoany/dsh-notify-me`。
- **默认配置行为**（合集传 `config: {}`，由插件内建默认值填充）：Windows 原生 WinRT 系统通知 `winToast.enabled: true`（审批带「同意 / 拒绝」按钮，首次使用时自动注册当前用户协议与图标，无需管理员权限）；Host 无页面兜底推送 `hostFallback.enabled` 默认关；同源外部网关转发 `relay.enabled` 默认关；`allowedOrigins: []` 仅放行本机回环来源，安全稳妥。
- **设置页**：安装后可在 DSH 设置页开启/调整系统通知、提示音、标题标记与通知语言。

关于 `@lkzc19/dsh-workspace-virtual-groups`（侧边栏虚拟分组，上游 `lkzc19/dsh-workspace-virtual-groups`）：
- **走 npm 预构建包安装**：上游明确说明 `lib/` 构建产物不入 GitHub 库（git URL 直装拿不到 `lib/`），因此直接使用 npm registry 的 `^0.4.0`（含官方预构建的 `lib/index.js` 与 `lib/client.js`，`package.json` 的 `name` 本身即为 `@lkzc19/dsh-workspace-virtual-groups`，无需别名或补丁）。
- **数据独立**：分组与排序保存在 `$DSH_HOME/workspace-virtual-groups.manual.json`，不修改官方工作区数据；侧边栏「视图选项 → 分组方式」切到「按虚拟分组」即生效，选其他模式随时切回官方分组。

关于 `dsh-group-status`（侧栏折叠分组聚合徽标，上游 `dsh-plugin-collection/dsh-group-status`）：
- **走 npm 预构建包安装**：使用 npm registry 的 `^0.7.0`（含官方预构建的 `lib/index.js` 与 `lib/client.js`）；上游包名 `dsh-group-status` 无 scope，其 `package.json` `name`、`lib/client.js` 模块 `id`、设置命名空间与挂载行 `id`/`name` 原生一致，因此直接使用包名，无需别名或本地补丁。
- **同槽位替换官方侧栏**：在 `cordis.patch.yml` 插入 `dsh-group-status` 行并禁用官方 `ui-workspace` 行（与上游 bundle 补丁的两条语义一致；合集以依赖行方式挂载，需在本合集补丁中复现）。不改动 DSH 安装目录里的任何官方文件；关闭或移除本合集时禁用补丁随之撤销，官方侧栏行恢复。
- **功能**：分组收起时在文件夹行显示聚合徽标——黄点＝组内待审批/计划待审/等待回答，转圈＝进行中（含运行中子智能体），绿点＝已完成但未读的会话；外部来源（如 `dsh-later` 的定时任务、`dsh-gitea-dispatch` 的等待评审）由来源插件自行注册，未安装时不影响本体；悬停文件夹行可看逐档明细。分组展开后不显示徽标，由子行各自呈现；空白与已归档会话不计入。
- **设置**：插件页 → dsh-group-status 可调 `showRunningInBadge`、`showPendingInBadge`、`showCompletedInBadge`、`showHoverDetails`、`countThreshold`（默认全部显示，数字阈值 2），保存即时生效；配置由宿主写入 profile 的 `dsh-group-status` 条目 `config`。
- **生效提示**：侧栏是整包替换；安装、更新或停用后如页面仍显示旧侧栏，刷新页面或重启 DSH 以加载新的客户端 bundle。

兼容目标 DSH 版本：`^0.3.0-rc.4`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `dsh-vscode-connector`、`worktree`、`worktree-mode`、`workspace-permission`、`notify-me`、`workspace-virtual-groups` 和 `dsh-group-status` 行。如果 profile 里还单独安装并启用了 `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`@chromoany/dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`@caorenmei/dsh-worktree-mode` 或 `dsh-group-status`（以及上游裸包名 `dsh-notify-me`）Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突（如 `notify-me`、`workspace-virtual-groups` 或 `dsh-group-status` 重复）、界面重复注入、`/workspace-permission` 命令或本地路由重复注册，或对官方 `ui-workspace` 的禁用被重复应用。请先移除独立 Bundle，只保留本合集。
- **插件页形态**：插件页只显示 `dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（全部外部子插件均通过 `dependencies` 从 GitHub 或 npm 安装），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **依赖键命名（含第三方别名 + 本地补丁约定）**：`package.json` 的 `dependencies` 优先使用带 `@` 作用域的真实包名或作者小写 scope 别名键。自有三个插件与 `@lkzc19/dsh-workspace-virtual-groups` 本身就是带 `@` 的真实包名；`dsh-notify-me` 上游包名不带 `@`，因此使用**作者小写 scope 的依赖别名键** `@chromoany/dsh-notify-me` 指向 `npm:dsh-notify-me@^1.28.18`，并用 pnpm 官方 `patchedDependencies`（`patches/dsh-notify-me.patch`）在 `pnpm install` 时自动把该包安装后的 `package.json` `name` 和客户端模块 `id` 对齐为 `@chromoany/dsh-notify-me`（DSH `client-modules` 要求行 `name` 与包内 `package.json` 的 `name` 一致才注册客户端 bundle）。`dsh-group-status` 上游同样无 scope，但原生包名、客户端模块 `id` 与设置命名空间均为 `dsh-group-status`，因此直接以 `dsh-group-status` 作为依赖键与行 `name`，无需别名或本地补丁（本合集不为它另造 scope）。`@lkzc19/dsh-workspace-virtual-groups` 无别名，挂载行 `name` 直接写包名，补丁键不写版本或 commit SHA。
- **关闭并删除 `pnpm-lock.yaml`（不写死 `version`）**：`pnpm-workspace.yaml` 已设置 **`lockfile: false`**，`.gitignore` 已忽略 `pnpm-lock.yaml`，仓库**不生成也不提交锁文件**。这样就不存在锁文件在 `dependencies` 下自动把 `version` 写死为具体 commit SHA / 版本号的问题；每次运行 `pnpm install` 都会实时按 `#main` 分支与 npm 版本范围重新解析最新版本。注：`pnpm-workspace.yaml` 里若有 `minimumReleaseAgeExclude: - dsh-notify-me@1.28.18` 字样，那是 pnpm 11 自动写入的「发布龄 24 小时门禁豁免名单」条目而非版本锁定，版本超过发布时间 24 小时后可随时手动删掉该条目。
- **GitHub 子依赖与自动构建**：`dsh-worktree-mode` 和 `dsh-workspace-permission` 的 `lib/` 构建产物不入库，通过各自 `package.json` 的 `prepare` 脚本在 `pnpm install` 拉取 git 依赖时自动构建；`pnpm-workspace.yaml` 的 `allowBuilds` 已按 `包名@git+https://github.com/...git` 键放行这两个仓库的构建。注意 `dsh-worktree-mode` 的 `prepare` 内部会再调用一次 `pnpm install`，因此执行 `pnpm install` 时 **PATH 中需要有可执行的 `pnpm` 命令**（本机若直接用 `node .../pnpm.mjs` 而没有全局 `pnpm`，请先放一个指向该 `pnpm.mjs` 的临时 `pnpm.cmd` 到 PATH 目录）。

## 安装方式

### 方式一：本地目录链接安装（推荐，支持本地 link 与 Git 子插件）

由于部分外部子插件通过 GitHub 分发，而 **pnpm 11 默认开启 `block-exotic-subdeps: true`**（禁止包依赖里的 git 间接依赖），直接把本仓库作为 `github:...` 子依赖安装会被 pnpm 以 `ERR_PNPM_EXOTIC_SUBDEP` 拒绝。因此**推荐本地克隆后用 `link:` 安装本合集**（注意：`link:` 只针对合集自身目录，合集内部的子插件从 GitHub 或 npm 拉取，不使用目录 `link:`）。

前置准备：只需把本仓库 `dsh-plugins` 克隆到本地（不要求子插件作为同级目录存在），并在合集目录安装好自身 `node_modules`（无锁文件）：

1. 在合集目录 `dsh-plugins` 执行一次 `pnpm install`：

   ```powershell
   cd D:\Users\caoren\source\repos\dsh-plugins
   pnpm install   # 拉取 git 子插件，并按 prepare 自动构建含 lib/ 的包
   ```

   外部子插件是合集仓库的**直接依赖**（git 依赖是直接依赖，不受 `block-exotic-subdeps` 限制），`prepare` 编译需要的 `devDependencies`（`typescript`/`tsdown` 等）由 pnpm 在构建 git 依赖时安装；`pnpm-workspace.yaml` 已设置 `autoInstallPeers: false`、`nodeLinker: hoisted`（与 DSH profile 一致）和 `lockfile: false`（不生成锁文件），避免额外安装宿主 `@deepseek-ai/*` peer 包副本（`dsh-worktree-mode` 自身的普通依赖 `schemastery` 除外，属其运行所需）。

2. 在 DSH 的 **插件** 页「添加插件」（或 `plugin_manager` 的 `install_bundle`）中只添加合集一个包的 **`link:` 绝对路径**：

   ```text
   link:D:\Users\caoren\source\repos\dsh-plugins
   ```

   **不要再单独添加这六个子插件（`@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`@caorenmei/dsh-worktree-mode`、`dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`dsh-group-status`）各自的 GitHub、npm 或本地 Bundle**，否则同一插件会被重复挂载。

注意事项：
- 合集通过 `link:` 链接到 profile，因此**不要移动或删除 `dsh-plugins` 目录本身**（子插件安装到合集自己的 `node_modules`，不依赖本地同级子仓库目录）；修改合集 `package.json` 的 `dependencies` 或 `cordis.patch.yml` 后，先在合集目录执行 `pnpm install` 更新 `node_modules`，再重载本合集。
- 对 Desktop 的 `desktop` profile，优先使用插件页或 `plugin_manager` 工具安装。

### 方式二：直接从 GitHub 地址安装（受 pnpm 子依赖策略约束）

```text
github:caorenmei/dsh-plugins#main
```

注意：多个子插件是 git 子依赖，直接从 GitHub 把本合集作为 `github:...` 子依赖安装会受 pnpm 11 `blockExoticSubdeps` 限制（以及远端构建脚本审批策略限制）。因此请使用**方式一（本地目录链接安装）**。

## 版本策略与更新

本合集采用以下版本引用策略（**全部不写死具体版本/commit，且关闭 lockfile**）：
- `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-worktree-mode`、`@caorenmei/dsh-workspace-permission` 使用 `github:caorenmei/<repo>#main` 跟踪各自 GitHub 仓库的 **`main` 分支**；
- `@chromoany/dsh-notify-me`（上游 npm 包 `dsh-notify-me`）使用 `npm:dsh-notify-me@^1.28.18` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `@lkzc19/dsh-workspace-virtual-groups` 使用 npm 版本范围 `^0.4.0` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `dsh-group-status` 使用 npm 版本范围 `^0.7.0` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号；原生无 scope 包名直接作为依赖键与行名）。

### 如何拉取所有子插件的最新版本

因为本仓库 **`lockfile: false` 且不保留 `pnpm-lock.yaml`**，没有锁文件缓存旧 commit 的问题——**直接运行 `pnpm install` 就会重新解析所有 `#main` 分支的最新提交与 npm 范围最新版本**（含 `lib/` 的 git 包会自动执行 `prepare` 重编译）：

```powershell
cd D:\Users\caoren\source\repos\dsh-plugins
pnpm install               # 或 pnpm run update:plugins（等价命令）
```

若本机 `git` 直连 GitHub 超时/重置，可在当前 PowerShell 临时设置 `GIT_CONFIG_KEY_0=http.proxy`、`GIT_CONFIG_VALUE_0=socks5h://127.0.0.1:1080`、`GIT_CONFIG_COUNT=1` 环境变量后再运行 `pnpm install`（只对当前进程生效，不写全局 git 配置）。

### 更新合集与子插件后的生效方法

已经安装到 profile 的副本**不会自动**拉取上游更新或热替换新行。常规更新步骤：
- GitHub 来源的自定义子插件先把源码改动 commit 并推送到各自 GitHub 仓库的 `main`（合集不会读取本地子仓库未提交代码）；
- 在本合集目录执行 `pnpm install`（或 `pnpm run update:plugins`）刷新 `node_modules`（不生成锁文件）；
- 通过插件页重新开关合集（或用 `plugin_manager` 的 `set_plugin` 将对应行 `enabled: true` 触发 profile 重组）让 DSH 重新读取最新的 `cordis.patch.yml` 与子插件路径。注意：对已经安装的相同 `link:` 目标重复调用 `install_bundle` 只会返回 `already-installed` 而**不会重载**；
- `link:` 安装引用的是本仓库目录，更新仓库 `node_modules` 后配合上述重组即可生效，无需在 profile 里单独重装子插件；若涉及新增插件行或客户端模块变更，重组后**刷新页面**（必要时重启 DSH）确保浏览器加载最新客户端 bundle。

## 如何维护这个合集

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一、与上游行 id 一致；`name` 写 `dependencies` 里的键名——自有包写包名，第三方别名依赖写对应的 `@` 别名键以匹配 `node_modules` 路径；如需默认配置可加 `config`）。若插件上游 bundle 补丁还包含非 `insert` 的行覆盖/禁用（如 `dsh-group-status` 禁用官方 `ui-workspace`），也需在本合集补丁中同步，因为合集以依赖行方式挂载，不会自动套用子依赖的 bundle 补丁。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 刷新 `node_modules`（**不要提交 `pnpm-lock.yaml`**——已关闭生成并被 `.gitignore` 忽略）。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
