<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/brand/flintmark-wordmark-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="media/brand/flintmark-wordmark-light.png">
    <img src="media/brand/flintmark-wordmark-light.png" width="366" alt="Flintmark">
  </picture>
</h1>

<p align="center"><strong>VS Code 里的 Obsidian 风格 Markdown 实时预览</strong></p>

<p align="center">
  <a href="media/shots/README.md"><img src="https://img.shields.io/badge/Documentation-344249?style=for-the-badge" alt="图文指南"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=quboliu.flintmark"><img src="https://img.shields.io/badge/VS_Code-Marketplace-326D95?style=for-the-badge" alt="VS Code Marketplace"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-386D56?style=for-the-badge" alt="MIT 许可证"></a>
  <a href="https://github.com/quboliu"><img src="https://img.shields.io/badge/Built_by-quboliu-95622F?style=for-the-badge" alt="Built by quboliu"></a>
  <a href="README.md"><img src="https://img.shields.io/badge/Lang-English-74536C?style=for-the-badge" alt="English"></a>
</p>

打开 Markdown 笔记就能直接阅读。点击句子可以修改标记，点击双链可以打开另一篇笔记，待办也能就地勾选。Flintmark 保存的是普通 Markdown，可以带回 Obsidian，也可以在 Git 里逐行查看改动。

