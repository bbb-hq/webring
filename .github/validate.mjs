import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { sites } = JSON.parse(readFileSync("v1.json", "utf8"));
const urls = sites.map(({ url }) => url);
const homepage = /^https:\/\/(?:\b[a-z0-9-]+\b\.)+[a-z][a-z0-9-]*\b\/$/;

assert(urls.length >= 2, "The ring needs at least two sites.");
assert(new Set(urls).size === urls.length, "Remove duplicate sites.");
for (const url of urls) {
  assert.match(url, homepage, `Invalid homepage URL ${url}`);
}
