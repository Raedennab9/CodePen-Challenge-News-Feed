const feed = document.getElementById("feed");
const articles = Array.from(feed.querySelectorAll(".article"));
const filters = document.querySelectorAll(".filter[data-filter]");
const sortBtn = document.querySelector(".filter--sort");

let activeFilter = "all";
let sortDir = "desc";

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeFilter = btn.dataset.filter;
    applyFilter();
  });
});

function applyFilter() {
  articles.forEach((a) => {
    const match = activeFilter === "all" || a.dataset.tag === activeFilter;
    a.classList.toggle("is-hidden", !match);
  });
}

sortBtn.addEventListener("click", () => {
  sortDir = sortDir === "desc" ? "asc" : "desc";
  sortBtn.querySelector(".filter__label").textContent =
    sortDir === "desc" ? "Newest first" : "Oldest first";

  const sorted = [...articles].sort((a, b) => {
    const da = new Date(a.querySelector("time").getAttribute("datetime"));
    const db = new Date(b.querySelector("time").getAttribute("datetime"));
    return sortDir === "desc" ? db - da : da - db;
  });
  sorted.forEach((a) => feed.appendChild(a));
});

feed.addEventListener("click", (e) => {
  const btn = e.target.closest(".action");
  if (!btn) return;
  const article = btn.closest(".article");
  const action = btn.dataset.action;

  if (action === "read") {
    const next = article.dataset.read === "1" ? "0" : "1";
    article.dataset.read = next;
    btn.classList.toggle("is-on", next === "1");
    btn.textContent = next === "1" ? "✓ Read" : "✓ Mark read";
  }

  if (action === "save") {
    btn.classList.toggle("is-on");
    btn.textContent = btn.classList.contains("is-on") ? "★ Saved" : "☆ Save";
  }

  if (action === "dismiss") {
    article.classList.add("is-dismissed");
    article.addEventListener(
      "transitionend",
      () => article.classList.add("is-hidden"),
      { once: true }
    );
  }
});
