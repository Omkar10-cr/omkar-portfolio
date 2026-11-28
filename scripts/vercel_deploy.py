#!/usr/bin/env python3
"""Deploy a static build directory to an existing Vercel project.

Reads credentials from the environment (VERCEL_TOKEN) so nothing secret is
written to disk or printed. Uses Vercel's two-step file upload API: upload each
file by SHA-1 digest, then create a deployment that references those digests.
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request

TOKEN = os.environ.get("VERCEL_TOKEN", "")
TEAM_ID = os.environ.get("VERCEL_TEAM_ID", "team_GTSxboDVPthCzF1VAMJ1UM3Z")
PROJECT_ID = os.environ.get("VERCEL_PROJECT_ID", "prj_KjsHrp4Sxt3f2J7ocqQVIvo06i21")
PROJECT_NAME = os.environ.get("VERCEL_PROJECT_NAME", "omkar-portfolio-public")
BUILD_DIR = sys.argv[1] if len(sys.argv) > 1 else "dist"
PREFIX = sys.argv[2] if len(sys.argv) > 2 else ""
API = "https://api.vercel.com"

if not TOKEN:
    sys.exit("VERCEL_TOKEN is not set")


def request(method, path, body=None, headers=None, raw=False):
    url = f"{API}{path}"
    data = None
    hdrs = {"Authorization": f"Bearer {TOKEN}"}
    if headers:
        hdrs.update(headers)
    if body is not None:
        if raw:
            data = body
        else:
            data = json.dumps(body).encode()
            hdrs["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            return resp.status, json.loads(resp.read() or b"{}")
    except urllib.error.HTTPError as err:
        payload = err.read().decode(errors="replace")
        return err.code, payload


def collect(root):
    files = []
    for dirpath, _dirnames, filenames in os.walk(root):
        for name in filenames:
            full = os.path.join(dirpath, name)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            rel = PREFIX + rel
            with open(full, "rb") as fh:
                files.append((rel, fh.read()))
    files.sort()
    return files


def main():
    files = collect(BUILD_DIR)
    total = sum(len(d) for _n, d in files)
    print(f"Uploading {len(files)} files ({total/1e6:.2f} MB) from {BUILD_DIR}/")

    refs = []
    for name, data in files:
        digest = hashlib.sha1(data).hexdigest()
        status, res = request(
            "POST",
            f"/v2/files?teamId={TEAM_ID}",
            body=data,
            headers={
                "Content-Type": "application/octet-stream",
                "x-vercel-digest": digest,
                "Content-Length": str(len(data)),
            },
            raw=True,
        )
        if status >= 300 and status != 409:
            sys.exit(f"upload failed for {name}: {status} {res}")
        refs.append({"file": name, "sha": digest, "size": len(data)})
    print("Uploads complete.")

    deployment = {
        "name": PROJECT_NAME,
        "project": PROJECT_ID,
        "target": "production",
        "files": refs,
        "rewrites": [{"source": "/(.*)", "destination": "/index.html"}],
        "projectSettings": {"framework": None, "buildCommand": None, "outputDirectory": None},
    }
    status, res = request("POST", f"/v13/deployments?teamId={TEAM_ID}&forceNew=1", body=deployment)
    if status >= 300:
        sys.exit(f"deployment create failed: {status} {res}")

    dep_id = res.get("id") or res.get("uid")
    print("deployment id:", dep_id)
    print("inspect:", res.get("inspectorUrl", "n/a"))

    for _ in range(60):
        s, d = request("GET", f"/v13/deployments/{dep_id}?teamId={TEAM_ID}")
        state = d.get("readyState") or d.get("state") if isinstance(d, dict) else "?"
        print("state:", state)
        if state in ("READY", "ERROR", "CANCELED"):
            if state == "READY":
                print("url:", d.get("url"))
                aliases = (d.get("alias") or [])
                print("aliases:", ", ".join(aliases) if aliases else "n/a")
            else:
                print("error:", json.dumps(d.get("error") or d)[:800])
            return
        time.sleep(5)
    print("timed out waiting for deployment")


if __name__ == "__main__":
    main()
