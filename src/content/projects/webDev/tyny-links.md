---
title: TynyLinks
client: Tydy
pubDate: 2020-02-07 00:00:00
updatedDate: 2026-12-19 00:00:00
description: |
  A serverless custom URL shortener built at Tydy on AWS Lambda, API Gateway, and DynamoDB with collision-checked slug generation, profanity filtering, and click access logging.
tech:
  - Node.js
  - AWS Lambda
  - AWS API Gateway
  - Amazon DynamoDB
status: archived
featured: false
tags:
  - serverless
  - aws
  - nodejs
---

**TynyLinks** was a custom branded URL shortener built during my time at **Tydy** in collaboration with [Prayag MK](https://in.linkedin.com/in/prayagmk). Because it was created for a previous employer, the original deployment and source repository are not linked publicly; an updated standalone version may be published at a later date.

## Architecture

TynyLinks started as an Express + Handlebars web service and was refactored into a stateless serverless architecture on **AWS Lambda** behind **AWS API Gateway**, backed by **Amazon DynamoDB** (`AWS.DynamoDB.DocumentClient`):

- **Single Lambda Entrypoint (`index.js`):** Routes requests based on payload presence. Requests without a body are treated as redirect lookups (`GET /<slug>`), while requests carrying a JSON body create new short links (`POST`).
- **Redirect & Access-Logging Path (`routes/links.js`):** Strips the leading `/` passed by API Gateway, resolves the destination URL from DynamoDB, appends an access record (`path`, `url`, `timestamp`) to a dedicated DynamoDB log table, and returns an HTTP `302` redirect via the `Location` header (or `404` when the slug does not exist).
- **Link Creation Path (`routes/api.js`, `db/app.js`):** Validates whether the requested or generated slug is already taken (returning `409 Conflict` on collision) before writing the link item (`path`, `url`, `expires`, `expires_in`, creation timestamp, creator metadata, and `source`) to DynamoDB.

## How It Was Constructed

- **Dual-Mode Slug Generator (`app/generator/generate.js`):** Supports caller-supplied custom slugs as well as two automatic modes — readable word pairs via `moniker` and compact random identifiers via `shortid`.
- **Collision & Profanity Guards:** Automatically generated slugs are checked against DynamoDB for uniqueness, filtered against a profanity word list (`bad-words`), and rejected if they end with awkward trailing punctuation (`-` or `/`), retrying recursively until a clean, unused slug is produced.
- **Modular DynamoDB Layer (`db/`):** Separates client initialization (`db/ops/init.js`), existence checks (`db/check.js`, `db/ops/read.js`), link and access-log writes (`db/ops/create.js`), and UUID v4 API token issuance/expiry validation (`db/ops/create-key.js`) across three logical tables (links, access logs, and API keys).

## Collaborators

- [Prayag MK](https://in.linkedin.com/in/prayagmk)
