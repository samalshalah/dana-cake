import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";

const SCRIPT = "scripts/guard-database-url.mjs";

function runGuard(databaseUrl) {
  const env = { ...process.env };
  if (databaseUrl === undefined) {
    delete env.DATABASE_URL;
  } else {
    env.DATABASE_URL = databaseUrl;
  }

  return spawnSync(process.execPath, [SCRIPT], {
    cwd: process.cwd(),
    env,
    encoding: "utf8",
  });
}

test("allows Dana and local database URLs", () => {
  for (const url of [
    "postgres://user:pass@localhost:5432/dana_cake",
    "postgres://user:pass@127.0.0.1:5432/postgres",
    "postgres://user:pass@db.example.com/dana-cake",
    "postgres://user:pass@db.example.com/dana",
  ]) {
    const result = runGuard(url);
    assert.equal(result.status, 0, `${url}\n${result.stderr}`);
  }
});

test("fails when DATABASE_URL is missing", () => {
  const result = runGuard(undefined);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /DATABASE_URL is required/i);
});

test("blocks known legacy JustChill database names", () => {
  for (const forbidden of ["justchill", "justchilldc", "chill-prodgit", "cannabis"]) {
    const result = runGuard(`postgres://user:pass@db.example.com/${forbidden}`);
    assert.notEqual(result.status, 0, forbidden);
    assert.match(result.stderr, new RegExp(forbidden.replace("-", "\\-"), "i"));
  }
});

test("fails when DATABASE_URL is not clearly Dana or local", () => {
  const result = runGuard("postgres://user:pass@db.example.com/production");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /must contain/i);
});
