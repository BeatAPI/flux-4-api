<p align="center">
  <img src="assets/banner.svg" alt="Flux 4 / FLUX.4 API Starter Kit by BeatAPI" width="100%" />
</p>

# Flux 4 / FLUX.4 API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/flux-4-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/flux-4-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/flux-4-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/flux-4-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/flux-3-1-image-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/flux-4-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Black Forest Labs has not published a public FLUX 4 API yet. This repository does not fabricate FLUX 4 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **FLUX 3.1 Image** (`flux-3.1-image`) endpoint today (Fast 1K **$0.015**, Quality 1K **$0.03**, up to 4K, 10 free reference images), with a `BEATAPI_MODEL` override ready for Day-0 switching when FLUX 4 launches.

Zero-dependency **Python 3**, **Node.js 20+**, **TypeScript**, and **cURL** starter kit plus a local USD cost estimator and webhook receiver for calling **Flux 4 / FLUX.4** (`flux-3.1-image`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/images/tasks`).

- **Model Page & Docs:** [beatapi.io/flux-3-1-image-api](https://beatapi.io/flux-3-1-image-api)
- **66+ Verified Prompt Gallery (EN/ZH/JA):** [beatapi.io/flux-3-1-prompts](https://beatapi.io/flux-3-1-prompts)
- **Official Launch & SDK 3.8.0 Guide:** [What Is FLUX 3.1 Image? Fast vs Quality Modes, Pricing & Prompts](https://beatapi.io/blog/what-is-flux-3-1-image)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["BeatAPI Flux 4 Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=flux-3.1-image"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_image.py`](examples/text_to_image.py) — Generate 1K–4K PNG/JPEG images from text.
- [`examples/image_edit.py`](examples/image_edit.py) — Edit/composite reference images at up to 4K.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) — Strictly typed zero-dependency TypeScript client for Next.js, Express, and Workers.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) — Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for Flux 4?

