<div align="center">

<a href="https://bbb-hq.github.io/webring/"><img src="ring.svg" width="160" alt="Visit the bbb WebRing"></a>

# bbb WebRing

Personal websites linked in a loop.

**[Visit the WebRing](https://bbb-hq.github.io/webring/)**<br>[Join or manage](https://bbb-hq.github.io/webring/#join-or-leave) · [Members JSON](https://bbb-hq.github.io/webring/v1.json)

</div>

## On your site

Put the script in `<head>` and the second line in `<body>` where you want the links.

```html
<script type="module" src="https://bbb-hq.github.io/webring/v1.js"></script>
<bbb-webring></bbb-webring>
```

The list works on any site. Once you join, **Prev** and **Next** link to your neighbours. The last site loops back to the first.

## Join, change address or leave

Submit the prefilled GitHub issue from the [ring form](https://bbb-hq.github.io/webring/#join-or-leave). The issue and your GitHub username are public. The ring stores only homepage URLs.

- **Join** — Add the ring to your homepage before review.
- **Change address** — Redirect the old homepage to the new URL or put the temporary tag from the issue in the old page’s `<head>`. You keep your place in the ring.
- **Leave** — Put the temporary tag from the issue in your homepage’s `<head>`. Remove the tag and the ring after the change goes live.

Anyone can submit a request. Maintainers check the live homepage before opening a pull request. If they can’t verify the change, the issue stays open. Once review and validation pass, merging closes the issue.

## Customise the ring

<details>
<summary><strong>Controls and labels</strong></summary>

```html
<bbb-webring compact random="Surprise me!" join></bbb-webring>
```

- Add `compact` to hide the member list.
- Add `random`, `join` or `json` to show extra controls.
- Set a label on any control, such as `prev="Back"`, `next="Forward"` or `json="Members JSON"`.
- Set `feed` to use a different membership feed.

</details>

<details>
<summary><a name="custom-html"></a><strong>Custom HTML</strong></summary>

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

- Add `<span data-host></span>` inside a neighbour link to show its destination.
- Add `<span data-count></span>` and `<ol data-members></ol>` for a directory.
- Link to the feed with `<a data-json>Members JSON</a>`.
- Put artwork for new members inside `<template data-badge>…</template>`.

</details>

<details>
<summary><a name="optional-css"></a><strong>Optional CSS</strong></summary>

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

</details>
