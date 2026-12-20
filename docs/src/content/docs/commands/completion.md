---
title: completion
description: Generate shell completion scripts
---

Examples:
  go-cli-template completion bash > /etc/bash_completion.d/go-cli-template
  go-cli-template completion zsh > ~/.zsh/completion/_go-cli-template
  go-cli-template completion fish > ~/.config/fish/completions/go-cli-template.fish
  go-cli-template completion powershell > go-cli-template.ps1

## Usage

```bash
go-cli-template completion [bash|zsh|fish|powershell]
```

## Source

See [completion.go](https://github.com/imdevan/go-cli-template/blob/main/cmd/go-cli-template/completion.go) for implementation details.