| Capability | BeatAPI (`flux-3.1-image`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K Fast (flux-3.1-image): **$0.015**/img · 2K Fast (flux-3.1-image): **$0.04**/img · 4K Fast (flux-3.1-image): **$0.11**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Direct Black Forest Labs FLUX 3.1 Fast & Quality pricing with 10 free reference images and unified BeatAPI billing | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K Fast (flux-3.1-image)` | **$0.015** / image | Fast mode, up to 10 reference images at $0 extra |
| `2K Fast (flux-3.1-image)` | **$0.04** / image | Fast mode at native 2K |
| `4K Fast (flux-3.1-image)` | **$0.11** / image | Fast mode at native 4K |
| `1K Quality (flux-3.1-image)` | **$0.03** / image | Max detail & typography mode |
| `2K Quality (flux-3.1-image)` | **$0.06** / image | Max detail at native 2K |
| `4K Quality (flux-3.1-image)` | **$0.28** / image | Studio 4K Quality mode |

## Quick Start

```bash
git clone https://github.com/BeatAPI/flux-4-api.git
cd flux-4-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 5

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_image.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "flux-3.1-image",
    "prompt": "Editorial studio photo of cobalt glassware on travertine stone, morning sunlight.",
    "output_format": "jpeg",
    "resolution": "1K",
    "aspect_ratio": "1:1",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "flux-3.1-image",
    "prompt": "Minimalist ceramic studio macro shot in soft morning daylight.",
    "output_format": "jpeg",
    "resolution": "1K",
    "aspect_ratio": "1:1"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `flux-3.1-image` | Defaults to `flux-3.1-image`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–5,000 chars | Text-to-image or multi-image editing instruction. |
| `resolution` | `string` | `1K`, `2K`, `4K` | Native output size tier. |
| `aspect_ratio` | `string` | `21:9`, `2:1`, `16:9`, `3:2`, `7:5`, `4:3`, `5:4`, `1:1`, `4:5`, `3:4`, `5:7`, `2:3`, `9:16`, `1:2` | Explicit ratio (no `auto`; defaults to `1:1`). |
| `output_format` | `string` | `jpeg`, `png` | Output file encoding. |
| `quality` | `string` | `quality`, `fast` | Generation mode (quality vs fast). |
| `images` | `string[]` | 1–10 HTTPS URLs | Optional reference images for editing and composition remixing. |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=flux-3.1-image python3 examples/text_to_image.py
```

## Production Prompt & Workflow Cookbook (FLUX 3.1 Image / Flux 4 Watchlist)

Live `flux-3.1-image` on BeatAPI pairs **Black Forest Labs' sharpest typography and photorealism** with zero-cost multi-image references:

### Recipe 1: Fast-Draft → Quality-Hero Two-Stage Pipeline
- Iterate composition at `quality: "fast"`, `resolution: "1K"` (**$0.015/img**), then lock the winning prompt at `quality: "quality"`, `resolution: "2K"` (**$0.06/img**) or `4K` (**$0.28/img**):
  > *"Minimalist Swiss exhibition poster for 'AUTUMN ARCHITECTURE 2026', bold grotesque typography in matte black on warm cotton paper, dramatic raking sunlight."*

### Recipe 2: Zero-Cost 10-Reference Style & Brand Editing
- Pass up to 10 public HTTPS reference images (>= 256 px per side) via `images` — reference images are **never billed extra** on `flux-3.1-image`.

### Recipe 3: Exact Aspect Ratio Selection (14 Explicit Ratios)
- `flux-3.1-image` does not use `auto`: pick explicitly from `21:9`, `16:9`, `3:2`, `4:3`, `1:1`, `4:5`, `9:16`, or `1:2`, and choose `output_format: "png"` when lossless edges matter.

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `flux-3.1-image` (selectable live models: `flux-3.1-image`)
- Supports two explicit `quality` tiers: `"quality"` (default, strongest typography & micro-detail) and `"fast"` (up to 60% cheaper at 4K).
- Up to 10 reference images (each >= 256 px per side) can be supplied via `images` for editing or composition at $0 extra charge.
- No `"auto"` aspect ratio — text-to-image defaults to `"1:1"` and supports 14 explicit ratios from `"21:9"` to `"1:2"`.
- Supports `output_format: "jpeg"` (default) or `"png"` with automatic 100% refunds on failed jobs.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Flux 4 / FLUX.4 officially released yet?
No. Black Forest Labs (FLUX) has not launched a confirmed public `flux-4` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`flux-3.1-image`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Flux 4 via BeatAPI?
Live FLUX 3.1 Image on BeatAPI: Fast 1K $0.015 · 2K $0.04 · 4K $0.11; Quality 1K $0.03 · 2K $0.06 · 4K $0.28 (up to 10 refs free). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new Flux 4 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `flux-3.1-image` supports text-to-image and multi-image editing with up to **10 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python, Node.js, or TypeScript examples?
No. The Python 3 scripts (`urllib.request`), Node.js 20+ scripts (native `fetch`), and strict TypeScript client all use zero external runtime packages, so you can clone the repo and integrate immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/flux-3-1-image-api](https://beatapi.io/flux-3-1-image-api)
- **FLUX 3.1 Prompts Gallery:** [beatapi.io/flux-3-1-prompts](https://beatapi.io/flux-3-1-prompts)
- **BeatAPI/awesome-flux-3-1-prompts:** [github.com/BeatAPI/awesome-flux-3-1-prompts](https://github.com/BeatAPI/awesome-flux-3-1-prompts)
- **What Is FLUX 3.1 Image?:** [beatapi.io/blog/what-is-flux-3-1-image](https://beatapi.io/blog/what-is-flux-3-1-image)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/flux-4-mcp](https://github.com/BeatAPI/flux-4-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/flux-4-comfyui](https://github.com/BeatAPI/flux-4-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-flux-4](https://github.com/BeatAPI/n8n-nodes-flux-4)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
