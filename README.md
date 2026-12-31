# bbb WebRing

A circle of personal websites. Follow **Next** from any member and you'll eventually come back to where you started.

[See the membership list](https://bbb-hq.github.io/webring/v1.json) · [Edit the list on GitHub](https://github.com/bbb-hq/webring/edit/main/v1.json)

## Add a site

Anyone can propose a change in the GitHub editor. If GitHub offers to fork the repository, use the fork to open your pull request.

1. Check with the site owner that they want to join and can link to their neighbours.
2. Edit [v1.json](v1.json) on a new branch. Add one line after your own site, using the new site's lowercase HTTPS homepage, for example `{ "url": "https://example.org/" }`. Keep the trailing slash. Leave the other sites in order.
3. Open a pull request. Include the new homepage so another member can visit it. Wait for **Validate membership** and one other maintainer's approval before merging.
4. After publication, try Prev and Next on the new site and both neighbours. Anyone using fixed links will need to update them.

To leave, remove your entry in a pull request and tell your neighbours. The ring needs at least two sites. To move domains, replace your URL in place.

## Link your site

Use your own design. Put a **Prev** and a **Next** link on your homepage and link **bbb WebRing** to [the ring](https://bbb-hq.github.io/webring/).

The public feed is [https://bbb-hq.github.io/webring/v1.json](https://bbb-hq.github.io/webring/v1.json). Read it with a normal GET, without credentials. Use the ordered `sites` array and each entry's `url`. Ignore any other fields. The last site wraps to the first.

For a static site, you can use the list at build time. For a browser update, start with working links and give the navigation element the ID `bbb-webring`. Set `rel="prev"` and `rel="next"` on the two links. Put this script after them and use your exact listed homepage.

```html
<script type="module">
  const home = "https://example.org/";
  const ring = document.getElementById("bbb-webring");

  async function updateRing() {
    const response = await fetch("https://bbb-hq.github.io/webring/v1.json", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) return;
    const { sites } = await response.json();
    const index = sites.findIndex((site) => site.url === home);
    if (index < 0 || sites.length < 2) return;

    const prev = new URL(sites.at(index - 1).url);
    const next = new URL(sites[(index + 1) % sites.length].url);
    if (prev.protocol !== "https:" || next.protocol !== "https:") return;
    ring.querySelector('[rel~="prev"]').href = prev.href;
    ring.querySelector('[rel~="next"]').href = next.href;
  }

  updateRing().catch(() => {
    // Keep the original links when the list is unavailable.
  });
</script>
```

One read per page is plenty. Let the browser cache the response. There's no need to poll or fetch any member's website.

## Check a change

GitHub runs `node .github/validate.mjs` on pull requests. You can run the same command from the repository root with Node.js 22.1 or newer. The check reads only the local JSON file.

GitHub Pages publishes the root of `main` after a merge. To undo a mistake, revert the change on GitHub and merge the correction.
