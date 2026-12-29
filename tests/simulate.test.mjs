import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// The app is a single index.html with no build step, so we load just the pure
// <simulate> block out of it and run it in a sandbox. No DOM needed.
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const block = html.match(/\/\/ <simulate>([\s\S]*?)\/\/ <\/simulate>/)?.[1];
assert.ok(block, "index.html must keep the <simulate> ... </simulate> markers");
const ctx = vm.createContext({});
vm.runInContext(block + "\nthis.simulate = simulate;", ctx);
const simulate = ctx.simulate;

const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test("no deposits matches the closed-form 1000 * 1.04^12", () => {
  const s = simulate(1000, 4, 12, 0);
  close(s.finalBalance, 1000 * 1.04 ** 12);
  assert.equal(s.rows.length, 12);
  assert.equal(s.totalInvested, 1000);
});

test("monthly deposits are added after the gain of each month", () => {
  const s = simulate(1000, 4, 2, 100);
  close(s.rows[0].final, 1140);
  close(s.rows[1].final, 1285.6);
  assert.equal(s.totalInvested, 1200);
  close(s.totalInterest, 85.6);
  close(s.totalReturn, (85.6 / 1200) * 100);
});

test("every row starts from the previous row's final balance", () => {
  const { rows } = simulate(5000, 1.5, 24, 250);
  for (let i = 1; i < rows.length; i++) close(rows[i].init, rows[i - 1].final);
});

test("interest = final balance - invested capital", () => {
  const s = simulate(2500, 0.8, 60, 75);
  close(s.totalInterest, s.finalBalance - s.totalInvested);
});

test("invalid inputs return null instead of garbage", () => {
  assert.equal(simulate(0, 4, 12, 0), null);
  assert.equal(simulate(1000, 0, 12, 0), null);
  assert.equal(simulate(1000, 4, 0, 0), null);
  assert.equal(simulate(NaN, 4, 12, 0), null);
  assert.equal(simulate(-5, 4, 12, 0), null);
});
