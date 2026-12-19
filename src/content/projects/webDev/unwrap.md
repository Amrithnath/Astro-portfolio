---
title: Unwrap
link: https://secret-santa.y4glory.com/
live: https://secret-santa.y4glory.com/
github: https://github.com/Amrithnath/Unwrap
client: Self
pubDate: 2026-12-02 00:00:00
updatedDate: 2026-12-19 00:00:00
img: /images/projects/unwrap.webp
description: |
  A zero-knowledge Secret Santa web app, REST API, and dual MCP server built in Rust on Cloudflare Workers and D1, featuring WebAuthn passkeys and end-to-end encrypted anonymous chat.
tech:
  - Rust
  - Cloudflare Workers
  - Cloudflare D1
  - WebAuthn
  - WebCrypto
  - TypeScript
  - MCP
  - Terraform
status: active
featured: true
tags:
  - rust
  - cloudflare
  - crypto
  - mcp
---

**Unwrap** (`v1.0.0-beta.1`) is a privacy-first Secret Santa web application, versioned REST API, and dual MCP server written in **Rust** (compiled to Wasm) and deployed on **Cloudflare Workers + D1**.

## Architecture

- **`crates/santa-core`:** Pure Rust domain and crypto engine compiling to both native and `wasm32-unknown-unknown` — festive slug generator (e.g. `frosty-reindeer-sleigh`), Hamiltonian cycle matching with exclusions, wire-compatible P-256 ECIES / AES-256-GCM / PBKDF2 crypto, phase state machine, `.ics` calendar export, and OpenAPI 3.1 schema.
- **`crates/santa-worker`:** Native Rust Cloudflare Worker (`workers-rs`) serving `/api/v1/*`, Remote Streamable HTTP MCP (`/mcp`), D1 SQLite storage, feature flags (`/api/v1/flags`), and static SPA assets.
- **`crates/santa-mcp`:** Native Rust local zero-knowledge stdio MCP binary performing client-side encryption and decryption over `/api/v1/*`.
- **`web/`:** Lightweight TypeScript + plain CSS SPA using native browser `crypto.subtle`, bundled by Vite and portable to any custom domain without code changes.

## Highlights

- **Zero-Knowledge Matching & Messaging:** Client-side P-256 ECDH ECIES and AES-256-GCM encryption (with fixed-length ciphertext padding and shuffled SQLite inserts) ensure neither the organizer nor the database operator can see who is gifting whom.
- **Unlinkable 2-Way Anonymous Chat:** End-to-end encrypted Santa ↔ Giftee messaging authenticated via opaque mailbox tokens with zero `participant_id` linkage in D1.
- **Per-Game Reveal Policy:** Games default to **Secret Forever** (no reveal manifest stored anywhere) or optional **Admin Reveal** verified via a salted SHA-256 commitment once every participant confirms shipping and unwrapping.
- **Pluggable Matching Algorithms:** Enforces `N >= 3` and supports **Single Cycle** (Hamiltonian cycle) and **Random Derangement** (multi-cycle of 3+) with pre-draw exclusions, audited redraws, and idempotent mutations.
- **Passwordless WebAuthn Passkeys:** Pure-Rust ES256 verification with WebAuthn PRF hardware-backed private key wrapping for 1-tap biometric sign-in and match decryption, alongside PII-minimal PIN + `#k=` recovery links.
- **AI Agent & API Ready:** Versioned REST API (`/api/v1/*` + OpenAPI 3.1), hosted Remote Streamable HTTP MCP server (`/mcp`), and the local zero-knowledge stdio MCP binary (`santa-mcp`).
- **Consensus Passphrase Recovery & Participant Resets:** Participant quorum polls (`floor(N/2) + 1`) can recover locked-out organizer access while the real admin retains veto power; admins can issue one-time participant reset links alongside self-service PIN rotation.
- **Hardened Retention & Operational Controls:** Automatic 30-day post-event and 60-day abandoned-game data retention policies, zero-PII aggregate `/ops` analytics, Cloudflare Workers Observability, and KV-backed feature flags.

## Screenshots

![Unwrap organizer console](/images/projects/unwrap-admin.webp)

![Unwrap locally decrypted match and encrypted two-way chat](/images/projects/unwrap-player-match.webp)

Live at [secret-santa.y4glory.com](https://secret-santa.y4glory.com/).
