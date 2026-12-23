// MEC archive: the star search on the front page, and the larger picture on a night's page.
"use strict";

const q = document.getElementById("q");
if (q) {
  const groups = [...document.querySelectorAll(".group")];
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const update = () => {
    const term = norm(q.value);
    let total = 0;
    for (const g of groups) {
      let n = 0;
      for (const c of g.querySelectorAll(".card")) {
        c.hidden = !c.dataset.search.includes(term);
        n += !c.hidden;
      }
      g.hidden = !n;
      total += n;
      const link = document.querySelector(`.jump .g-${g.id}`);
      link.hidden = !n;
      link.querySelector("b").textContent = n;
    }
    empty.hidden = total > 0;
    count.textContent = term ? `${total} star${total === 1 ? "" : "s"} found` : "";
  };
  q.addEventListener("input", update);
  if (q.value) update();                 // a term the browser kept on the way back
}

const zoom = document.getElementById("zoom");
if (zoom) {
  const big = zoom.querySelector(".big");
  const cap = zoom.querySelector("p");
  for (const a of document.querySelectorAll("a.zoom")) {
    a.addEventListener("click", e => {
      e.preventDefault();
      const w = a.parentElement.cloneNode(true);        // with its ring, scale bar, and compass
      const img = w.querySelector("img");
      img.loading = "eager";
      w.querySelector("a").replaceWith(img);
      w.classList.toggle("plot", !!a.closest(".wide"));
      big.replaceChildren(w);
      cap.textContent = a.dataset.caption;
      zoom.showModal();
    });
  }
  zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
  for (const a of document.querySelectorAll('a[href="#notes"]'))
    a.addEventListener("click", () => { document.getElementById("notes").open = true; });
}
