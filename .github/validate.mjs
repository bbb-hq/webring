import { readFileSync } from "node:fs";

const { sites } = JSON.parse(readFileSync("v1.json", "utf8"));
if (!Array.isArray(sites) || sites.length < 2) {
  throw new Error("The ring needs at least two sites in the sites array.");
}

const seen = new Set();
const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
for (const [index, site] of sites.entries()) {
  const url = site?.url;
  const host = URL.parse(url)?.hostname;
  if (
    !host ||
    url !== `https://${host}/` ||
    host.length > 253 ||
    !host.includes(".") ||
    !host.split(".").every((part) => label.test(part)) ||
    /\.\d+$/.test(host)
  ) {
    throw new Error(
      `Site ${index + 1} needs a lowercase HTTPS homepage, e.g. https://example.org/.`,
    );
  }
  if (seen.has(url)) throw new Error(`Site ${index + 1} repeats ${url}`);
  seen.add(url);
}

console.log(`Checked ${seen.size} unique homepages.`);
