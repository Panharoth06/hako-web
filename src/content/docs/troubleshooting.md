---
title: Troubleshooting & Uninstall
description: Resolve common macOS Gatekeeper, Linux FUSE, Docker socket permission, and local cache issues.
order: 4
section: Operations
---

## macOS Gatekeeper Warning

Release binaries are not yet Apple-notarized. If macOS displays _"Hako cannot be opened because the developer cannot be verified"_, remove the quarantine attribute once:

```bash
xattr -dr com.apple.quarantine /Applications/Hako.app
```

When installing via Homebrew, you can pass `--no-quarantine`:

```bash
brew install --cask --no-quarantine panharoth06/tap/hako
```

## Docker Permission Denied on Remote Linux

Ensure your SSH user can access `/var/run/docker.sock` (or uses rootless Docker):

```bash
sudo usermod -aG docker "$USER"
```

Open a new SSH session after adding your user to the `docker` group.

## Linux AppImage Fails to Start (`libfuse.so.2`)

Ubuntu 24.04+ and some newer distributions do not pre-install FUSE 2. Either install it:

```bash
sudo apt install libfuse2t64
```

Or extract and run the AppImage directly:

```bash
~/.local/bin/hako --appimage-extract && ./squashfs-root/AppRun
```

## Local Desktop Metrics & Cache

You can inspect or clear cached logs, events, and container stats history anytime under **Settings → Storage**.

## Uninstalling Hako

- **macOS (Homebrew):** `brew uninstall --cask hako` (add `--zap` to remove local app support/cache data)
- **macOS / Linux (`curl`):** `curl -fsSL https://raw.githubusercontent.com/Panharoth06/hako/main/scripts/install.sh | sh -s -- --uninstall`
- **Windows (Scoop):** `scoop uninstall hako`
