// MEC archive: search, filter, and sort on the master page; the figure dialog on reduction pages.
"use strict";

const list = document.getElementById("targets");
if (list) {
  const rows = [...list.querySelectorAll(".target")];
  const q = document.getElementById("q");
  const sort = document.getElementById("sort");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const keys = {
    order: r => +r.dataset.order,
    byname: r => +r.dataset.byname,
    hours: r => -r.dataset.hours,
    score: r => -r.dataset.score,
  };

  function update() {
    const term = norm(q.value);
    const show = document.querySelector('input[name="show"]:checked').value;
    const key = keys[sort.value];
    rows.sort((a, b) => key(a) - key(b) || a.dataset.order - b.dataset.order);
    let n = 0;
    for (const r of rows) {
      const st = r.dataset.status;
      const ok = (!term || r.dataset.search.includes(term)) &&
        (show === "all" || show === st || (show === "reduced" && (st === "vetted" || st === "failed")));
      r.hidden = !ok;
      n += ok;
      list.insertBefore(r, empty);
    }
    empty.hidden = n > 0;
    empty.textContent = term ? "No target matches this search. Clear it or choose another filter."
      : show === "vetted" ? "No vetted result yet. A page shows one with status = \"vetted\" and its vetting.toml."
      : "No target in this group yet.";
    count.textContent = n === rows.length ? `${n} targets.` : `${n} of ${rows.length} targets shown.`;
  }

  q.addEventListener("input", update);
  sort.addEventListener("change", update);
  for (const r of document.querySelectorAll('input[name="show"]')) r.addEventListener("change", update);
  update();
}

const zoom = document.getElementById("zoom");
if (zoom) {
  const img = zoom.querySelector("img");
  const cap = zoom.querySelector("p");
  for (const a of document.querySelectorAll("a.zoom")) {
    a.addEventListener("click", e => {
      e.preventDefault();
      img.src = a.href;
      img.alt = a.querySelector("img").alt;
      cap.textContent = a.dataset.caption;
      zoom.showModal();
    });
  }
  zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
}
