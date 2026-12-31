# bbb WebRing

Personal websites linked in a loop.

## On your site

Put the script in `<head>` and the second line in `<body>` where you want the links.

```html
<script type="module" src="https://bbb-hq.github.io/webring/v1.js"></script>
<bbb-webring random join></bbb-webring>
```

- **Prev** and **Next** appear once your domain joins. The last site loops back to the first.
- Add or remove `random`, `join` and `json` to choose extra controls.
- Set a label on any control, e.g. `prev="Back"`, `next="Forward"`, `random="Surprise me!"` or `json="Members JSON"`.
- Style the links and button with your own CSS.

## Custom HTML

Keep the script. Replace the second line with your own layout.

```html
<bbb-webring>
  <a rel="prev">Back</a>
  <button type="button" data-random hidden>Surprise me!</button>
  <a rel="next">Next</a>
</bbb-webring>
```

- Add `<span data-host></span>` inside a link to show its destination.
- Add `<span data-count></span>` and `<ol data-members></ol>` for a directory.
- Link to the feed with `<a data-json>Members JSON</a>`.
- Put artwork for new members inside `<template data-badge>…</template>`.

**Feed** · <https://bbb-hq.github.io/webring/v1.json> · Set `feed` on the element to override it.

## Join or leave

[Edit v1.json](https://github.com/bbb-hq/webring/edit/main/v1.json) and open a pull request.

- **Join** — Add your lowercase HTTPS homepage with a trailing slash.
- **Leave** — Remove your entry.
