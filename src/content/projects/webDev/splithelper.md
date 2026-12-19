---
title: SplitHelper
link: https://split.y4glory.com/
live: https://split.y4glory.com/
github: https://github.com/Amrithnath/splitnhow
client: Self
pubDate: 2026-12-03 00:00:00
updatedDate: 2026-12-19 00:00:00
img: /images/projects/splithelper.webp
description: |
  A zero-knowledge, offline-first expense splitting, settlement, and personal budgeting PWA backed by post-quantum hybrid encryption and a minimal Cloudflare Worker relay.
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
tags:
  - typescript
  - cloudflare
  - crypto
  - pwa
  - mcp
---

**SplitHelper** (branded **Splitty**, `v1.3.0-beta.1`) is a zero-knowledge, offline-first expense splitting, settlement, and personal budgeting PWA for groups, events, 1:1 pairs, and personal spending. All balances, expenses, receipts, and notification channel filters remain encrypted on-device while the relay stores only ciphertext and opaque metadata.

## Architecture

- **Shared Packages (`packages/`):** `@splithelper/protocol` (Zod wire & op schemas), `@splithelper/crypto` (Ed25519, hybrid X25519 + ML-KEM-768, AES-256-GCM, WebAuthn PRF), `@splithelper/ledger` (deterministic reducer, integer minor-unit math, settlement solver, CSV/XLSX import & export), and `@splithelper/sync` (monotonic offline outbox, WebSocket/HTTP reconciliation, `VaultDO` client).
- **Cloudflare Relay (`apps/worker`):** Cloudflare Worker with SQLite-backed `ContextDO` (monotonic `seq` ordering and WebSocket fan-out), `VaultDO` (encrypted multi-device sync), Cloudflare R2 ephemeral attachments, D1 analytics, and zero-dependency Web Push.
- **Consumer PWA (`apps/pwa`):** React + Mantine v7 + Dexie/IndexedDB offline-first PWA with a custom `injectManifest` Service Worker (`sw.ts`) for local decryption of push wake-ups.
- **Local E2EE Agent Tools (`apps/mcp-cli`):** Local CLI peer, MCP stdio server, and bearer-authenticated `127.0.0.1` HTTP API backed by an encrypted local SQLite cache.

## Highlights

- **Zero-Knowledge Post-Quantum E2EE:** Ed25519 op signatures, hybrid post-quantum **X25519 + ML-KEM-768 (FIPS 203)** epoch key wrapping, and AES-256-GCM with AAD; invite keys stay strictly in URL `#fragment`s and never reach the relay.
- **Exact Integer Currency Math:** Deterministic multi-currency ledger using `BigInt` / integer minor-unit math (zero IEEE-754 floats) preserving `sum(balances) === 0` across equal, exact-amount, percentage, ratio, Amount TBD, Split Later, and pending-invitee splits.
- **Zero-Knowledge Web Push Notifications:** Pure Web Crypto RFC 8291 (`aes128gcm`) + RFC 8292 (VAPID ES256) in `ContextDO` sends only opaque wake-ups; the Service Worker decrypts new ops on-device to filter **Expenses**, **Settlements**, **Votes**, and **Group & Members** channels with per-group mute.
- **Consensus-Gated Settlements & UPI:** Vote-gated minimum cash-flow debt simplification (automatically invalidated after newer balance-affecting ops), `upi://` deep links, scannable QR codes, and cash-flow graphs.
- **Offline-First UX & Multi-Device Recovery:** Mobile-first navigation, collapsible Spaces, 24-word BIP-39 recovery phrases, encrypted `.splithelper.json` backups, WebAuthn PRF biometric passkeys, QR device pairing, encrypted `VaultDO` sync, and Splitwise CSV / Excel (`.xlsx`) import & export.
- **Ephemeral Encrypted Attachments:** Client-encrypted R2 receipts with per-attachment AES-256-GCM keys, 7-, 30-, or 90-day TTLs cleaned up by a single Durable Object alarm, and immediate purge on `EventClosed`.

## Screenshots

![Splitty demo sandbox showing Spaces, group overview, and balances](/images/projects/splithelper-app.webp)

Live at [split.y4glory.com](https://split.y4glory.com/).
