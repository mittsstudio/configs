// Runs each preset against a small fixture. Fixtures named *-fail must fail,
// which proves the preset's rules actually reach a project through "extends".
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const tools = {
  tsconfig: (dir) => ["tsc", ["-p", dir, "--noEmit"]],
  biome: (dir) => ["biome", ["check", "."], { cwd: dir }],
};

let failed = 0;

for (const [tool, command] of Object.entries(tools)) {
  const root = new URL(`./${tool}/`, import.meta.url).pathname;
  for (const name of readdirSync(root)) {
    const expectFail = name.endsWith("-fail");
    const [bin, args, options = {}] = command(`${root}${name}`);
    let passed;
    try {
      execFileSync(bin, args, { stdio: "pipe", ...options });
      passed = true;
    } catch (error) {
      passed = false;
      if (!expectFail)
        console.error(String(error.stdout) + String(error.stderr));
    }
    const ok = passed !== expectFail;
    if (!ok) failed++;
    console.log(
      `${ok ? "ok  " : "FAIL"} ${tool}/${name}${expectFail ? " (expected to fail)" : ""}`,
    );
  }
}

process.exit(failed ? 1 : 0);
