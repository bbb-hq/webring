# bbb WebRing

Personal websites linked in a loop.

## On your site

Put the script in `<head>` and the second line in `<body>` where you want the links.

```html
<script type="module" src="https://bbb-hq.github.io/webring/v1.js"></script>
<bbb-webring></bbb-webring>
```

- The member list works on any site. Add `compact` to hide it.
- **Prev** and **Next** appear once your domain joins. The last site loops back to the first.
- Add or remove `random`, `join` and `json` to choose extra controls.
- Set a label on any control, e.g. `prev="Back"`, `next="Forward"`, `random="Surprise me!"` or `json="Members JSON"`.

## Custom HTML

Keep the script. Replace the second line with your own layout.

```html
<bbb-webring>
  <nav aria-label="bbb WebRing">
    <a rel="prev">Back</a>
    <button type="button" data-random hidden>Surprise me!</button>
    <a rel="next">Next</a>
  </nav>
</bbb-webring>
```

- Add `<span data-host></span>` inside a link to show its destination.
- Add `<span data-count></span>` and `<ol data-members></ol>` for a directory.
- Link to the feed with `<a data-json>Members JSON</a>`.
- Put artwork for new members inside `<template data-badge>…</template>`.

**Feed** · <https://bbb-hq.github.io/webring/v1.json> · Set `feed` on the element to override it.

## Optional CSS

Shadow DOM shields the default controls from page selectors. They can still inherit text styles.

- Use `::part()` for `members` (list), `member` (site link), `link` (all links), `nav`, `prev`, `next`, `random`, `join` or `json`.
- Use ordinary selectors for custom HTML.

```css
bbb-webring::part(nav),
bbb-webring > nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75em;
}

bbb-webring::part(random),
bbb-webring [data-random] { font: inherit; }
bbb-webring::part(member),
bbb-webring [data-members] a { overflow-wrap: anywhere; }
```

## Join, change address or leave

Use the [ring form](https://bbb-hq.github.io/webring/#join-or-leave) and submit the prefilled GitHub issue. The issue and your GitHub username are public. The ring keeps only homepage URLs. Anyone can submit a request, including someone helping you.

- **Join** — Add the ring to your homepage before review.
- **Change address** — Choose your current site and enter the new homepage. Redirect the old site to the new one or put the temporary HTML tag from the issue in the old page’s `<head>`. Your position stays the same.
- **Leave** — Choose your site and put the temporary HTML tag from the issue in its `<head>`. Remove the tag and the ring after review.

Maintainers check the live homepage for the requested change before opening the prepared pull request. If the site is offline or the signal is missing, leave the request open. A GitHub account alone grants no control over a site. Merging after validation and review closes the issue.
