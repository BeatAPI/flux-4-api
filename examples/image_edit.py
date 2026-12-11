"""Multi-image editing example for Flux 4 via BeatAPI (flux-3.1-image)."""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    ref_image = os.environ.get("REF_IMAGE_URL", "https://example.com/product.png")
    task = create_task({
        "model": DEFAULT_MODEL,
        "prompt": "Place the product onto a sunlit marble countertop with soft botanical shadows while preserving label typography.",
        "images": [ref_image],
        "resolution": "2K",
        "aspect_ratio": "1:1",
        "quality": "quality",
        "output_format": "jpeg",
    })
    print("Submitted:", task["id"])
    print(json.dumps(wait_for_task(task["id"]), indent=2))
