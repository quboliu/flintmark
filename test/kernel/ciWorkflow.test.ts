import assert from "node:assert";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { editorArchive } from "../../scripts/ci/editor-archives.mjs";

const workflow = readFileSync(".github/workflows/ci.yml", "utf8").replaceAll("\r\n", "\n");

let failed = 0;
function test(name: string, fn: () => void): void {
  try {
    fn();
    console.log("  ✓ " + name);
  } catch (error) {
    failed++;
    console.error("  ✗ " + name + "\n      " + (error as Error).message);
  }
}

test("an E2E retry is visibly distinguished from a clean first-pass", () => {
  assert.equal(
    workflow.includes("npm run test:e2e || npm run test:e2e"),
    false,
    "silent A || A retry must not return"
  );
  assert.match(workflow, /::warning[^\n]*E2E/i);
  assert.match(workflow, /GITHUB_STEP_SUMMARY/);
});

function downloadStep() {
  const args = workflow.match(/^      - name: Download and verify VSCodium\n        run: node (scripts\/ci\/download-editor\.mjs) (vscodium)$/m);
  assert(args, "expected the VSCodium step to use the pinned editor downloader");
  return args.slice(1);
}

test("CI pins the VSCodium release asset and its matching SHA-256", () => {
  const [, editor] = downloadStep();
  const { url, sha256 } = editorArchive(editor, "linux", "x64");
  assert.match(url, /^https:\/\/github\.com\/VSCodium\/vscodium\/releases\/download\/([\d.]+)\/VSCodium-linux-x64-\1\.tar\.gz$/);
  assert.match(sha256, /^[0-9a-f]{64}$/);
});

if (process.platform === "linux" && (process.arch === "x64" || process.arch === "arm64")) {
  for (const [archive, matches] of [["abc", true], ["different", false]] as const) {
    test(matches ? "CI extracts an archive with the matching pin" : "CI stops before extraction on a digest mismatch", () => {
      const root = mkdtempSync(join(tmpdir(), "flintmark-ci-editor-"));
      try {
        const [script, editor] = downloadStep();
        const runnerScript = join(root, "download-editor.mjs");
        const pinFile = "scripts/ci/editor-archives.mjs";
        const { sha256, url } = editorArchive(editor, process.platform, process.arch);
        const fixtureSha256 = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
        copyFileSync(script, runnerScript);
        writeFileSync(join(root, "editor-archives.mjs"), readFileSync(pinFile, "utf8").replace(sha256, fixtureSha256));
        writeFileSync(join(root, "curl"), [
          "#!/bin/sh",
          'while [ "$1" != "$ARCHIVE_URL" ]; do shift || exit 1; done',
          '[ "$2" = --output ] && printf "%s" "$ARCHIVE_CONTENTS" > "$3"',
        ].join("\n"), { mode: 0o700 });
        writeFileSync(join(root, "tar"), '#!/bin/sh\n: > "$4/codium"\n', { mode: 0o700 });
        const envFile = join(root, "github-env");
        const result = spawnSync(process.execPath, [runnerScript, editor], {
          cwd: root,
          encoding: "utf8",
          env: {
            ...process.env, PATH: root + ":" + process.env.PATH, RUNNER_TEMP: root, GITHUB_ENV: envFile,
            ARCHIVE_URL: url, ARCHIVE_CONTENTS: archive,
          },
        });
        assert.equal(result.status, matches ? 0 : 1, result.error?.message ?? result.stderr);
        assert.equal(existsSync(join(root, "flintmark-editors", editor, "app", "codium")), matches);
        assert.equal(existsSync(envFile), matches);
        const evidence = join(root, "out", "acceptance", "editor.json");
        if (matches) assert.equal(JSON.parse(readFileSync(evidence, "utf8")).sha256, fixtureSha256);
        else {
          assert.match(result.stderr, /Editor archive SHA-256 mismatch/);
          assert.equal(existsSync(evidence), false);
        }
      } finally {
        rmSync(root, { recursive: true, force: true });
      }
    });
  }
}

if (failed > 0) {
  console.error(`\n${failed} CI workflow test(s) FAILED`);
  process.exit(1);
}
console.log("\nAll CI workflow tests passed");
