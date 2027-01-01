# dsh-plugins

个人非内置 DSH 插件合集（meta-bundle，外加一个仅做前端槽位转接的自身桥接行 `dsh-plugins`）。安装这一个包，会自动安装并通过本合集统一挂载下面列出的子插件，不需要逐个安装。

## 包含的插件与挂载行

| 插件包 / 行 | 依赖声明 | 默认状态 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `@caorenmei/dsh-vscode-connector`（行 id `dsh-vscode-connector`） | `github:caorenmei/dsh-vscode-connector#main` | 启用 | DSH 连接器：通过统一协议接入 `vscode-agent-bridge`，以 OpenCode 格式引用文本（`@路径#L行号`）插入文件与行号引用 | [dsh-vscode-connector](https://github.com/caorenmei/dsh-vscode-connector) |
| `@caorenmei/dsh-worktree-mode`（行 id `worktree-mode`） | `github:caorenmei/dsh-worktree-mode#main` | **停用（`disabled: true`）** | 标准模式下的「本地 / 工作树」与「基准分支」下拉、首消息分支名强制确认与原子工作树创建、侧边栏工作树图标。自 v0.5.2 起默认停用，由官方 `forge-bundle` 提供工作树；保留行与配置供按需开启 | [dsh-worktree-mode](https://github.com/caorenmei/dsh-worktree-mode) |
| `@caorenmei/dsh-workspace-permission`（行 id `workspace-permission`） | `github:caorenmei/dsh-workspace-permission#main` | 启用 | 按工作区 `.dsh/permission.json`（Claude Code `permissions` 风格）扩展沙箱权限：`additionalDirectories` 额外可写目录、子进程直接提权（`allow` 命令命中时按 `allowTargetMode` 运行）/自动批准、`deny`/`ask` 规则（优先级 `deny > ask > allow`），热重载与 `/workspace-permission` 命令 | [dsh-workspace-permission](https://github.com/caorenmei/dsh-workspace-permission) |
| `dsh-notify-me`（行 id `notify-me`） | `^1.28.19`（npm） | 启用 | 桌面/系统消息提醒：离开 DSH 页面也能收到「需要你操作」与「回复完成」提醒（系统通知、提示音、标签页标题标记），支持审批快捷按钮；Windows 原生通知默认开启 | [dsh-notify-me](https://github.com/chromoany/dsh-notify-me) |
| `@lkzc19/dsh-workspace-virtual-groups`（行 id `workspace-virtual-groups`） | `^0.4.0`（npm） | 启用 | 侧边栏工作区手动虚拟分组：内置默认组、多层嵌套创建/重命名/删除、拖拽归组与排序；「视图选项 → 分组方式」可选「按虚拟分组」，项目仍在原目录、不改官方工作区数据 | [dsh-workspace-virtual-groups](https://github.com/lkzc19/dsh-workspace-virtual-groups) |
| `@caorenmei/dsh-workspace-status`（行 id `workspace-status`） | `github:caorenmei/dsh-workspace-status#main` | 启用 | 只显示图标的工作区与虚拟分组会话状态：会话运行时在工作区行和分组行转圈，阻塞（计划待审、审批/提权、等待回答等）时显示与会话行相同的待处理点；阻塞优先于运行，穿透到祖先分组，无计数、文字、悬停明细或设置，不替换官方侧栏 | [dsh-workspace-status](https://github.com/caorenmei/dsh-workspace-status) |
| `dsh-no-enter-send`（行 id `dsh-no-enter-send`） | `^1.2.0`（npm） | 启用 | 输入框默认 Enter 只换行不发送，发送按钮旁提示「已屏蔽Enter发送」；鼠标悬停发送按钮时 Enter 恢复发送并高亮「点击Enter发送」；Shift+Enter 换行、IME 组字与菜单不受影响；纯前端插件，无设置项 | [dsh-no-enter-send](https://github.com/pokereva/dsh-no-enter-send) |
| `dsh-context`（行 id `dsh-context`） | `^0.101.2`（npm） | 启用 | 上下文洞察与管理：一级侧栏「上下文」总览页、会话内 Context 标签页、右侧边栏 Context 面板、多 Agent 协作 Fleet 视图与 `/context` 斜杠命令；在「插件」页条目配置中调整选项 | [dsh-context](https://github.com/bowenliang123/dsh-context) |
| `dsh-chatgpt-sub`（行 id `chatgpt-subscription`） | `^1.1.4`（npm） | 启用 | ChatGPT 订阅：官方 Sign in with ChatGPT（SIWC）登录账号并使用套餐模型，支持多账号管理、独立凭据与自动续期、直连/系统/自定义 HTTP 代理；在 **插件 → dsh-plugins →「包含的组件」→ 点击标题为「ChatGPT 订阅」的行**（下方小字 `chatgpt-subscription`，右侧带 `>` 箭头）打开登录与账号管理页 | [dsh-chatgpt-sub](https://github.com/SONGOAO25/dsh-chatgpt-sub) |
| `ds-harness-remote`（行 id `ds-harness-remote`） | `^0.7.0`（npm） | 启用，远程终端默认关闭 | 从侧栏 Remote 登录，跨设备访问工作区和会话 | [DS Harness Remote](https://github.com/liguobao/ds-harness-remote) |
| 合集自身桥接行 `dsh-plugins` | 无（合集自身） | 启用（**须保持启用**） | 将 ChatGPT 订阅和 Remote 的设置页转接到合集的组件列表，保留上游语言和服务注入。停用此行会移除这两个设置入口。 | 本仓库 `client.js` |
| 内置行 `worktree`（`@deepseek-ai/dsh-experimental-worktree`） | 无（宿主内置包） | 启用 | 内置 `worktrees` 服务与 `workingDirectory` 集成，供官方工作树功能与 `worktree-mode` 共用 | DSH 安装目录内置 |

关于 `worktree` 内置行：它解析自当前 DSH 安装目录自带的 `@deepseek-ai/dsh-experimental-worktree`，因此**故意不写进本合集的 `dependencies`**——避免从 npm 拉取第二份副本导致 `worktrees` 服务或模块实例重复。官方 `@deepseek-ai/dsh-experimental-forge-bundle`（或 `tool-worktree` 包）也会声明同一个 `worktree` 行，属于同包同一服务的合并，不会重复挂载底层实例。

工作树相关行的协作关系与默认状态：
- 内置 `worktree` 行默认启用，提供底层 `worktrees` 服务（官方 `forge-bundle` / `tool-worktree` 也共用此服务）。
- `worktree-mode` 自 v0.5.2 起在合集 `cordis.patch.yml` 中设为 **`disabled: true`（默认停用）**，但其依赖与 `config` 仍保留。原因是 DSH `0.4` 官方 `@deepseek-ai/dsh-experimental-forge-bundle` 已提供工作树开关（`worktree-ui`）与模型工具（`enter_worktree`/`exit_worktree`），两套同时启用会在新建会话页出现两套选择器，并在侧栏悬停卡 `sidebar.session.row.hover` 叠加重复信息。
- 如需重新启用 `worktree-mode`：先在「插件」页关闭官方 `forge-bundle`（或只关闭其中的 `worktree-ui`、`tool-worktree` 行），再将本合集的 `worktree-mode` 行切换为启用；不要把单独安装的 `@caorenmei/dsh-worktree-mode` Bundle 一起打开。

关于 `@caorenmei/dsh-workspace-permission`（自定义插件，工作区权限规则）：
- **按会话有效工作目录读取** `<workspace>/.dsh/permission.json`（取 `ctx.workingDirectory.get(session)`，与沙箱 `workspaceRoot` 同源，**不是向上查找的 Git 根**；随工作目录移动自动切换）。格式为 `permissions.allow` / `deny` / `ask` / `additionalDirectories`（也兼容顶层直接写这四个字段）。文件不存在时按无规则运行，绝不自动创建。
- **纯钩子挂载，不改官方沙箱行**：`lib/` 零外部 npm 依赖，只做沙箱策略/审批钩子与只读权限文件监听，不替换 `fs` 或 `sandboxPolicy` 服务。内置保护：插件自身绝不写 `permission.json`；Agent 用文件工具修改 `<workspace>/.dsh/permission.json` 一律先弹人工确认且不可被 `allow` 豁免。
- **安装时自动构建**：入口为 `lib/index.js`（`lib/` 不入库），已通过仓库 `package.json` 的 `prepare` 脚本支持 `git+https` 安装时自动编译。
- **常用命令**：`/workspace-permission`（查看当前状态/规则）、`/workspace-permission validate [路径]`（只读校验格式）、`/workspace-permission reload`（立即重新加载并刷新额外目录授权）。

关于 `dsh-notify-me`（桌面消息提醒，上游 `chromoany/dsh-notify-me`）：
- **直接以上游原生 npm 包名挂载**：合集 `dependencies` 键与挂载行 `name` 都是 `dsh-notify-me`（`^1.28.19`），行 `id` 沿用上游 `notify-me`。包内 `package.json` 的 `name` 与客户端模块 `id` 原生即 `dsh-notify-me`，无需 npm 别名或本地补丁。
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
- **兼容性**：没有 `engines.dsh`/peer 声明；上游 README 的实测记录为 DSH `0.2.2-rc.1`、`0.2.2-rc.3`，依赖 `data-composer-*` 属性、发送按钮的 `aria-busy`/`aria-haspopup` 语义、`conversation.input.right` 槽位与 `dsh.bundle.patch`/`dsh.client`。核对 DSH `0.4.0-rc.1` 源码确认这些 DOM 属性与槽位仍存在；但 0.4 中上传中的附件缩略图与停止状态按钮也带 `aria-busy`（且无 `aria-haspopup`），特定状态下可能触发悬停放行/高亮误判，实际键盘/鼠标行为需在实机使用中留意。

关于 `dsh-context`（上下文洞察与管理，上游 `bowenliang123/dsh-context`，npm 包 `dsh-context`）：
- **走 npm 预构建包，不要用 git 安装**：`^0.101.2` 的 tarball 自带预构建 `lib/index.js` 与 `lib/client.js`、多语言 locale 和 `icon.svg`。上游 `package.json` 的 `prepare` 脚本依赖 `bun` 和 `husky`（面向源码开发），若改用 GitHub git 依赖会因缺少 bun/构建审批而失败；从 npm registry 安装不会执行 `prepare`，也不需改 `allowBuilds`。
- **上游补丁只插入自身**：行 `id` 与 `name` 均为 `dsh-context`（与包名、客户端模块 id 一致），不设置额外 `config`、不禁用或覆盖任何官方行；Host 强注入 `sessionProjections`（DSH `dsh-base` 内置提供）。
- **功能与入口**：跨会话「上下文」总览一级侧栏面板、会话内 Context 仪表板标签页、右侧边栏 Context 面板（含 Agent 网络）、Fleet 多 Agent 协作视图，以及 `/context` 斜杠命令；配置项在「插件」页 `dsh-context` 条目的配置区调整。
- **兼容性**：`engines.dsh` 明确包含 `>=0.4.0-rc.1` 与 `>=0.3.0-rc.5`（`^0.2.x` 亦支持），Node 要求 `^22.19.0 || >=24.0.0`，兼容本机 DSH 内置 Node `24.22.3`。与合集现有插件无已知命令/行冲突。

关于 `dsh-chatgpt-sub`（ChatGPT 订阅，上游 `SONGOAO25/dsh-chatgpt-sub`，npm 包 `dsh-chatgpt-sub`）：
- **走 npm 预构建包，声明 `^1.1.4`**：tarball 自带 `lib/index.js` 与 `lib/client.js`、多语言 locale 与文档，`scripts` 只有面向源码开发的 `build` / `prepublishOnly`（不会作为依赖安装触发）与 `test`，无需 `allowBuilds`。上游声明的 `react` peer 由浏览器模块表（seed 模块）提供，合集 `autoInstallPeers: false` 不会多装一份 React。
- **上游补丁只插入自身**：行 `id` 为 `chatgpt-subscription`、`name` 为 `dsh-chatgpt-sub`，不覆盖或禁用任何官方行；不接管网页搜索（`web` 的 searchProvider 仍由用户自己配置）。合集行写 `config: {}`（上游无额外必填配置）。
- **为什么需要自身桥接行 `dsh-plugins`**：上游只把账号登录/管理界面注册在 `plugins.bundle.config` 槽位、key 为 `dsh-chatgpt-sub`，而 DSH 0.4 的插件页只在「包名为 key 的 Bundle 详情页」渲染该槽位。作为合集子行挂载时，顶层 Bundle 是 `dsh-plugins`，不会渲染 key 为 `dsh-chatgpt-sub` 的包级配置；合集行配置页用的是 `plugins.row.config`，key 为 `<Bundle包名>#<行id>`（即 `dsh-plugins#chatgpt-subscription`）。因此合集按官方 UI 插件结构提供自身行 `dsh-plugins`（Host 端 `index.js` 仅 `export function apply() {}`），其 `client.js` 订阅 `plugins.bundle.config` 并把上游已注册且存活的组件引用直接渲染到 `plugins.row.config`（key `dsh-plugins#chatgpt-subscription`），不复制上游代码、不声明子槽位所有权（避免与插件页已声明的子槽位冲突）、不修改 `node_modules` 里的上游文件。**`dsh-plugins` 自身行的开关必须保持启用**：关闭它会卸载桥接 `client.js`，使 `chatgpt-subscription` 行失去可点击的配置入口。
- **登录与入口**：安装并生效后（若组件行未立即出现箭头按钮，刷新页面 `Ctrl+R` 或重启桌面端以加载最新客户端模块），进入 **插件 → `dsh-plugins` → 默认「设置」标签页「包含的组件」列表 → 点击标题为「ChatGPT 订阅」的可点击行**（标题下方小字为 `chatgpt-subscription` 与 `dsh-chatgpt-sub`，行右侧带 `>` 箭头；它的无障碍标签是「配置 ChatGPT 订阅」，但可见文字就是「ChatGPT 订阅」）。进入后的页面包含「账号管理」「网络代理」「语言」「版本与更新」四张卡片：点击右上角 **「添加 ChatGPT 账号」** 后，会先在弹窗中填写 **「账号名称」** 并点 **「保存」**（名称为空时「保存」禁用），随后才会拉起默认浏览器进行 OpenAI 官方授权；在浏览器授权页允许**使用 ChatGPT 套餐额度**。官方预览面向具备资格的 **ChatGPT Plus / Pro** 账号（Free、Team、Enterprise、Edu 不在上游所述预览范围内）；模型同步后在对话模型选择器中按 `ChatGPT` 或 `ChatGPT · 账号名称` 选择模型。若浏览器弹窗被拦截，请允许 DSH 打开弹窗。
- **网络与代理**：「网络代理」默认模式是 **走系统代理（`system`）**。可选「直连」「走系统代理」「指定代理端口」：直连/系统代理切换立即保存生效；「指定代理端口」需填本机 HTTP 代理的地址与端口后点「保存」（或在端口框按 Enter），不支持 PAC 脚本和 SOCKS 代理（选系统代理时若系统只有 SOCKS/PAC 会显示对应不支持提示）。也可在 `~/.dsh/.env` 设置 `HTTPS_PROXY` 后**完整重启 DSH**。插件的所有出站请求走它自己的代理配置，不改系统或宿主全局搜索配置。
- **自更新与版本归属**：合集通过本地 `link:` 安装时，`dsh-chatgpt-sub` 真实路径位于合集目录的 `node_modules` 而非 `~/.dsh/profiles` 下，上游 `isLoadedAsProfilePlugin()` 返回 `false`，其内置自更新自动关闭（不会直接改写 `node_modules` 文件或争抢 profile lock）。此时页面里「版本与更新」卡片显示「当前环境不支持自动更新」（提示“源码或链接安装请用原来的安装方式更新”）且无自动更新按钮，属于**正常预期行为**。升级在合集目录运行 `pnpm install`（`^1.1.4` 范围解析最新兼容版）后重组并刷新页面生效。
- **数据目录**：账号索引、host-id 与代理设置等保存在 `~/.dsh/dsh-chatgpt-sub/`，凭据优先存 DSH 凭据库（旧账号兼容键 `chatgpt-sub/session`，多账号 `chatgpt-sub/session-N`）；移除合集不会自动删除这些本地数据或自动解绑，解绑前先在页面逐项操作。
- **兼容性**：上游 `1.1.4` 未声明 `engines.dsh` 白名单（不会被宿主版本门禁拦截）；Host 强注入 `credentials`、`settings`、`shell` 在当前 DSH `0.4.0-rc.2` 均已挂载，定时器与 `appAuth` 走可选注入，桌面端使用本机回调 + 浏览器官方 OAuth。

兼容目标 DSH 版本：`^0.3.0-rc.5 || ^0.4.0-rc.1`（覆盖 `0.3.0-rc.5` 至 `0.3.x`、`0.4.0-rc.1` 至 `0.4.x`；已在 DSH `0.4.0-rc.1` 上验证合集加载与插件激活）。各子插件自身的 `engines.dsh` 检查仍会独立执行。

## 重要注意事项

- **不要与单独安装的子插件并存**（其中 `worktree-mode` 默认停用，需与官方 `forge-bundle` 的工作树 UI 互斥开启）：本合集通过自己的 `cordis.patch.yml` 声明了 `dsh-vscode-connector`、`worktree`、`worktree-mode`、`workspace-permission`、`notify-me`、`workspace-virtual-groups`、`workspace-status`、`dsh-no-enter-send`、`dsh-context`、`chatgpt-subscription`、`ds-harness-remote` 以及合集自身桥接行 `dsh-plugins`。如果 profile 里还单独安装并启用了 `@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`@caorenmei/dsh-worktree-mode`、`@caorenmei/dsh-workspace-status`、`dsh-no-enter-send`、`dsh-context`、`dsh-chatgpt-sub` 或 `ds-harness-remote`（以及已移除的 `dsh-remote`、`dsh-mobile-plugin`、`dsh-group-status`）Bundle，同名行/服务/Provider/本地回调路由会被重复挂载，导致 Loader 行冲突、界面重复注入、`/workspace-permission` 命令或 `/_dsh/dsh-chatgpt-sub/*` 路由重复注册。请先移除独立 Bundle，只保留本合集。
- **`dsh-remote` 与 `dsh-mobile-plugin` 已移除**：自 `v0.5.0` 起本合集不再依赖或挂载 `dsh-remote`（行 `dsh-remote`）与 `dsh-mobile-plugin`（行 `dsh-mobile`）。
  - 移除 `dsh-remote` 的原因：`2.1.2`/`2.2.0`（含当前 GitHub `main`）的 `engines.dsh` 白名单只到 `0.4.0-alpha.1`，且 `workspaceFiles` 在 DSH 0.4 改用 `location` 与 `roots` 后会导致其远端文件路由静默失效（上游 issue #659，适配 PR #660 尚未合并发版）。如需恢复，请等上游发布明确支持 DSH 0.4.0-rc 的新版本后重新加入。
  - 移除后 `rw_*` 工具、`/dsh-remote/*` 路由、移动 API（`/api/mobile/v1`）及对应侧栏入口不再由本合集提供；`$DSH_HOME` 下已有的配置、凭据与数据文件不会自动删除。
- **DS Harness Remote（自 v0.7.0 恢复）**：采用上游 Host 模式和社区服务 `https://dsh.r2049.cn`。从侧栏底部 Remote 登录，在另一台设备使用同一账号并完成设备授权。设置请从「插件 → dsh-plugins → 包含的组件 → ds-harness-remote」进入，不要重复安装独立包。远程终端直接以本机用户身份执行命令，不受 Agent 审批限制，因此合集默认设置 `terminal.enabled: false`。卸载不会自动删除 `$DSH_HOME/ds-harness-remote` 下的设备数据。
- **DS-Bot 已移除**：本合集不再依赖 `ds-bot`，不再挂载 `bot`、`web-search-auto`、`web-fetch-auto` 行，也不再覆盖官方 `web` 行的 provider 配置或禁用官方 `ui-settings-general`；官方侧栏与官方设置壳已恢复。此前 DS-Bot 写入的 `$DSH_HOME/bot` 数据与 Bot Sessions 不会自动删除；如曾单独安装 `ds-bot` 或旧 `dsh-bot` Bundle，也请从 profile 中移除，以免继续占用 `bot` 行或设置壳。
- **插件页形态**：插件页只显示 `dsh-plugins` 一个合集 Bundle（含合集自身桥接行 `dsh-plugins` 在内的各插件行都收在它的详情页「包含的组件」列表里）；不再有独立的子 Bundle 条目。`dsh-chatgpt-sub` 的登录与管理界面通过桥接出现在标题为「ChatGPT 订阅」（行 id `chatgpt-subscription`）的子行详情页（`plugins.row.config` key `dsh-plugins#chatgpt-subscription`），而不是独立的 `dsh-chatgpt-sub` Bundle 页。合集自身桥接行 `dsh-plugins` 的开关需保持启用；关闭或移除整个合集 Bundle 将同时停用或移除合集挂载的所有行。
- **不包含的内容**：不打包第三方插件源码（全部外部子插件均通过 `dependencies` 从 GitHub 或 npm 安装），也不包含个人 `cordis.patch.yml` 里的模型供应商、API Key 环境变量名、默认模型或界面偏好设置。
- **依赖键命名（直接用上游真实包名，不造别名）**：`dependencies` 键与挂载行 `name` 直接使用上游实际发布的包名。`dsh-notify-me`、`dsh-no-enter-send`、`dsh-context`、`dsh-chatgpt-sub` 是上游真实的无 scope npm 包名，包内 `package.json` 的 `name`、客户端模块 `id` 与行 `name` 原生一致，因此直接声明，不使用 npm alias，也不需要 `patches/` 或 `patchedDependencies`。自有 `@caorenmei/*` 与 `@lkzc19/dsh-workspace-virtual-groups` 是上游真实 scoped 包名，继续原样声明；只有上游真正发布的 scoped 包名才带 `@`。
- **关闭并删除 `pnpm-lock.yaml`（不写死 `version`）**：`pnpm-workspace.yaml` 已设置 **`lockfile: false`**，`.gitignore` 已忽略 `pnpm-lock.yaml`，仓库**不生成也不提交锁文件**。这样就不存在锁文件在 `dependencies` 下自动把 `version` 写死为具体 commit SHA / 版本号的问题；每次运行 `pnpm install` 都会实时按 `#main` 分支与 npm 版本范围重新解析最新版本。注：若 `pnpm-workspace.yaml` 的 `minimumReleaseAgeExclude` 下出现 `dsh-notify-me@...` 等条目，那是 pnpm 11 自动写入的「发布龄 24 小时门禁豁免名单」而非版本锁定，版本超过发布时间 24 小时后可随时手动删掉这些条目。
- **GitHub 子依赖与自动构建**：`dsh-worktree-mode`、`dsh-workspace-permission` 和 `dsh-workspace-status` 的 `lib/` 构建产物不入库，通过各自 `package.json` 的 `prepare` 脚本在 `pnpm install` 拉取 git 依赖时自动构建；`pnpm-workspace.yaml` 的 `allowBuilds` 已按 `包名@git+https://github.com/...git` 键放行这三个仓库的构建。注意 `dsh-worktree-mode` 的 `prepare` 内部会再调用一次 `pnpm install`，因此执行 `pnpm install` 时 **PATH 中需要有可执行的 `pnpm` 命令**（本机若直接用 `node .../pnpm.mjs` 而没有全局 `pnpm`，请先放一个指向该 `pnpm.mjs` 的临时 `pnpm.cmd` 到 PATH 目录；DSH Desktop 自带 `resources/runtime/primary-runtime/dependencies/pnpm/bin/pnpm.mjs`）。`dsh-no-enter-send`、`dsh-notify-me`、`dsh-context`、`dsh-chatgpt-sub` 是 npm 预构建发布包，安装依赖时不会执行构建 `prepare` 脚本（`dsh-context` 源码里的 `prepare` 依赖 bun，仅在 npm 安装方式下天然规避；`dsh-chatgpt-sub` 连 `prepare` 都没有，只有 `prepublishOnly`），不需要新增 `allowBuilds`。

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

   **不要再单独添加这些子插件（`@caorenmei/dsh-vscode-connector`、`@caorenmei/dsh-workspace-permission`、`@caorenmei/dsh-worktree-mode`、`dsh-notify-me`、`@lkzc19/dsh-workspace-virtual-groups`、`@caorenmei/dsh-workspace-status`、`dsh-no-enter-send`、`dsh-context`、`dsh-chatgpt-sub`、`ds-harness-remote`）各自的 GitHub、npm 或本地 Bundle**，否则同一插件会被重复挂载。已移除的 `dsh-remote`、`dsh-mobile-plugin`、`ds-bot`/`dsh-bot` 与 `dsh-group-status` 不应再单独安装，除非明确决定脱离本合集独立使用。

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
- `dsh-notify-me` 使用 npm 版本范围 `^1.28.19` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `@lkzc19/dsh-workspace-virtual-groups` 使用 npm 版本范围 `^0.4.0` 跟踪 npm 兼容范围内的最新发布版本（不写死补丁版本号）；
- `@caorenmei/dsh-workspace-status` 使用 `github:caorenmei/dsh-workspace-status#main` 跟踪插件 GitHub 仓库的 **`main` 分支**；先推送插件改动，再刷新合集依赖；
- `dsh-no-enter-send` 使用 npm 版本范围 `^1.2.0` 跟踪兼容范围内的最新稳定发布版本（不写死补丁版本号），依赖键与行 `name` 直接用原生包名；
- `dsh-context` 使用 npm 版本范围 `^0.101.2` 跟踪 npm 兼容范围内的最新稳定发布版本（不写死补丁版本号），依赖键与行 `name` 直接用原生包名，保持从 npm 安装以避免上游基于 bun 的 `prepare` 脚本。
- `dsh-chatgpt-sub` 使用 npm 版本范围 `^1.1.4` 跟踪 npm 兼容范围内的最新稳定发布版本（不写死补丁版本号），依赖键用原生包名，行 `id` 沿用上游 `chatgpt-subscription`；通过合集 `link:` 安装时上游自更新自动关闭，统一由合集刷新依赖。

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
2. 在 `cordis.patch.yml` 的 `- insert:` 下同步增删插件行（`id` 保持唯一；`name` 写 `dependencies` 里的键名，即上游原生包名；如需默认配置可加 `config`）。若插件上游 bundle 补丁还包含非 `insert` 的行覆盖/禁用，也需在本合集补丁中同步，因为合集以依赖行方式挂载，不会自动套用子依赖的 bundle 补丁；不要重新加入旧 `dsh-group-status` 对 `ui-workspace`、DS-Bot 对 `ui-settings-general` 的禁用或对 `web` 的覆盖。若子插件只把配置/登录页注册在 `plugins.bundle.config`（key 为子插件包名）而未注册 `plugins.row.config` 或 `settings.section`，它在合集子行下不会自动出现配置入口；需像 `chatgpt-subscription` 一样通过合集自身行 `dsh-plugins`（`index.js` + `client.js`）把上游组件桥接到 `plugins.row.config` 的 `<合集包名>#<行id>` key 上。
3. 同步更新 `locale/zh.json`、`locale/en.json` 的 `meta.title` / `meta.description` 和本 README 的插件列表、默认状态与安装前提。合集包自身带 `dsh.client` 与 `./client` 导出时，`exports` / `files` 需包含 `index.js`、`client.js`（并保持 `./package.json` 导出，供 `client-modules` 按行解析包清单）。
4. 按语义化版本递增 `package.json` 的 `version`，在合集目录运行 `pnpm install` 刷新 `node_modules`（**不要提交 `pnpm-lock.yaml`**——已关闭生成并被 `.gitignore` 忽略）。
5. 提交并推送到 GitHub（提交前确保 profile 内只通过本合集安装这些插件，不存在重复挂载）。
