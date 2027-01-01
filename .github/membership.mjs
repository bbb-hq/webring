import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { homepage } from "../homepage.js";
import { urls } from "./validate.mjs";

const { issue: { number, title, body }, repository } =
  JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));

function reply(text) {
  execFileSync("gh", ["issue", "comment", String(number), "--body", text]);
}

function prepare() {
  const text = body?.trim() ?? "";
  const move = /^Move (\S+) to (\S+)$/.exec(text);
  const leave = /^Remove (\S+) from the ring\.$/.exec(text);
  const site = homepage(move?.[1] ?? leave?.[1] ?? text);
  const next = move && homepage(move[2]);
  const action = move ? "Change address" : leave ? "Leave the ring" : "Join the ring";
  const host = site && new URL(site).hostname;
  const plainJoin = !move && !leave && title === "Join the ring";
  if (!site || (move && !next) || (!plainJoin && title !== `${action} · ${host}`)) {
    return reply("This request didn’t match a homepage change. Please use [the ring form](https://bbb-hq.github.io/webring/#join-or-leave) again.");
  }

  const index = urls.indexOf(site);
  if ((move || leave) && index < 0) return reply("That site isn’t in the ring.");
  if (leave && urls.length <= 2) return reply("A maintainer needs to handle this removal. The ring needs at least two sites.");
  if (!leave && urls.includes(next ?? site)) return reply("That address is already in the ring.");

  let summary, check;
  if (leave) {
    urls.splice(index, 1);
    summary = `Remove ${host} from the ring`;
    check = `Confirm removal on ${site} with \`<meta name="bbb-webring" content="leave">\` in the page head until review.`;
  } else if (move) {
    urls[index] = next;
    summary = `Move ${host} to ${new URL(next).hostname}`;
    check = `Redirect ${site} to ${next} or add \`<meta name="bbb-webring" content="${next}">\` to the old homepage’s head until review.`;
  } else {
    urls.push(site);
    summary = `Add ${host} to the ring`;
    check = `[Add the ring](https://bbb-hq.github.io/webring/#on-your-site) to ${site} before review.`;
  }

  const entries = urls.map(url => `    { "url": ${JSON.stringify(url)} }`);
  writeFileSync("v1.json", `{\n  "sites": [\n${entries.join(",\n")}\n  ]\n}\n`);

  const branch = `membership-${number}`;
  execFileSync("git", [
    "-c", "user.name=github-actions[bot]",
    "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
    "commit", "-m", summary, "--", "v1.json",
  ]);
  execFileSync("git", ["push", "origin", `HEAD:refs/heads/${branch}`]);

  const query = new URLSearchParams({
    quick_pull: "1", title: summary, body: `Check the homepage for this change before merging.\n\nCloses #${number}`,
  });
  const link = `${repository.html_url}/compare/main...${branch}?${query}`;
  reply(`Thanks! ${check}\n\nMaintainers can [open the pull request](${link}) after checking the homepage.`);
}

prepare();
