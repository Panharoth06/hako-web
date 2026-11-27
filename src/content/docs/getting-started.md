---
title: Getting Started
description: Install Hako on macOS, Windows, or Linux and connect to your first Docker host in under a minute.
order: 1
section: Guide
---

## 1. Install Hako

### macOS

```bash
brew install --cask panharoth06/tap/hako
```

Or install using the shell script:

```bash
curl -fsSL https://raw.githubusercontent.com/Panharoth06/hako/main/scripts/install.sh | sh
```

### Windows

```powershell
scoop bucket add panharoth06 https://github.com/Panharoth06/scoop-bucket
scoop install hako
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/Panharoth06/hako/main/scripts/install.sh | sh
```

Pass `--system` to install to `/usr/local/bin/hako` instead of `~/.local/bin/hako`, or `--uninstall` to remove it.

## 2. Connect to a Linux Docker Server

1. Verify you can SSH into your Linux server from a terminal (for example `ssh my-server`) and that your user has access to `/var/run/docker.sock`.
2. Open **Hako** and go to **Servers → Add Server → SSH**.
3. Pick a host imported from `~/.ssh/config` (or enter host, port, and username manually) and click **Connect**.

On first connection, Hako checks the remote CPU architecture (`amd64` or `arm64`), uploads the compressed `hako-agent` binary to `~/.cache/hako/hako-agent`, verifies its SHA-256 digest, and communicates over `stdin`/`stdout` (`--stdio`).

## 3. Updating Hako

- **In-app:** Hako checks signed releases on GitHub and notifies you when a new version is ready. Open **Settings → About → Check for Updates** to download and restart in-place.
- **Homebrew:** `brew upgrade --cask hako`
- **Scoop:** `scoop update hako`
- **`curl`:** Re-run the `install.sh` command above.
