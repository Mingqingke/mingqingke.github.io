#!/usr/bin/env python3
"""当 github.com:443 连不上时，用 REST API 把一次提交推上去（blob → tree → commit → ref）。"""
import base64
import json
import os
import subprocess
import sys
import urllib.request

REPO = "Mingqingke/mingqingke.github.io"
TOKEN = os.environ["GH_TOKEN"]
API = "https://api.github.com"


def call(method, path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(API + path, data=data, method=method)
    req.add_header("Authorization", "Bearer " + TOKEN)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def main():
    message = sys.argv[1] if len(sys.argv) > 1 else "update"
    files = subprocess.check_output(["git", "diff", "--name-only", "HEAD~1", "HEAD"], text=True).split()
    if not files:
        print("no changes")
        return

    ref = call("GET", f"/repos/{REPO}/git/ref/heads/main")
    head = ref["object"]["sha"]
    commit = call("GET", f"/repos/{REPO}/git/commits/{head}")

    entries = []
    for f in files:
        with open(f, "rb") as fh:
            blob = call("POST", f"/repos/{REPO}/git/blobs", {
                "content": base64.b64encode(fh.read()).decode(),
                "encoding": "base64",
            })
        mode = "100755" if os.access(f, os.X_OK) else "100644"
        entries.append({"path": f, "mode": mode, "type": "blob", "sha": blob["sha"]})
        print("blob", f, blob["sha"][:8])

    tree = call("POST", f"/repos/{REPO}/git/trees", {"base_tree": commit["tree"]["sha"], "tree": entries})
    new_commit = call("POST", f"/repos/{REPO}/git/commits", {
        "message": message,
        "tree": tree["sha"],
        "parents": [head],
    })
    call("PATCH", f"/repos/{REPO}/git/refs/heads/main", {"sha": new_commit["sha"]})
    print("pushed commit", new_commit["sha"][:10], "files", len(entries))


if __name__ == "__main__":
    main()
