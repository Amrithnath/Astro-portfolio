---
title: SplitHelper
link: https://split.y4glory.com/
live: https://split.y4glory.com/
github: https://github.com/Amrithnath/splitnhow
client: Self
pubDate: 2026-12-03 00:00:00
description: |
  A zero-knowledge, local-first expense and budgeting PWA for groups, events, pairs, and personal spending.
tech:
  - TypeScript
  - React
  - Mantine
  - Dexie
  - Cloudflare Workers
  - Durable Objects
  - Cloudflare R2
  - Cloudflare D1
  - WebCrypto
  - WebAuthn
  - MCP
status: active
featured: true
---

**SplitHelper** is a privacy-first expense system for groups, events, direct pairs, and personal budgets.

## Highlights

- **Zero-Knowledge E2EE:** Ed25519 identities, X25519 key agreement, and AES-256-GCM encryption with authenticated additional data (AAD) protect ledgers and attachments while the relay stores only ciphertext and opaque metadata.
- **Local-First Offline PWA:** A React + Mantine interface backed by Dexie/IndexedDB remains usable offline and reconciles changes through a durable sync outbox.
- **Consensus-Gated Settlements:** Vote-gated debt simplification requires configured approval and invalidates stale proposals after later balance-affecting operations.
- **Ephemeral Encrypted Attachments:** Client-encrypted Cloudflare R2 attachments support 7-, 30-, or 90-day TTLs and immediate purge on `EventClosed`.
- **Personal Budgeting:** Dedicated budgets and spend calendar views sit alongside group, event, and 1:1 ledgers.
- **Local E2EE Agent Tools:** A local MCP server, CLI peer, and `127.0.0.1` HTTP API operate against an encrypted local SQLite cache.

Live at [split.y4glory.com](https://split.y4glory.com/).
