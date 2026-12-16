"""Refuse to commit premium or unreleased comic pages.

Run by .githooks/pre-commit on the files being committed. Reads UNRELEASED and PREVIEW from
tools/build_assets.py when it exists (it is not in the repo); otherwise uses FALLBACK below.
  python .githooks/check_premium.py              check the staged files
  python .githooks/check_premium.py --all        check every tracked file
  python .githooks/check_premium.py --self-test
"""
import ast, os, re, subprocess, sys

BUILD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tools", "build_assets.py")
FALLBACK = ({7}, {4: 6, 5: 6, 6: 6})  # keep in step with tools/build_assets.py
PAGE = re.compile(r"^assets/comics/v\d+/c(\d+)/(\d+)\.\w+$")
ORIGINAL = re.compile(r"HA Vol|\.(png|psd|kra|clip)$", re.I)  # source art never belongs in the site


def settings():
    if not os.path.exists(BUILD):
        return FALLBACK
    src = open(BUILD, encoding="utf-8").read()
    get = lambda name: ast.literal_eval(re.search(rf"^{name} = (.+)$", src, re.M).group(1))
    return get("UNRELEASED"), get("PREVIEW")


def blocked(path, unreleased, preview):
    path = path.replace("\\", "/")
    m = PAGE.match(path)
    if m:
        ch, page = int(m.group(1)), int(m.group(2))
        if ch in unreleased:
            return f"Chapter {ch} is unreleased"
        if ch in preview and page > preview[ch]:
            return f"Chapter {ch} is premium: only pages 1-{preview[ch]} may be public"
    if path.startswith("assets/comics/") and ORIGINAL.search(path):
        return "original artwork, keep it in the backup or ../hectic-unpublished"
    return None


def git_files(all_files):
    cmd = ["git", "-c", "safe.directory=*", "ls-files"] if all_files else ["git", "-c", "safe.directory=*", "diff", "--cached", "--name-only", "--diff-filter=ACMR"]
    return subprocess.run(cmd, capture_output=True, text=True, check=True).stdout.splitlines()


def self_test():
    u, p = {7}, {4: 6}
    assert blocked("assets/comics/v1/c4/07.webp", u, p)
    assert blocked("assets/comics/v1/c4/40.webp", u, p)
    assert blocked("assets/comics/v1/c7/01.webp", u, p)
    assert blocked("assets/comics/v1/c1/HA Vol.1 C1 page 2.png", u, p)
    assert not blocked("assets/comics/v1/c4/06.webp", u, p)
    assert not blocked("assets/comics/v1/c3/34.webp", u, p)
    assert not blocked("assets/img/cover-v1.webp", u, p)
    assert settings() == FALLBACK, "FALLBACK differs from tools/build_assets.py"
    print("self-test passed")


def main():
    if "--self-test" in sys.argv:
        return self_test()
    unreleased, preview = settings()
    bad = [(f, why) for f in git_files("--all" in sys.argv) if (why := blocked(f, unreleased, preview))]
    for f, why in bad:
        print(f"BLOCKED {f}: {why}", file=sys.stderr)
    if bad:
        print(f"\n{len(bad)} premium or unreleased file(s). Unstage them: git restore --staged <file>", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
