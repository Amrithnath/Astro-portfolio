---
title: Mesh-Map (Bluetooth Mesh App)
live: https://mesh-map.y4glory.com/
github: https://github.com/Amrithnath/Bluetooth-mesh-app
client: Self
pubDate: 2026-02-27 00:00:00
updatedDate: 2026-12-19 00:00:00
img: /images/projects/mesh-map.webp
description: |
  A local-first, post-quantum encrypted proximity radar and offline multi-hop Bluetooth LE mesh chat system for finding friends in crowded venues (currently in invite-only private beta).
tech:
  - Rust
  - WebAssembly
  - Kotlin
  - Jetpack Compose
  - Bluetooth LE
  - TypeScript
  - React
  - Cloudflare Workers
  - Durable Objects
status: active
featured: true
tags:
  - rust
  - bluetooth
  - crypto
  - android
  - pwa
  - cloudflare
---

**Mesh-Map** (`v0.2.0-beta.15`, **currently in invite-only private beta**) is a local-first, post-quantum encrypted proximity radar and offline multi-hop Bluetooth Low Energy (BLE) mesh chat system designed for finding friends in crowded venues such as concerts, festivals, and campuses without relying on cell networks or app store gatekeeping.

## Architecture

- **Shared Rust PQC Core (`libs/pqc-core`):** A single Rust workspace implementing hybrid post-quantum key encapsulation (**ML-KEM-768 / FIPS 203 + X25519**), hybrid signatures (**ML-DSA-65 / FIPS 204 + Ed25519**), **ChaCha20-Poly1305** AEAD over authenticated CBOR `MessageEnvelope`s, and 16-byte HKDF rotating ephemeral BLE discovery tags (15-minute slots, zero static MAC or `ANDROID_ID`). Compiles to `pqc-wasm` (WebAssembly for the PWA), `pqc-jni` (Android JNI `.so`), and `pqc-ffi` (C ABI scaffold for a future native iOS TestFlight client).
- **Native Android App (`mobile-app/android`):** Kotlin + Jetpack Compose app (API 26–34) supporting offline BLE 5.0 Coded PHY Long Range (with automatic legacy 1M PHY fallback), GATT store-and-forward sync, interactive 2D radar + compass + hot/cold target finder, offline PQC mesh chat with 1-tap quick pings, offline QR group join, and SQLite persistence. Distributed directly as a signed `.apk` via `/download` and Obtainium.
- **Offline-First PWA & Opt-In Bridge (`web/`):** Vite + React + TypeScript PWA wired to `pqc-wasm` with Service Worker + IndexedDB, zero-knowledge `#join=` QR group join, 2-step offline QR WebRTC pairing over local Wi-Fi/hotspots, RSSI calibration studio, Chrome Web Bluetooth beacon scanning, and a multi-peer simulator. An optional, RAM-only Cloudflare Durable Object relay (`web/worker/`) bridges tiny (<200 B) ciphertext-only packets when brief cell signal exists.
- **Infrastructure & Research (`infra/`, `docs/`):** Optional HashiStack (Terraform, Nomad, Consul, Vault) templates for self-hosted TURN relays, plus RSSI calibration, triangulation, and privacy threat-model documentation.

## Highlights

- **Strict Offline-First Default:** Joining a group requires zero server contact (QR code, `#join=` URL fragment, or BLE GATT), and static hardware identifiers are never logged or broadcast.
- **Multi-Hop & Long-Range BLE:** Achieves ~15–40 m per hop on BLE 4.x 1M PHY and ~40–90 m in crowds (~100–250 m open line of sight) on BLE 5.0 Coded PHY, extended by walk-and-carry store-and-forward and the opt-in online bridge.
- **Cross-Platform Shared Cryptography:** Android, the web PWA, and the future iOS path share the same Rust wire format, hybrid PQC primitives, and rotating 16-byte BLE discovery tags.

## Screenshots

> **Private Beta:** [mesh-map.y4glory.com](https://mesh-map.y4glory.com/) is currently behind an invite-only private beta gate. The screenshots below preview the PWA onboarding and live Proximity Radar (running with the built-in multi-peer Demo Simulator).

![Mesh-Map proximity radar, hot/cold target finder, multi-hop peers, and rotating privacy ID](/images/projects/mesh-map-radar.webp)

Source code is public on [GitHub](https://github.com/Amrithnath/Bluetooth-mesh-app); live beta at [mesh-map.y4glory.com](https://mesh-map.y4glory.com/) (invite-only).
