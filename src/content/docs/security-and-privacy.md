---
title: Security & Privacy
description: How Hako handles local-first connections, OS Keychain credentials, SSH/mTLS verification, and local cache data.
order: 3
section: Guide
---

## 100% Local-First Architecture

Hako runs entirely on your desktop and communicates directly with your Linux Docker hosts:

- **No central backend or relay:** Container telemetry, logs, terminal sessions, and lifecycle actions flow directly between Hako and your server over SSH or mutual TLS.
- **No account required:** You never sign in to a hosted control plane.
- **No analytics telemetry:** Hako does not send usage tracking or telemetry beacons.

## Credential & Secret Storage

Sensitive credentials are never written to plain SQLite tables or unencrypted config files:

- **macOS:** macOS Keychain
- **Windows:** Windows Credential Manager
- **Linux:** Linux Secret Service

SSH keys/passphrases, mTLS client private keys, and pinned server certificate fingerprints are stored in your platform keychain. Local SQLite is used only for cached host metrics, container stats history, logs, and event history.

## Explicit Host Trust

### SSH Mode (`--stdio`)

- **Trust-On-First-Use (TOFU):** Host keys are checked against `known_hosts` on connect.
- **Mismatch rejection:** If a remote host's key changes unexpectedly, Hako rejects the connection instead of silently trusting it.
- **Existing SSH identities:** Uses your `~/.ssh/config`, `ProxyJump` bastions, and `ssh-agent` directly.
- **Verified agent upload:** Hako detects the server architecture (`amd64` or `arm64`), uploads `hako-agent` to `~/.cache/hako/hako-agent`, and verifies its SHA-256 digest before starting `--stdio`. When you disconnect, the process exits and frees all memory.

### Direct mTLS Mode (`:9443`)

- **TLS 1.3 mutual authentication:** Desktop clients generate ECDSA P-256 client certificates stored in your OS Keychain.
- **Pinned server fingerprint:** Hako pins the server's SHA-256 certificate fingerprint during enrollment.
- **One-time enrollment tokens:** Server enrollment requires generating a one-time token on the host (`sudo hako-agent enroll --role operator`).
- **Scoped RBAC:** Access is gated by role (`viewer`, `operator`, or `admin`).

## Secret Masking & Binary Verification

- **Masked environment variables:** Container environment variables are masked in the inspect view by default.
- **Release checksums:** Every official release on [GitHub Releases](https://github.com/Panharoth06/hako/releases) ships a `SHA256SUMS.txt` manifest, and in-app updates verify signed release manifests before restarting.

## Local Metrics & Cache Control

You can inspect or clear cached logs, events, and container stats history at any time under **Settings → Storage**.
