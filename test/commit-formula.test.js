const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const script = path.resolve(__dirname, "../scripts/commit-formula.sh");

function fixture(t, daysAgo) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "tap-commit-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const remote = path.join(root, "remote.git");
  const cwd = path.join(root, "tap");
  fs.mkdirSync(cwd);
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

  git("init", "--bare", remote);
  git("init", "--initial-branch=main");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.invalid");
  git("remote", "add", "origin", remote);
  fs.mkdirSync(path.join(cwd, "Formula"));
  const formula = path.join(cwd, "Formula/devcontainer-rs.rb");
  fs.writeFileSync(formula, '  version "1.2.3"\n');
  git("add", "Formula/devcontainer-rs.rb");
  const date = new Date(Date.now() - daysAgo * 86400000).toISOString();
  execFileSync("git", ["commit", "-m", "Initial formula"], {
    cwd,
    env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
  });
  git("push", "origin", "main");

  return {
    git,
    formula,
    run: () => execFileSync("bash", [script], { cwd, encoding: "utf8" }),
    remoteHead: () => git("ls-remote", "origin", "refs/heads/main").split("\t")[0],
  };
}

test("unchanged recent formula does not create a commit", (t) => {
  const { git, run, remoteHead } = fixture(t, 29);
  const head = git("rev-parse", "HEAD");
  run();
  assert.equal(git("rev-parse", "HEAD"), head);
  assert.equal(remoteHead(), head);
});

test("unchanged stale tap gets one empty keepalive commit", (t) => {
  const { git, run, remoteHead } = fixture(t, 31);
  const tree = git("rev-parse", "HEAD^{tree}");
  run();
  assert.equal(git("log", "-1", "--format=%s"), "Keep tap release polling active");
  assert.equal(git("rev-parse", "HEAD^{tree}"), tree);
  const head = git("rev-parse", "HEAD");
  assert.equal(remoteHead(), head);
  run();
  assert.equal(git("rev-parse", "HEAD"), head);
});

test("new release creates a formula commit instead of a keepalive", (t) => {
  const { git, run, remoteHead, formula } = fixture(t, 31);
  fs.writeFileSync(formula, '  version "1.2.4"\n');
  run();
  assert.equal(git("log", "-1", "--format=%s"), "Update devcontainer-rs to v1.2.4");
  assert.equal(git("diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD"), "Formula/devcontainer-rs.rb");
  assert.equal(remoteHead(), git("rev-parse", "HEAD"));
});
