#!/usr/bin/env bash
set -euo pipefail

: "${BEATAPI_API_KEY:?Set BEATAPI_API_KEY from https://beatapi.io/dashboard/apikeys}"
MODEL="${BEATAPI_MODEL:-flux-3.1-image}"

# 1. Create generation task
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer ${BEATAPI_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "'"${MODEL}"'",
    "prompt": "Clean studio macro shot of artisan ceramic matcha bowls in soft morning light.",
    
    "resolution": "1K",
    "aspect_ratio": "1:1"
  }'

# 2. Poll result (replace task_id)
# curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" -H "Authorization: Bearer ${BEATAPI_API_KEY}"
