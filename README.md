# Flintmark

Flintmark brings Obsidian-style **Live Preview** to VS Code. Read a formatted note and edit it in the same tab. Click a heading to reveal its Markdown, change the title, then move the cursor away and the heading renders again. The file stays plain Markdown, so you can open it in Obsidian or review the changes in Git.

[Install](#install) · [Screenshot gallery](media/shots/README.md) · [Changelog](CHANGELOG.md) · [简体中文](README.zh-CN.md)

![An English reading note in Flintmark showing the causal path of a timestamped message](media/shots/hero.png)

Follow a message from one process to another in this reading note on Leslie Lamport’s 1978 paper. [English note](media/demo/distributed-systems/en/Logical%20Clocks.md) · [中文笔记](media/demo/distributed-systems/zh-CN/逻辑时钟.md) · [Original paper](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)

## Install

Use VS Code 1.89 or later, or a compatible desktop editor. In VS Code, search Extensions for **Flintmark** or install it from the terminal. [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=quboliu.flintmark)

```sh
code --install-extension quboliu.flintmark
```

For a manual install in VS Code, VSCodium, or Cursor, download the `.vsix` and run **Extensions: Install from VSIX...** in the Command Palette. [GitHub Releases](https://github.com/quboliu/flintmark/releases/latest)

Open a `.md` or `.markdown` file and run **Flintmark: Switch to Live View**. The **Live** / **Code** button in the status bar switches between the two views. To open Markdown this way by default, run **Flintmark: Set Live Preview as Default Markdown Editor**.

## Editing a note

| In the file | In Live Preview |
| --- | --- |
| Headings and tasks | Fold a section or tick a checkbox. Extended markers such as `[/]` and `[?]` distinguish work in progress from an open question. |
| Simple YAML frontmatter | Read fields, dates, and tags in **Properties**. Click the panel to edit the underlying YAML. |
| Tables and fenced code | Read formatted table cells and highlighted code. Use **Copy** to copy a code block. |
| Math and diagrams | Render inline and display math with KaTeX, diagrams from Mermaid fences, and sanitized SVG blocks. |
| Obsidian markup | Write callouts, `==highlights==`, footnotes, and `%% comments %%`. Comments appear when you edit them. |

Select a phrase and paste a URL to turn it into a Markdown link. With Copilot or Cursor, **Edit** opens the selected passage in the source editor for an inline edit, and **Add to Chat** attaches it to your conversation.

Live Preview uses the editor’s own document for saves and undo. A save includes pending edits from open preview panes and preserves LF or CRLF line endings. Notes over 300,000 characters remain editable as source text.

![A Chinese reading note on Raft in Catppuccin Mocha, with three server logs aligned by index](media/shots/zh-CN/raft-dark.png)

The Raft note embeds a diagram by filename. The dashed line marks the last entry held by a majority in this example. [Read the note](media/demo/distributed-systems/zh-CN/Raft%20日志.md) · [Ongaro and Ousterhout’s paper](https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro)

## Working with a vault

Open your notes folder as a workspace. In the sample **Logical Clocks** note, click **replicated log** to follow `[[Raft Log|replicated log]]`. Select **Logical Clocks** under **Backlinks** to return. If a linked note is missing, Flintmark offers to create it.

- Type `[[` for note names, `[[#` for headings in the current note, or the start of a tag such as `#proj` for matching tags.
- Select a heading in **Outline** or a task in **Todo** to jump to its line and keep typing.
- Paste or drop an image to save it beside the note. To use an image already in the vault, embed it by name. For example, `![[diagram.png|480]]` displays it at a width of 480 pixels.

![Outline, Todo, and Backlinks beside the reading checklist in the Raft note](media/shots/navigation.png)

You can edit while Flintmark indexes the workspace. Subsequent saves update the changed note. In large folders, use `ofm.workspaceIndex.exclude` to skip generated files. The index also respects enabled patterns in `files.watcherExclude` and `search.exclude`.

## Appearance

Choose **Things** (the default) or **Catppuccin** with **Flintmark: Select Theme**. Things headings scale with the prose size. Catppuccin follows the editor’s color mode with Latte for light and Mocha for dark.

By default, prose fills the pane. The screenshots use Hanyi Kongshan Kai W (汉仪空山楷 W) for English and Chinese. With the font installed, these settings reproduce the reading column.

```json
{
  "ofm.fontFamily": "HYKongShanKai, serif",
  "ofm.lineWidth": 56,
  "ofm.fontSize": 21
}
```

For separate prose and code fonts or custom AI commands, search Settings for `@ext:quboliu.flintmark`.

## Build and test

CI uses Node.js 20. From a local checkout, build the extension, run the unit tests, then open an Extension Development Host.

```sh
npm ci
npm run compile
npm run test:unit
code --new-window --extensionDevelopmentPath="$PWD" .
```

The release suite tests one packaged VSIX in VS Code, VSCodium, and Cursor on Ubuntu x64, macOS ARM64, and Windows x64 and ARM64. It checks saved file contents and exercises a workspace with 20,000 notes and 4,200 images. [Release tests](test/acceptance/README.md)

## Credits and license

Built with CodeMirror 6, Lezer, KaTeX, and Mermaid. Stephan Ango designed Things, Colin Eckert created its Obsidian port, and the Catppuccin palettes come from Catppuccin for Obsidian. [Third-party notices](THIRD-PARTY-NOTICES.md)

Flintmark is an independent project. Obsidian is a trademark of Dynalist Inc. [MIT License](LICENSE) © quboliu.
