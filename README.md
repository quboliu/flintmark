<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/brand/flintmark-wordmark-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="media/brand/flintmark-wordmark-light.png">
    <img src="media/brand/flintmark-wordmark-light.png" width="366" alt="Flintmark">
  </picture>
</h1>

<p align="center"><strong>Obsidian-style Markdown Live Preview for VS Code</strong></p>

<p align="center">
  <a href="docs/user-guide.md"><img src="https://img.shields.io/badge/Docs-User_manual-344249?style=for-the-badge" alt="User manual"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=quboliu.flintmark"><img src="https://img.shields.io/badge/VS_Code-Marketplace-326D95?style=for-the-badge" alt="VS Code Marketplace"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-386D56?style=for-the-badge" alt="MIT License"></a>
  <a href="https://github.com/quboliu"><img src="https://img.shields.io/badge/Built_by-quboliu-95622F?style=for-the-badge" alt="Built by quboliu"></a>
  <a href="README.zh-CN.md"><img src="https://img.shields.io/badge/Lang-%E4%B8%AD%E6%96%87-74536C?style=for-the-badge" alt="简体中文"></a>
</p>

Read and edit a note in one VS Code tab. Your files stay plain Markdown, ready to open in Obsidian or review in Git.

For illustrated walkthroughs of every feature and setting, see the **[Flintmark User Manual](docs/user-guide.md)**.

![A note with an embedded diagram and a callout in Live Preview](media/shots/hero.png)

## Install

In VS Code 1.89 or later, install **Flintmark** from Extensions or the command line.

~~~sh
code --install-extension quboliu.flintmark
~~~

Open a Markdown file and run **Flintmark: Switch to Live View** from the Command Palette. [Download a VSIX](https://github.com/quboliu/flintmark/releases/latest)

## Edit in place

Click a heading or a bold phrase to edit its Markdown. Move the cursor away to see it rendered again.

![Bold markers around the phrase being edited](media/shots/editing.png)

The **Properties** panel turns YAML frontmatter into readable fields for dates, lists, and tags.

![The Properties panel showing authors, a date, and tags](media/shots/properties.png)

## Navigate a vault

Type `[[` and choose a note from the workspace to insert a wikilink.

![Note names suggested after typing two opening brackets](media/shots/autocomplete.png)

Use **Outline** to jump to a heading, **Todo** to find a task, and **Backlinks** to see which notes link here.

![Outline, Todo, and Backlinks beside the open note](media/shots/navigation.png)

## Technical notes

KaTeX renders `$…$` inline and `$$…$$` as a display equation.

![An inline expression and two display equations typeset with KaTeX](media/shots/math.png)

A `mermaid` code fence renders a diagram inside the note.

![A Mermaid sequence diagram with two processes exchanging a message](media/shots/mermaid.png)

## AI editing

Select a passage and choose **Edit** to open it in source, or **Add to Chat** to attach it to Copilot or Cursor chat.

![The same passage selected in Live Preview and the source editor](media/shots/ai-source.png)

<a name="settings"></a>

[User manual](docs/user-guide.md) · [Settings](docs/user-guide.md#settings) · [Changelog](CHANGELOG.md)
