<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/brand/flintmark-wordmark-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="media/brand/flintmark-wordmark-light.png">
    <img src="media/brand/flintmark-wordmark-light.png" width="366" alt="Flintmark">
  </picture>
</h1>

<p align="center"><strong>VS Code 里的 Obsidian 风格 Markdown 实时预览</strong></p>

<p align="center">
  <a href="docs/user-guide.zh-CN.md"><img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-344249?style=for-the-badge" alt="使用手册"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=quboliu.flintmark"><img src="https://img.shields.io/badge/VS_Code-Marketplace-326D95?style=for-the-badge" alt="VS Code Marketplace"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-386D56?style=for-the-badge" alt="MIT 许可证"></a>
  <a href="https://github.com/quboliu"><img src="https://img.shields.io/badge/Built_by-quboliu-95622F?style=for-the-badge" alt="Built by quboliu"></a>
  <a href="README.md"><img src="https://img.shields.io/badge/Lang-English-74536C?style=for-the-badge" alt="English"></a>
</p>

在同一个 VS Code 标签页里阅读和编辑笔记。文件保留为普通 Markdown，可以用 Obsidian 打开，也可以在 Git 中查看改动。

![实时预览中的 Markdown 笔记、插图和提示块](media/shots/zh-CN/hero.png)

## 安装

在 VS Code 1.89 或更高版本的扩展视图中搜索 **Flintmark**，或用命令行安装。

~~~sh
code --install-extension quboliu.flintmark
~~~

打开 Markdown 文件，在命令面板运行 **Flintmark: Switch to Live View**。[下载 VSIX](https://github.com/quboliu/flintmark/releases/latest)

## 就地编辑

点击标题或粗体文字即可修改 Markdown 标记，移开光标后恢复排版。任务可以直接勾选，表格单元格也能直接编辑。

![正在编辑的粗体文字显出 Markdown 标记](media/shots/zh-CN/editing.png)

## 在笔记库中导航

输入 `[[` 即可链接到另一篇笔记。用 **Outline** 跳到标题，用 **Todo** 定位待办，用 **Backlinks** 查看哪些笔记引用了当前文件。

![笔记旁显示大纲、待办和反向链接](media/shots/zh-CN/navigation.png)

## 技术笔记

Mermaid 图、KaTeX 公式、带语法高亮的代码块和图片都能在正文中直接显示。

![笔记中渲染的 Mermaid 消息时序图](media/shots/zh-CN/mermaid.png)

<a name="设置"></a>

[使用手册](docs/user-guide.zh-CN.md) · [设置](docs/user-guide.zh-CN.md#设置) · [AI 编辑](docs/user-guide.zh-CN.md#把选区交给-ai) · [版本记录](CHANGELOG.md)
