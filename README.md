# dsh-plugins

个人非内置 DSH 插件合集（一个纯配置型组合包 / meta-bundle）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `@caorenmei/dsh-vscode-connector`（行 id `dsh-vscode-connector`） | `github:caorenmei/dsh-vscode-connector#main` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge`，以 OpenCode 格式引用文本（`@路径#L行号`）插入文件与行号引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode`（行 id `worktree-mode`） | `github:caorenmei/dsh-worktree-mode#main` | 启用 | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `@caorenmei/dsh-workspace-permission`（行 id `workspace-permission`） | `github:caorenmei/dsh-workspace-permission#main` | 启用 | 按工作区 `.dsh/permission.json`（Claude Code `permissions` 风格）扩展沙箱权限：`additionalDirectories` 额外可写目录、子进程直接提权（`allow` 命令命中时按 `allowTargetMode` 运行）/自动批准、`deny`/`ask` 规则（优先级 `deny > ask > allow`），热重载与 `/workspace-permission` 命令 | [dsh-workspace-permission](https://github.com/caorenmei/dsh-workspace-permission) |
| `dsh-notify-me`（行 id `notify-me`） | `^1.28.18`（npm） | 启用 | 桌面/系统消息提醒：离开 DSH 页面也能收到「需要你操作」与「回复完成」提醒（系统通知、提示音、标签页标题标记），支持审批快捷按钮；Windows 原生通知默认开启 | [dsh-notify-me](https://github.com/chromoany/dsh-notify-me) |
| `@lkzc19/dsh-workspace-virtual-groups`（行 id `workspace-virtual-groups`） | `^0.4.0`（npm） | 启用 | 侧边栏工作区手动虚拟分组：内置默认组、多层嵌套创建/重命名/删除、拖拽归组与排序；「视图选项 → 分组方式」可选「按虚拟分组」，项目仍在原目录、不改官方工作区数据 | [dsh-workspace-virtual-groups](https://github.com/lkzc19/dsh-workspace-virtual-groups) |
| `@caorenmei/dsh-workspace-status`（行 id `workspace-status`） | `github:caorenmei/dsh-workspace-status#main` | 启用 | 只显示图标的工作区与虚拟分组会话状态：会话运行时在工作区行和分组行转圈，阻塞（计划待审、审批/提权、等待回答等）时显示与会话行相同的待处理点；阻塞优先于运行，穿透到祖先分组，无计数、文字、悬停明细或设置，不替换官方侧栏 | [dsh-workspace-status](https://github.com/caorenmei/dsh-workspace-status) |
| `dsh-no-enter-send`（行 id `dsh-no-enter-send`） | `^1.2.0`（npm） | 启用 | 输入框默认 Enter 只换行不发送，发送按钮旁提示「已屏蔽Enter发送」；鼠标悬停发送按钮时 Enter 恢复发送并高亮「点击Enter发送」；Shift+Enter 换行、IME 组字与菜单不受影响；纯前端插件，无设置项 | [dsh-no-enter-send](https://github.com/pokereva/dsh-no-enter-send) |
| `dsh-remote`（行 id `dsh-remote`） | `^2.1.2`（npm） | 启用 | SSH 远程工作区：多主机连接池、远程文件浏览/编辑/搜索、终端、Git diff、端口转发、会话绑定的 `rw_*` Agent 工具与可选 IDE 布局；需在「设置 → Remote workspaces」配置 SSH 主机，默认不连接 | [dsh-remote](https://github.com/flymysql/dsh-remote) |
| `dsh-mobile-plugin`（行 id `dsh-mobile`） | `^0.5.223`（npm） | 启用 | AI-HUB 移动端插件：为手机/平板 App 提供移动 API（`/api/mobile/v1`）、出站中转隧道、局域网配对与无头宿主能力，可看会话、发消息、点审批、管文件；在「设置 → 移动端」打开配置页扫码配对；本机已关闭其自动更新，由合集统一更新 | [WNLUO/dsh-mobile-plugin](https://github.com/WNLUO/dsh-mobile-plugin) |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供 `worktree-mode` 调用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。

工作树相关行的协作关系：内置 `worktree` 行提供底层 `worktrees` 服务，`worktree-mode` 在其上提供工作位置选择器、首消息分支确认与工作树创建；两者都由本合集同一个 `cordis.patch.yml` 挂载，关闭或移除整个合集时都会随合集一起停用/卸载。

关于 `@caorenmei/dsh-workspace-permission`（自定义插件，工作区权限规则）：
- **按会话有效工作目录读取** `<workspace>/.dsh/permission.json`（取 `ctx.workingDirectory.get(session)`，与沙箱 `workspaceRoot` 同源，**不是向上查找的 Git 根**；随工作目录移动自动切换）。格式为 `permissions.allow` / `deny` / `ask` / `additionalDirectories`（也兼容顶层直接写这四个字段）。文件不存在时按无规则运行，绝不自动创建。
- **纯钩子挂载，不改官方沙箱行**：`lib/` 零外部 npm 依赖，只做沙箱策略/审批钩子与只读权限文件监听，不替换 `fs` 或 `sandboxPolicy` 服务。内置保护：插件自身绝不写 `permission.json`；Agent 用文件工具修改 `<workspace>/.dsh/permission.json` 一律先弹人工确认且不可被 `allow` 豁免。
- **安装时自动构建**：入口为 `lib/index.js`（`lib/` 不入库），已通过仓库 `package.json` 的 `prepare` 脚本支持 `git+https` 安装时自动编译。
- **常用命令**：`/workspace-permission`（查看当前状态/规则）、`/workspace-permission validate [路径]`（只读校验格式）、`/workspace-permission reload`（立即重新加载并刷新额外目录授权）。

关于 `dsh-notify-me`（桌面消息提醒，上游 `chromoany/dsh-notify-me`）：
- **直接以上游原生 npm 包名挂载**：合集 `dependencies` 键与挂载行 `name` 都是 `dsh-notify-me`（`^1.28.18`），行 `id` 沿用上游 `notify-me`。包内 `package.json` 的 `name` 与客户端模块 `id` 原生即 `dsh-notify-me`，无需 npm 别名或本地补丁。
- **默认配置行为**（合集传 `config: {}`，由插件内建默认值填充）：Windows 原生 WinRT 系统通知 `winToast.enabled: true`（审批带「同意 / 拒绝」按钮，首次使用时自动注册当前用户协议与图标，无需管理员权限）；Host 无页面兜底推送 `hostFallback.enabled` 默认关；同源外部网关转发 `relay.enabled` 默认关；`allowedOrigins: []` 仅放行本机回环来源，安全稳妥。
- **设置页**：安装后可在 DSH 设置页开启/调整系统通知、提示音、标题标记与通知语言。

关于 `@lkzc19/dsh-workspace-virtual-groups`（侧边栏虚拟分组，上游 `lkzc19/dsh-workspace-virtual-groups`）：
- **走 npm 预构建包安装**：上游明确说明 `lib/` 构建产物不入 GitHub 库（git URL 直装拿不到 `lib/`），因此直接使用 npm registry 的 `^0.4.0`（含官方预构建的 `lib/index.js` 与 `lib/client.js`，`package.json` 的 `name` 本身即为 `@lkzc19/dsh-workspace-virtual-groups`，无需别名或补丁）。
- **数据独立**：分组与排序保存在 `$DSH_HOME/workspace-virtual-groups.manual.json`，不修改官方工作区数据；侧边栏「视图选项 → 分组方式」切到「按虚拟分组」即生效，选其他模式随时切回官方分组。

关于 `@caorenmei/dsh-workspace-status`（工作区与虚拟分组状态图标，自有 GitHub 仓库）：
- **在虚拟分组之上叠加**：依赖 `@lkzc19/dsh-workspace-virtual-groups` 的行顺序与缩进渲染契约，用 DOM 观察器给工作区行和虚拟分组行加图标；不替换官方侧栏、不接管 `sidebar.workspaces`，也不改动虚拟分组或官方工作区的数据与事件。
- **图标语义**：任一相关会话有 `pendingInteraction` 时显示官方 warning 状态点（计划待审、审批/提权、等待回答以及以后新增的阻塞类型）；没有阻塞但存在运行中会话（含运行中子代理）时转圈；其余不显示。祖先分组汇总整棵后代子树，展开或折叠不改变结果；已完成未读、失败和普通空闲不进入本插件。
- **只显示图标**：不显示数字、文字、悬停提示、按钮、菜单、设置或新路由；图标不接收鼠标/键盘，仅 `role="img"` 的中英文 `aria-label` 供读屏。切回官方分组方式时移除全部插件图标，切回虚拟分组后恢复。
- **替换旧插件**：`dsh-plugins` 已移除 `dsh-group-status` 依赖与挂载行，并删除旧插件禁用官方 `ui-workspace` 的补丁；现在官方侧栏、虚拟分组和本状态插件同时启用。需与单独的 `dsh-group-status` Bundle 互斥。
- **GitHub 安装与自动构建**：合集通过 `github:caorenmei/dsh-workspace-status#main` 跟踪插件主分支；插件 `lib/` 不入库，pnpm 安装该 git 依赖时按 `prepare` 自动执行 `npm run build` 生成 `lib/index.js` 与 `lib/client.js`，`pnpm-workspace.yaml` 的 `allowBuilds` 已放行该仓库构建。更新须先提交并推送插件仓库，再在合集执行 `pnpm install`。

关于 `dsh-no-enter-send`（屏蔽 Enter 发送，上游 `pokereva/dsh-no-enter-send`）：
- **直接以上游原生 npm 包名声明**：合集依赖键与挂载行 `name` 都是 `dsh-no-enter-send`（`^1.2.0`），行 `id` 同样为 `dsh-no-enter-send`。包内 `package.json` 的 `name` 与 `client.js` 中 `window.__ModuleLoader__.load` 的模块 `id` 原生一致，无需 npm 别名或本地补丁。
- **npm 预构建纯前端包**：`client.js`、`index.js`（空 `apply`）、`cordis.patch.yml`、locale 与图标随 npm 发布；没有运行时 dependencies 与安装生命周期脚本，无需构建或 `allowBuilds`。上游 bundle patch 只插入自身，不覆盖、启用或禁用任何官方行。
- **行为**：Enter 平时被拦截并重放为 Shift+Enter 插入换行，发送按钮左侧胶囊提示「已屏蔽Enter发送」；鼠标停在发送按钮上时 Enter 原样放行、恢复发送并提示高亮为「点击Enter发送」；Shift+Enter 始终换行，IME 组字、`/` 与 `@` 菜单、输入框外以及发送按钮禁用时保持各自原生行为。只拦截编辑器区域，不提供设置项。
- **兼容性**：没有 `engines.dsh`/peer 声明；上游 README 的实测记录为 DSH `0.2.2-rc.1`、`0.2.2-rc.3`，依赖 `data-composer-*` 属性、发送按钮的 `aria-busy`/`aria-haspopup` 语义、`conversation.input.right` 槽位与 `dsh.bundle.patch`/`dsh.client`。本合集在运行的 DSH `0.3.0-rc.5` 上确认主机行 active、客户端已注册 `conversation.input.right` 的 `no-enter-hint` 占位；实际键盘/鼠标交互未做自动化验收，若未来 DSH 改动输入框 DOM 或发送按钮语义可能失效。

关于 `dsh-remote`（SSH 远程工作区，上游 `flymysql/dsh-remote`）：
- **npm 发布版，不走 git**：`^2.1.2` 的预构建 `lib/` 已随包提供 `ssh2` 等 `bundleDependencies` 闭包，无安装脚本、无需构建或 `allowBuilds`。不要改成 `github:flymysql/dsh-remote#main`：git 源码树拿不到 npm tarball 的 bundled 闭包，pnpm 11 会解析 `ssh2`/`cpu-features` 的安装脚本并可能触发构建门禁（上游 #57），当前合集未放行它们。
- **直接以上游原生 npm 包名挂载**：依赖键、挂载行 `name` 与行 `id` 都是 `dsh-remote`；包内 `package.json` 的 `name` 与客户端 `lib/client.js` 模块 `id` 原生一致，无需 npm 别名或本地补丁。上游补丁只插入自身，不禁用或覆盖任何官方行。上游自更新按原包名进行，不会破坏 DSH 加载。
- **配置与遥测**：首次使用在 **设置 → Remote workspaces** 配置 SSH 主机、认证与目录；默认 `host: ''` 不发起任何连接。默认 `updateMode: auto` 会自动更新已安装副本，`telemetry: true` 发送匿名心跳；可在设置页改为手动/关闭，或关闭遥测。
- **兼容性与安全**：`engines.dsh` 是精确版本白名单，当前 npm `2.1.2` 明确包含 `0.3.0-rc.5`；未来 DSH 升到其他 rc/final 前需先等新版 `dsh-remote` 发布。上游把 Desktop 兼容路径标为 experimental。插件复用 DSH Web/Connection 注册 `/dsh-remote/*`，不新开公网监听；Agent 可以用所配 SSH 用户在远程执行命令，只应连接可信主机。与现有插件没有已知硬冲突：`sidebar.session.row.leading` 槽位与 `notify-me` 的 id/order 不同，可并存。

关于 `dsh-mobile-plugin`（AI-HUB 移动端插件，上游 `WNLUO/dsh-mobile-plugin`）：
- **直接以上游原生 npm 包名声明**：依赖键与挂载行 `name` 都是 `dsh-mobile-plugin`（`^0.5.223`），行 `id` 保持上游 `dsh-mobile`；包内 `package.json` 的 `name` 与 `lib/client.js` 模块 `id` 原生一致，无需 npm 别名或本地补丁。npm 发布包已含预构建 `lib/`、locale、`icon.png` 与可选平台助手包，无安装生命周期脚本，无需构建或 `allowBuilds`。
- **上游补丁只插入自身**：`cordis.patch.yml` 的 `- insert:` 追加 `id: dsh-mobile`、`name: dsh-mobile-plugin`（上游无 config），不禁用或覆盖任何官方行；`cordis.mobile-host.yml` 只由无头 `host.js` 使用，不进入桌面 profile。
- **使用与安全**：安装后在 DSH **设置 → 移动端 → 打开配置页**生成配对二维码，手机 App 扫码；支持局域网默认端口 51887 或自建中转/隧道，出站连接无需公网 IP。上游默认 `lanEnabled` / `lanDiscoveryEnabled` 为 `true`、主中转 `enabled` 为 `false`，新配对设备是 full 全权档（可管理插件、工作区与会话），只扫自己生成的二维码且不要外传配对票据。插件上游默认会自动更新；本合集把它作为嵌套依赖安装，而它的自更新按 profile 路径假设工作，可能误把合集的 `node_modules` 当作 profile 并运行 `pnpm add`，自动改动合集依赖树。因此本机用插件支持的设置 `$DSH_HOME/storages/mobile-plugin/auto-update.json`（`enabled: false`）关闭自动更新，请统一用合集目录的 `pnpm install` / `pnpm update` 更新，**不要使用桌面面板或手机端的立即更新/OTA 按钮**（手动更新路径同样按本机 profile 假设工作）。该关闭状态是机器本地配置、不在仓库内；删除该文件或重新开启开关会恢复上游默认自动更新。插件为手机提供会话、审批、文件、工作区等远程能力，并可能开启局域网/中转连接，请仅配对自己的可信设备并阅读上游 `SECURITY.md` / `PRIVACY.md`。
- **兼容性**：`engines.dsh` 为 `>=0.2.0-0 || ^0.3.0-0 || ^0.4.0-alpha.1 || ^0.4.0-0`，包含当前 DSH `0.3.0-rc.5`；上游 README 要求 Node.js 20+。它注册移动 API 与客户端入口，不替换官方侧栏，可与 `dsh-remote`、`notify-me` 等并存，实际组合以运行验证为准。

兼容目标 DSH 版本：`>=0.3.0-rc.5 <0.4.0-0`（各子插件自身的 `engines.dsh` 检查仍会独立执行）。

## 重要注意事项

- **不要与单独安装的子插件并存**：本合集已经通过自己的 `cordis.patch.yml` 挂载了 `dsh-vscode-connector`、`worktree`、`worktree-mode`、`workspace-permission`、`notify-me`、`workspace-virtual-groups`、`workspace-status`、`dsh-no-enter-send`、`dsh-mobile` 和 `dsh-remote` 行。如果 profile 里还单独安装并启用了 `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`@caorenmei/dsh-worktree-mode`、`@caorenmei/dsh-workspace-status`、`dsh-no-enter-send`、`dsh-mobile-plugin` 或 `dsh-remote`（以及已移除的 `ds-harness-remote`、`dsh-group-status`）Bundle，同名行/服务会被重复挂载，导致 Loader 行冲突、界面重复注入、`/workspace-permission` 命令或本地路由重复注册。请先移除独立 Bundle，只保留本合集。
- **ds-harness-remote 已移除**：本合集不再依赖或挂载 `ds-harness-remote`，其 Remote 侧栏入口与 `remote_*` 工具不再随合集提供；`$DSH_HOME/ds-harness-remote` 中的设备身份、日志等数据不会自动删除。
- **DS-Bot 已移除**：本合集不再依赖 `ds-bot`，不再挂载 `bot`、`web-search-auto`、`web-fetch-auto` 行，也不再覆盖官方 `web` 行的 provider 配置或禁用官方 `ui-settings-general`；官方侧栏与官方设置壳已恢复。此前 DS-Bot 写入的 `$DSH_HOME/bot` 数据与 Bot Sessions 不会自动删除；如曾单独安装 `ds-bot` 或旧 `dsh-bot` Bundle，也请从 profile 中移除，以免继续占用 `bot` 行或设置壳。
- **插件页形态**：插件页只显示 `dsh-plugins` 一个合集 Bundle，展开可看到合集内的各插件行；不再有两个独立的子 Bundle 条目。关闭或移除合集将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（全部外部子插件均通过 `dependencies` 从 GitHub 或 npm 安装），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **依赖键命名（直接用上游真实包名，不造别名）**：`dependencies` 键与挂载行 `name` 直接使用上游实际发布的包名。`dsh-notify-me`、`dsh-no-enter-send`、`dsh-mobile-plugin`、`dsh-remote` 都是上游真实的无 scope npm 包名，包内 `package.json` 的 `name`、客户端模块 `id` 与行 `name` 原生一致，因此直接声明，不使用 npm alias，也不需要 `patches/` 或 `patchedDependencies`。自有 `@caorenmei/*` 与 `@lkzc19/dsh-workspace-virtual-groups` 是上游真实 scoped 包名，继续原样声明；只有上游真正发布的 scoped 包名才带 `@`。
- **关闭并删除 `pnpm-lock.yaml`（不写死 `version`）**：`pnpm-workspace.yaml` 已设置 **`lockfile: false`**，`.gitignore` 已忽略 `pnpm-lock.yaml`，仓库**不生成也不提交锁文件**。这样就不存在锁文件在 `dependencies` 下自动把 `version` 写死为具体 commit SHA / 版本号的问题；每次运行 `pnpm install` 都会实时按 `#main` 分支与 npm 版本范围重新解析最新版本。注：`pnpm-workspace.yaml` 的 `minimumReleaseAgeExclude` 下可能出现 `dsh-notify-me@1.28.18`、`dsh-mobile-plugin@0.5.223` 等条目，那是 pnpm 11 自动写入的「发布龄 24 小时门禁豁免名单」而非版本锁定，版本超过发布时间 24 小时后可随时手动删掉这些条目。
- **GitHub 子依赖与自动构建**：`dsh-worktree-mode`、`dsh-workspace-permission` 和 `dsh-workspace-status` 的 `lib/` 构建产物不入库，通过各自 `package.json` 的 `prepare` 脚本在 `pnpm install` 拉取 git 依赖时自动构建；`pnpm-workspace.yaml` 的 `allowBuilds` 已按 `包名@git+https://github.com/...git` 键放行这三个仓库的构建。注意 `dsh-worktree-mode` 的 `prepare` 内部会再调用一次 `pnpm install`，因此执行 `pnpm install` 时 **PATH 中需要有可执行的 `pnpm` 命令**（本机若直接用 `node .../pnpm.mjs` 而没有全局 `pnpm`，请先放一个指向该 `pnpm.mjs` 的临时 `pnpm.cmd` 到 PATH 目录）。`dsh-no-enter-send`、`dsh-mobile-plugin`、`dsh-notify-me`、`dsh-remote` 都是 npm 预构建发布包，没有安装生命周期脚本，不需要新增 `allowBuilds`；`dsh-remote` 的 bundled 依赖闭包只有 npm tarball 才带，务必保持从 npm 安装。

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

   **不要再单独添加这些子插件（`@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`@caorenmei/dsh-worktree-mode`、`dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`@caorenmei/dsh-workspace-status`、`dsh-no-enter-send`、`dsh-mobile-plugin`、`dsh-remote`）各自的 GitHub、npm 或本地 Bundle**，否则同一插件会被重复挂载。旧 `ds-bot`/`dsh-bot`、`dsh-group-status` 与 `ds-harness-remote` 已不在本合集，不应再安装。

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
- `dsh-notify-me` 使用 npm 版本范围 `^1.28.18` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `@lkzc19/dsh-workspace-virtual-groups` 使用 npm 版本范围 `^0.4.0` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `@caorenmei/dsh-workspace-status` 使用 `github:caorenmei/dsh-workspace-status#main` 跟踪插件 GitHub 仓库的 **`main` 分支**；先推送插件改动，再刷新合集依赖；
- `dsh-no-enter-send` 使用 `^1.2.0`、`dsh-mobile-plugin` 使用 `^0.5.223`、`dsh-remote` 使用 `^2.1.2`，均以 npm 版本范围跟踪兼容范围内的最新稳定发布版本（不写死补丁版本号）；依赖键与行 `name` 直接用原生包名，`dsh-remote` 必须走 npm 才能带上 bundled 依赖闭包。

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

1. 外部子插件在 `package.json` 的 `dependencies` 中增删包名（子插件包名写 `dependencies` 而不是 `peerDependencies`；宿主内置服务行如 `worktree` 除外，不写入 `dependencies`）。依赖键与挂载行 `name` 直接使用上游实际发布的包名，不使用自造 `npm:` 别名或本地 `patchedDependencies`；只有上游真实发布的 scoped 包名才带 `@`。
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一；`name` 写 `dependencies` 里的键名，即上游原生包名；如需默认配置可加 `config`）。若插件上游 bundle 补丁还包含非 `insert` 的行覆盖/禁用，也需在本合集补丁中同步，因为合集以依赖行方式挂载，不会自动套用子依赖的 bundle 补丁；不要重新加入旧 `dsh-group-status` 对 `ui-workspace`、DS-Bot 对 `ui-settings-general` 的禁用或对 `web` 的覆盖。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 刷新 `node_modules`（**不要提交 `pnpm-lock.yaml`**——已关闭生成并被 `.gitignore` 忽略）。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
