import { homepage } from "./homepage.js";

const form = document.querySelector("form");
const heading = document.querySelector("#action");
const menu = document.querySelector("section nav");
const current = document.querySelector("#current");
const input = document.querySelector("#homepage");
const submit = form.querySelector("button");
const hint = document.querySelector("#confirm");
const joinHint = Array.from(hint.childNodes);
const directory = document.querySelector("[data-members]");
let action = "join";

function loadMembers() {
  const links = directory.querySelectorAll('a[href^="https://"]');
  if (!links.length) return;
  for (const link of links) current.add(new Option(link.hostname, link.href));
  observer.disconnect();
  menu.hidden = false;
}

// Reuse the list the ring already fetched.
const observer = new MutationObserver(loadMembers);
observer.observe(directory, { childList: true });
loadMembers();

function switchTo(button) {
  const value = homepage(input.value);
  if (action === "join" && value && isMember(value)) current.value = value;
  action = button.value;
  for (const item of menu.children) item.hidden = item === button;
  heading.textContent = button.textContent;
  current.disabled = current.hidden = current.labels[0].hidden = action === "join";
  input.disabled = input.hidden = input.labels[0].hidden = action === "leave";
  input.labels[0].textContent = action === "move" ? "New website" : "Your website";
  input.setCustomValidity("");
  input.value = "";
  if (action === "join") hint.replaceChildren(...joinHint);
  if (action === "move") hint.textContent = "Confirm with a redirect or a temporary HTML tag on the old site.";
  if (action === "leave") hint.textContent = "We’ll give you a temporary HTML tag to confirm removal on your homepage.";
  submit.textContent = action === "leave" ? "Review removal ↗" : "Continue on GitHub ↗";
  (current.disabled ? input : current).focus({ preventScroll: true });
  form.parentElement.scrollIntoView({ block: "nearest" });
}

function isMember(url) {
  return Array.from(current.options).some(option => option.value === url);
}

for (const button of menu.children) button.onclick = () => switchTo(button);
form.oninput = () => input.setCustomValidity("");

form.onsubmit = event => {
  event.preventDefault();
  const url = homepage(input.value);
  if (action !== "leave" && (!url || isMember(url))) {
    input.setCustomValidity(!url ? "Enter your homepage, like example.com or https://example.com/."
      : action === "join" ? "Already in the ring. Choose Change address or Leave the ring."
      : "Choose an address that isn’t already in the ring.");
    return input.reportValidity();
  }

  const site = action === "join" ? url : current.value;
  const title = `${heading.textContent} · ${new URL(site).hostname}`;
  const body = action === "join" ? url : action === "move"
    ? `Move ${site} to ${url}`
    : `Remove ${site} from the ring.`;
  const issue = new URL(form.action);
  issue.search = new URLSearchParams({ title, body });
  location.assign(issue);
};
