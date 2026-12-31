const home = "https://bbb-hq.github.io/webring/";
const feeds = new Map();

async function readSites(feed) {
  const response = await fetch(feed, {
    credentials: "omit",
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`WebRing returned HTTP ${response.status}`);
  const { sites } = await response.json();
  const urls = sites.map(({ url }) => new URL(url));
  if (urls.length < 2 || urls.some(site => site.protocol !== "https:")) {
    throw new Error("Expected at least two HTTPS sites");
  }
  return urls;
}

function render(ring) {
  const root = ring.attachShadow({ mode: "open" });
  const nav = document.createElement("nav");
  nav.part.add("nav");
  nav.setAttribute("aria-label", "bbb WebRing");

  function add(name, label) {
    const item = document.createElement(name === "random" ? "button" : "a");
    item.part.add(name);
    if (item.localName === "a") item.part.add("link");
    item.textContent = ring.getAttribute(name) || label;
    nav.append(item, " ");
    return item;
  }

  add("prev", "Prev").rel = "prev noreferrer";
  if (ring.hasAttribute("random")) {
    const button = add("random", "Random");
    button.type = "button";
    button.dataset.random = "";
  }
  add("next", "Next").rel = "next noreferrer";
  if (ring.hasAttribute("join")) {
    add("join", "Join the ring").href = home + "#join-or-leave";
  }
  if (ring.hasAttribute("json")) add("json", "Members JSON").dataset.json = "";
  root.append(nav);

  if (!ring.hasAttribute("compact")) {
    const list = document.createElement("ol");
    list.dataset.members = "";
    list.part.add("members");
    root.append(list);
  }
}

function updateMembers(list, sites, badge) {
  const rows = new Map(
    Array.from(list.children, row => [row.querySelector("a")?.href, row]),
  );
  const items = sites.map(site => {
    if (rows.has(site.href)) return rows.get(site.href);
    const row = document.createElement("li");
    const link = document.createElement("a");
    if (list.part.contains("members")) link.part.add("link", "member");
    link.href = site.href;
    link.rel = "noreferrer";
    if (badge) link.append(badge.content.cloneNode(true));
    link.append(site.hostname);
    row.append(link);
    return row;
  });
  if (list.children.length !== items.length || items.some((row, i) => row !== list.children[i])) {
    list.replaceChildren(...items);
  }
}

class WebRing extends HTMLElement {
  async connectedCallback() {
    const feed = this.getAttribute("feed") || home + "v1.json";
    if (!feeds.has(feed)) feeds.set(feed, readSites(feed).catch(() => null));
    const sites = await feeds.get(feed);
    if (!sites) return; // Leave the site's own links in place.

    if (!this.childElementCount && !this.shadowRoot) render(this);
    const root = this.shadowRoot ?? this;
    const canonical = document.querySelector('link[rel="canonical"]');
    const host = canonical ? new URL(canonical.href).hostname : location.hostname;
    const index = sites.findIndex(site => site.hostname === host);

    const neighbour = (rel, site) => {
      const link = root.querySelector(`a[rel~="${rel}"]`);
      if (!link) return;
      if (index < 0) return link.remove();
      link.href = site.href;
      const hint = link.querySelector("[data-host]");
      if (hint) hint.textContent = " " + site.hostname;
    };
    neighbour("prev", sites.at(index - 1));
    neighbour("next", sites[(index + 1) % sites.length]);
    const nav = this.shadowRoot?.querySelector("nav");
    if (nav && !nav.childElementCount) nav.remove();

    const random = root.querySelector("[data-random]");
    if (random) {
      const others = sites.filter(site => site.hostname !== host);
      random.hidden = false;
      random.onclick = () => {
        const site = others[Math.floor(Math.random() * others.length)];
        location.assign(site.href);
      };
    }

    const count = root.querySelector("[data-count]");
    if (count) count.textContent = sites.length;
    const json = root.querySelector("a[data-json]");
    if (json) json.href = feed;
    const list = root.querySelector("[data-members]");
    if (list) updateMembers(list, sites, root.querySelector("template[data-badge]"));
  }
}

customElements.define("bbb-webring", WebRing);
