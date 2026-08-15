#!/usr/bin/env node
// Dependency-free structural validation for the docx.sh Cursor plugin.
// Verifies JSON manifests parse, the plugin manifest is well-formed, MCP config
// is consistent, referenced assets exist, and every skill/rule/command carries
// the YAML frontmatter Cursor requires. Exits non-zero when anything is wrong.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const errors = [];
const checks = [];

function fail(msg) {
  errors.push(msg);
}
function ok(msg) {
  checks.push(msg);
}

function readJson(relPath) {
  const abs = join(root, relPath);
  if (!existsSync(abs)) {
    fail(`Missing JSON file: ${relPath}`);
    return null;
  }
  try {
    const parsed = JSON.parse(readFileSync(abs, "utf8"));
    ok(`Valid JSON: ${relPath}`);
    return parsed;
  } catch (err) {
    fail(`Invalid JSON in ${relPath}: ${err.message}`);
    return null;
  }
}

// A relative path must stay inside the plugin directory (no absolute, no `..`).
function assertContained(relPath, label) {
  if (isAbsolute(relPath)) {
    fail(`${label} must be a relative path, got absolute: ${relPath}`);
    return;
  }
  const rel = relative(root, resolve(root, relPath));
  if (rel.startsWith("..")) {
    fail(`${label} escapes the plugin directory: ${relPath}`);
  }
}

// Minimal YAML frontmatter reader: pulls top-level `key: value` pairs from the
// leading `---` fenced block. Sufficient for validating required metadata keys.
function readFrontmatter(relPath) {
  const abs = join(root, relPath);
  const text = readFileSync(abs, "utf8");
  const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*(\n|$)/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].trim();
  }
  return fields;
}

function validateComponentDir(dir, requiredKeys, matcher) {
  const abs = join(root, dir);
  if (!existsSync(abs)) return; // component category is optional
  const files = [];
  const walk = (d) => {
    for (const entry of readdirSync(d)) {
      const p = join(d, entry);
      if (statSync(p).isDirectory()) walk(p);
      else if (matcher.test(entry)) files.push(p);
    }
  };
  walk(abs);
  for (const file of files) {
    const relPath = relative(root, file);
    const fm = readFrontmatter(relPath);
    if (!fm) {
      fail(`Missing YAML frontmatter: ${relPath}`);
      continue;
    }
    const missing = requiredKeys.filter((k) => !fm[k]);
    if (missing.length) {
      fail(`${relPath} missing frontmatter key(s): ${missing.join(", ")}`);
    } else {
      ok(`Frontmatter OK: ${relPath}`);
    }
  }
}

// 1. Plugin manifest.
const manifest = readJson(".cursor-plugin/plugin.json");
if (manifest) {
  if (!manifest.name || typeof manifest.name !== "string") {
    fail(".cursor-plugin/plugin.json must include a non-empty string `name`");
  } else {
    ok(`Plugin name: ${manifest.name}`);
  }
  if (manifest.logo) {
    assertContained(manifest.logo, "manifest.logo");
    if (!existsSync(join(root, manifest.logo))) {
      fail(`manifest.logo points to a missing file: ${manifest.logo}`);
    } else {
      ok(`Logo asset exists: ${manifest.logo}`);
    }
  }
}

// 2. Secondary manifest copy (.plugin/plugin.json) should stay in sync on name.
const altManifest = readJson(".plugin/plugin.json");
if (manifest && altManifest && manifest.name !== altManifest.name) {
  fail(
    `Plugin name mismatch: .cursor-plugin=${manifest.name} vs .plugin=${altManifest.name}`,
  );
}

// 3. MCP config: both copies must parse and agree.
const mcp = readJson("mcp.json");
const dotMcp = readJson(".mcp.json");
if (mcp && dotMcp) {
  if (JSON.stringify(mcp) !== JSON.stringify(dotMcp)) {
    fail("mcp.json and .mcp.json differ; keep them identical");
  } else {
    ok("mcp.json and .mcp.json are consistent");
  }
  const server = mcp.mcpServers?.docxtohtml;
  if (!server?.url) {
    fail("mcp.json is missing mcpServers.docxtohtml.url");
  } else {
    ok(`MCP server URL: ${server.url}`);
  }
}

// 4. Components: skills, rules, commands.
validateComponentDir("skills", ["name", "description"], /\.md$/i);
validateComponentDir("rules", ["description"], /\.mdc$/i);
validateComponentDir("commands", ["name", "description"], /\.md$/i);

// Report.
for (const c of checks) console.log(`  ok  ${c}`);
if (errors.length) {
  console.error("\nValidation FAILED:");
  for (const e of errors) console.error(`  ERR ${e}`);
  console.error(`\n${errors.length} error(s), ${checks.length} check(s) passed.`);
  process.exit(1);
}
console.log(`\nAll ${checks.length} checks passed. Plugin structure is valid.`);