[安装](#安装) · [写作与修改](#写作与修改) · [表格、代码与图解](#表格代码与图解) · [在笔记库中导航](#在笔记库中导航) · [切换主题](#切换主题) · [把选区交给 AI](#把选区交给-ai) · [设置](#设置)

![用汉仪空山楷排印的逻辑时钟笔记，图中一条消息从进程 P 到达进程 Q](media/shots/zh-CN/hero.png)

这组示例沿着 Lamport 的论文追踪一条消息，再沿着 Raft 的论文追踪一个已提交的日志条目。用 VS Code 打开示例所在的笔记文件夹，就可以自己操作图里的双链、任务和图解。 [逻辑时钟](media/demo/distributed-systems/zh-CN/%E9%80%BB%E8%BE%91%E6%97%B6%E9%92%9F.md) · [Raft 日志](media/demo/distributed-systems/zh-CN/Raft%20%E6%97%A5%E5%BF%97.md)

## 安装

在 VS Code 1.89 或更高版本中打开扩展视图，搜索 **Flintmark** 即可安装，也可以在终端运行下面的命令。 [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=quboliu.flintmark)

~~~sh
code --install-extension quboliu.flintmark
~~~

在 VS Code、VSCodium 或 Cursor 中手动安装时，先下载 VSIX，再运行 **Extensions: Install from VSIX...**。打开 Markdown 文件，选择 **Flintmark: Switch to Live View** 即可阅读。 [GitHub Releases](https://github.com/quboliu/flintmark/releases/latest)

### 把实时预览设为默认

打开 `.md` 或 `.markdown` 文件。在命令面板运行 **Flintmark: Set Live Preview as Default Markdown Editor**，右下角出现确认提示后，两种扩展名的笔记都会默认用实时预览打开。

![把实时预览设为默认的实际界面](media/shots/zh-CN/default-editor.png)

### 在预览和源码间切换

点击状态栏的 **Live**，就能看到示意图对应的 Markdown。再点 **Code** 回到预览。命令面板里也可以运行 Flintmark 的 **Switch to Code View** 和 **Switch to Live View**。

![在预览和源码间切换的实际界面](media/shots/zh-CN/source.png)

## 写作与修改

### 在光标处展开 Markdown

点击段首的粗体句，包住这段文字的 `**` 会显现。把光标移到下一段，原句就恢复粗体排版。

![在光标处展开 Markdown的实际界面](media/shots/zh-CN/editing.png)

### 用普通 Markdown 写一段推演

这段推演用下划线式标题（Setext）开头，接着是引用、有序列表、分隔线和无序列表。粗体标出发送事件，斜体标出接收事件，行内代码给出计算规则，删除线划掉不成立的推断。

![用普通 Markdown 写一段推演的实际界面](media/shots/zh-CN/markdown-basics.png)

### 用快捷键给选区排版

选中短语后，`Ctrl+B` 加粗，`Ctrl+I` 设为斜体，`Ctrl+E` 设为行内代码，`Ctrl+Shift+X` 加删除线，`Ctrl+K` 插入链接。macOS 将 `Ctrl` 换成 `⌘`。图中给第一条无序列表里的文字加了粗体。

![用快捷键给选区排版的实际界面](media/shots/zh-CN/format-shortcuts.png)

### 阅读高亮、标签和脚注

用 `==` 标出希望记住的短语，`#causality` 这样的标签会被单独着色。段末的 `[^tie]` 是脚注标记，对应的说明写在下方。

![阅读高亮、标签和脚注的实际界面](media/shots/zh-CN/inline.png)

### 把写给自己的批注留在原文里

把写作提醒放在两个 `%%` 之间。平时读笔记时它会收起，把光标移入就能继续修改。打开 Markdown 源文件的人也能看到这条批注。

![把写给自己的批注留在原文里的实际界面](media/shots/zh-CN/comments.png)

### 把网址粘贴到选中的文字上

选中文字再粘贴一个网址，所选文字会成为链接标题，网址会写入 Markdown 的圆括号。图中粘贴的是 Lamport 论文的 DOI。

![把网址粘贴到选中的文字上的实际界面](media/shots/zh-CN/smart-paste.png)

### 在实时预览里查找和替换

按 `Ctrl+F`（macOS 为 `⌘F`）查找当前笔记。用前后按钮逐处查看，也可以在替换框里输入新文字，替换一处或全部匹配。

![在实时预览里查找和替换的实际界面](media/shots/zh-CN/find.png)

### 把 YAML 读成属性面板

Raft 笔记以 YAML frontmatter 开头。**Properties** 将论文标题、作者、阅读日期和标签集中显示，作者列表和标签会拆成独立的小项。

![把 YAML 读成属性面板的实际界面](media/shots/zh-CN/properties.png)

### 修改属性对应的 YAML

将光标移入笔记开头的 frontmatter，就能编辑字段名和字段值。回到正文即可看到更新后的面板。复杂的 YAML 写法可以直接在源码中编辑。

![修改属性对应的 YAML的实际界面](media/shots/zh-CN/property-source.png)

### 勾选任务并区分中间状态

直接点击复选框就会更新原文。除了 `[ ]` 未开始、`[x]` 完成，这份清单还用 `[/]` 表示进行中、`[?]` 表示有疑问、`[>]` 表示已转交、`[-]` 表示已取消。

![勾选任务并区分中间状态的实际界面](media/shots/zh-CN/tasks.png)

### 沿标题折叠章节

点击标题左侧的折叠标记，就能收起这一节，接着读下一节。再次点击即可展开。

![沿标题折叠章节的实际界面](media/shots/zh-CN/outline.png)

### 保存、撤销与重做

实时预览和源码编辑器共用 VS Code 的文档和撤销历史。图中的清单改动同时出现在两个窗格中。可以直接在预览里保存、撤销和重做，文件原有的 LF 或 CRLF 换行符也会保留。

![保存、撤销与重做的实际界面](media/shots/zh-CN/save-undo.png)

### 继续编辑超长笔记

笔记超过 300,000 个字符时，Live 标签页会显示可编辑的 Markdown 源文。图中是一份长日志，可以直接看到每条记录里的 `**` 和反引号。

![继续编辑超长笔记的实际界面](media/shots/zh-CN/large-note.png)

## 表格、代码与图解

### 区分说明、提示与疑问

用 `> [!note]`、`> [!tip]` 或 `> [!question]` 开始引用块。图中的三种提示块分别说明进程内顺序、消息带来的因果关系，以及何时应把两个事件视为独立。

![区分说明、提示与疑问的实际界面](media/shots/zh-CN/callouts.png)

### 阅读 GFM 表格

表格把索引、任期、命令和副本数一一对齐。单元格保留行内排版，第三条记录的索引加了粗，保存这条记录的服务器用高亮标出。

![阅读 GFM 表格的实际界面](media/shots/zh-CN/table.png)

### 直接编辑表格单元格

点击单元格就能修改里面的 Markdown，图中直接显示了高亮标记 `==`。按 `Enter` 或 `Tab`，或移出单元格即可提交。按 `Esc` 可还原本次修改。

![直接编辑表格单元格的实际界面](media/shots/zh-CN/table-edit.png)

### 阅读并复制围栏代码

在代码围栏后写上 `python` 等语言名，代码会按语法着色。点击 **Copy** 就能复制整段代码，方便运行或引用。

![阅读并复制围栏代码的实际界面](media/shots/zh-CN/code.png)

### 排版行内公式与独立公式

句中公式用 `$…$`，独立公式用 `$$…$$`。图中用 KaTeX 排出了时钟条件，以及接收方如何从 1 前进到 3 的算式。

![排版行内公式与独立公式的实际界面](media/shots/zh-CN/math.png)

### 用 Mermaid 绘制时序图

在 `mermaid` 代码围栏中描述消息，Flintmark 就会画出 P 与 Q 之间的时序图。回到围栏中可以修改参与者、标注和消息顺序。

![用 Mermaid 绘制时序图的实际界面](media/shots/zh-CN/mermaid.png)

### 在笔记里直接写 SVG 图

内联 SVG 画出了 `(3, P)` 与 `(3, Q)` 的排序。Flintmark 会先清理 SVG 标记，再在正文中显示图形。

![在笔记里直接写 SVG 图的实际界面](media/shots/zh-CN/svg.png)

### 按路径或文件名嵌入图片

开篇的时钟图用标准 Markdown 相对路径引用，日志图则只写库中的文件名。`![[diagram.png|480]]` 指定 480 像素宽，`![[diagram.png|480x240]]` 同时指定宽高。示例里的日志图实际保存在子目录中。

![按路径或文件名嵌入图片的实际界面](media/shots/zh-CN/images.png)

### 从剪贴板粘贴图片

将剪贴板里的图片粘贴进笔记，Flintmark 会把图片保存到笔记旁边，并在光标处插入 `![[…]]`。左侧资源管理器里可以看到新增的文件。

![从剪贴板粘贴图片的实际界面](media/shots/zh-CN/attachment.png)

### 把图片拖到指定行

把图片文件拖到目标段落，松手的位置会插入图片。原始附件保存在笔记旁。如果已有同名文件，Flintmark 会另取文件名。

![把图片拖到指定行的实际界面](media/shots/zh-CN/drop-image.png)

## 在笔记库中导航

### 用 Outline 跳到某一节

点击活动栏里的 Flintmark **F** 图标。**Outline** 按层级列出当前笔记的标题，点击「阅读清单」就能把光标移到这一节。下方还能看到 **Todo** 和 **Backlinks**。

![用 Outline 跳到某一节的实际界面](media/shots/zh-CN/navigation.png)

### 从 Todo 跳到待办原文

**Todo** 按原文顺序列出任务，同时显示状态标记和行号。点击「把条目 z 应用到状态机」就能跳到对应行，继续修改或勾选。

![从 Todo 跳到待办原文的实际界面](media/shots/zh-CN/todo-jump.png)

### 沿反向链接返回引用笔记

**Backlinks** 列出引用当前笔记的文件。从 Raft 笔记中点「逻辑时钟」，就会打开那篇笔记，侧栏也会更新为指向《逻辑时钟》的引用。

![沿反向链接返回引用笔记的实际界面](media/shots/zh-CN/backlink.png)

### 刷新指定侧栏

大纲和待办会随文档编辑更新，反向链接则跟随笔记库里的引用关系。需要手动刷新时，可以点各视图的刷新箭头，也可以从命令面板选择图中的三条 **Refresh** 命令。

![刷新指定侧栏的实际界面](media/shots/zh-CN/sidebar-commands.png)

### 在源码中按标题定位

在 Code 视图按 `Ctrl+Shift+O`（macOS 为 `⌘⇧O`），即可在 **Go to Symbol in Editor** 的列表里按标题跳转。这些标题也可用于 VS Code 自带的大纲和面包屑导航。

![在源码中按标题定位的实际界面](media/shots/zh-CN/source-outline.png)

### 补全笔记名

用 VS Code 打开整个笔记文件夹，输入 `[[` 就会列出可补全的笔记名。可以用 `[[Raft 日志|复制日志]]` 自定义显示文字。链接带有标题或块标识时，也能解析到对应的笔记文件。

![补全笔记名的实际界面](media/shots/zh-CN/autocomplete.png)

### 补全当前笔记的标题

输入 `[[#`，从当前笔记的标题列表中选择一项即可插入。如果想立刻跳到那一节，可以直接点 **Outline** 里的标题。

![补全当前笔记的标题的实际界面](media/shots/zh-CN/heading-completion.png)

### 复用笔记库里已有的标签

输入 `#c` 等前缀，会看到来自整个笔记库的候选标签，方便沿用相同拼写。首次扫描期间就可以继续编辑，之后保存笔记时会更新相应的索引条目。

![复用笔记库里已有的标签的实际界面](media/shots/zh-CN/tag-completion.png)

### 打开嵌入笔记或论文原文

`![[Raft 日志|Raft 阅读笔记]]` 会显示为可点击的笔记入口。普通 Markdown 链接也能打开相对路径的笔记或外部网址，尖括号里的 DOI 网址会自动显示成链接。

![打开嵌入笔记或论文原文的实际界面](media/shots/zh-CN/note-embed.png)

### 从尚不存在的双链创建笔记

点击 `[[日志压缩]]` 这样的未解析双链。选择 **Create note**，Flintmark 会在当前笔记旁创建并打开对应的 Markdown 文件。

![从尚不存在的双链创建笔记的实际界面](media/shots/zh-CN/new-note.png)

## 切换主题

### 选择 Things 或 Catppuccin

打开笔记后运行 **Flintmark: Select Theme**，列表会标出当前选择。Things 和 Catppuccin 都会跟随编辑器的深浅色模式。

![选择 Things 或 Catppuccin的实际界面](media/shots/zh-CN/theme-picker.png)

### 深色模式下的 Things

Things 是默认主题。下面是它在深色模式下的标题、引用和列表，首页开篇的时钟图则展示了浅色模式。

![深色模式下的 Things的实际界面](media/shots/zh-CN/things-dark.png)

### 用 Latte 阅读同一篇笔记

选择 Catppuccin，并将编辑器切到浅色主题，即可使用 Latte。图里保留了同一条消息轨迹，可以直接比较标题和提示块的配色。

![用 Latte 阅读同一篇笔记的实际界面](media/shots/zh-CN/latte.png)

### 用 Mocha 阅读同一篇笔记

编辑器切到深色后，Catppuccin 会使用 Mocha。笔记和插图相同，正文背景与文字配色随之变化。

![用 Mocha 阅读同一篇笔记的实际界面](media/shots/zh-CN/showcase.png)

### 在深色主题中阅读日志图

第二篇示例把三台服务器的 Raft 日志按索引对齐。虚线落在第三项之后。主节点和一台跟随者都已保存这个属于当前任期的条目。

![在深色主题中阅读日志图的实际界面](media/shots/zh-CN/raft-dark.png)

## 把选区交给 AI

Flintmark 可以把笔记选区交给 VS Code 里的 Copilot，也可以交给 Cursor 自带的聊天或行内编辑。下面用 VS Code 演示。

### 选中要交给 AI 的一段文字

在实时预览中选中文字，会出现 **Edit** 和 **Add to Chat**。Flintmark 会把这段文字在源文件中的确切范围交给宿主编辑器，供其中的 AI 工具使用。

![选中要交给 AI 的一段文字的实际界面](media/shots/zh-CN/ai.png)

### 在源码中编辑同一段选区

点击 **Edit**，或运行 **Flintmark: Edit Selection with AI (bridge to source)**。图中源码在笔记旁打开，选区仍对应同一段文字。是否自动启动宿主的行内编辑由 Trigger 设置控制。

![在源码中编辑同一段选区的实际界面](media/shots/zh-CN/ai-source.png)

### 将选区附加到聊天草稿

点击 **Add to Chat**，或运行 **Flintmark: Add Selection to AI Chat**。图中接收规则已经作为文件与行号附加到 VS Code 的输入框，接下来可以自行输入并发送问题。

![将选区附加到聊天草稿的实际界面](media/shots/zh-CN/ai-chat.png)

### 从源码返回实时预览

选 **Return to Live Preview** 可回到排版后的笔记。若要接纳宿主提供的修改再返回，选 **Accept AI Edit & Return to Live Preview**。

![从源码返回实时预览的实际界面](media/shots/zh-CN/ai-return.png)

### 查看宿主实际提供的 AI 命令

运行 **Flintmark: Dump AI Commands (debug)**，输出面板的 **Flintmark AI** 会列出识别到的宿主以及编辑、聊天和接受修改所用的命令。以后可用 **Flintmark: Show AI Log** 再次打开该面板。

![查看宿主实际提供的 AI 命令的实际界面](media/shots/zh-CN/ai-log.png)

## 设置

打开 VS Code 设置，搜索 `@ext:quboliu.flintmark` 就能看到 Flintmark 的全部设置。也可以像下面这样，输入 `@id:` 加完整设置名直接定位。每张图右侧是设置控件，左侧保留了实际笔记。

### 主题

`ofm.theme` · 默认值为 `things`。选 `catppuccin` 后，浅色使用 Latte，深色使用 Mocha。命令面板中的主题选择器修改的也是这一项。

![VS Code 设置中的 ofm.theme 与左侧实时预览](media/shots/zh-CN/setting-theme.png)

### 正文字体

`ofm.fontFamily` · 用 CSS 字体列表设置标题与正文。留空时跟随主题。截图使用汉仪空山楷 W，对应的字体家族名是 `HYKongShanKai`。

![VS Code 设置中的 ofm.fontFamily 与左侧实时预览](media/shots/zh-CN/setting-prose-font.png)

### 正文字号

`ofm.fontSize` · 可设为 8 到 72 像素。默认值 `0` 表示在编辑器字号上加 2 像素，图中的阅读笔记使用 `21`。

![VS Code 设置中的 ofm.fontSize 与左侧实时预览](media/shots/zh-CN/setting-prose-size.png)

### 正文栏宽

`ofm.lineWidth` · 默认值 `0` 让正文铺满窗格，两侧保留固定边距。设为 `20` 到 `240` 之间的数值即可限制居中正文栏的最大宽度，单位为 `rem`。示例使用 `56`。

![VS Code 设置中的 ofm.lineWidth 与左侧实时预览](media/shots/zh-CN/setting-line-width.png)

### 代码字体

`ofm.monospaceFontFamily` · 单独设置行内代码、代码块和 frontmatter 的字体列表。留空会采用 VS Code 编辑器字体，修改这一项不会改变正文字体。

![VS Code 设置中的 ofm.monospaceFontFamily 与左侧实时预览](media/shots/zh-CN/setting-code-font.png)

### 从索引中排除目录

`ofm.workspaceIndex.exclude` · 添加 `**/generated/**` 这样的工作区相对匹配规则，就能让笔记和图片索引跳过该目录。默认规则已覆盖常用缓存、构建和依赖目录。`files.watcherExclude` 与 `search.exclude` 中已启用的规则也会生效。

![VS Code 设置中的 ofm.workspaceIndex.exclude 与左侧实时预览](media/shots/zh-CN/setting-index-exclude.png)

### 触发行内编辑

`ofm.ai.trigger` · 默认 `auto` 会在打开源码选区后调用宿主的行内 AI 命令。若希望自行启动编辑器的 AI，可选 `manual`。

![VS Code 设置中的 ofm.ai.trigger 与左侧实时预览](media/shots/zh-CN/setting-ai-trigger.png)

### 源码窗格的位置

`ofm.ai.sourceLayout` · 默认 `replace` 在当前编辑器组打开选中的源码。改为 `beside`，就能把实时预览和源码并排显示。

![VS Code 设置中的 ofm.ai.sourceLayout 与左侧实时预览](media/shots/zh-CN/setting-ai-source-layout.png)

### 把选区交给聊天的方式

`ofm.ai.chatBridge` · 默认 `split` 会短暂打开侧边编辑器以附加选区。`inplace` 会将当前标签短暂切到源码，完成后再切回实时预览。

![VS Code 设置中的 ofm.ai.chatBridge 与左侧实时预览](media/shots/zh-CN/setting-ai-chat-bridge.png)

### 指定行内 AI 命令

`ofm.ai.triggerCommand` · 留空会自动识别宿主的编辑命令。也可以填写当前编辑器已注册的命令 ID，例如 VS Code 的 `inlineChat.start`。

![VS Code 设置中的 ofm.ai.triggerCommand 与左侧实时预览](media/shots/zh-CN/setting-ai-trigger-command.png)

### 指定添加到聊天的命令

`ofm.ai.chatCommand` · 留空会自动选择当前宿主的聊天命令。也可以指定已注册、能够接收选区的命令 ID，VS Code 可使用 `workbench.action.chat.attachSelection`。

![VS Code 设置中的 ofm.ai.chatCommand 与左侧实时预览](media/shots/zh-CN/setting-ai-chat-command.png)

### 记录 AI 选区交接

`ofm.ai.debugLog` · 默认关闭。临时打开后，可以看到选区如何移到源码编辑器，以及宿主实际执行了哪条命令。运行 **Flintmark: Show AI Log** 即可查看。

![VS Code 设置中的 ofm.ai.debugLog 与左侧实时预览](media/shots/zh-CN/setting-ai-debug-log.png)

## 本地开发

CI 使用 Node.js 20。在仓库目录安装依赖、编译扩展并运行单元测试后，可以启动扩展开发宿主。

~~~sh
npm ci
npm run compile
npm run test:unit
code --new-window --extensionDevelopmentPath="$PWD" .
~~~

发布测试会在 VS Code、VSCodium 和 Cursor 中核对保存后的文件内容，并覆盖含 20,000 篇笔记和 4,200 张图片的工作区。 [发布测试](test/acceptance/README.md) · [版本记录](CHANGELOG.md)

## 致谢与许可

示例取材于 Leslie Lamport 1978 年的逻辑时钟论文，以及 Diego Ongaro 和 John Ousterhout 2014 年的 Raft 论文。两篇阅读笔记及配图专为这份指南编写。 [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) · [In Search of an Understandable Consensus Algorithm](https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro)

Flintmark 使用 CodeMirror 6、Lezer、KaTeX 和 Mermaid。Things 由 Stephan Ango 设计，Colin Eckert 将它移植到 Obsidian。Catppuccin 的配色来自 Catppuccin for Obsidian。 [第三方声明](THIRD-PARTY-NOTICES.md)

Flintmark 是独立项目，Obsidian 是 Dynalist Inc. 的商标。 © quboliu · [MIT](LICENSE)
