import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homepage } from "../homepage.js";

const feed = JSON.parse(readFileSync("v1.json", "utf8"));
export const urls = feed.sites.map(({ url }) => url);

assert(Object.keys(feed).length === 1 && feed.sites.every(site => Object.keys(site).length === 1),
  "The ring stores only homepage URLs.");
assert(urls.length >= 2, "The ring needs at least two sites.");
assert(new Set(urls).size === urls.length, "Remove duplicate sites.");
for (const url of urls) {
  assert(typeof url === "string" && homepage(url) === url, "Invalid homepage URL.");
}
