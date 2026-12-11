"""Text-to-image example for Flux 4 via BeatAPI (flux-3.1-image)."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    task = create_task({
        "model": DEFAULT_MODEL,
        "prompt": "Editorial studio product photograph of brushed titanium headphones resting on wet basalt stone.",
        "resolution": "1K",
        "aspect_ratio": "1:1",
        "quality": "quality",
        "output_format": "jpeg",
    })
    print("Submitted:", task["id"])
    print(json.dumps(wait_for_task(task["id"]), indent=2))
