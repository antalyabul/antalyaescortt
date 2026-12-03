const PER_PAGE = 20;
const listings = window.LISTINGS || [];
const config = window.SITE_CONFIG || {};
document.getElementById("siteName").textContent = config.name || "İlan Vitrini";
document.getElementById("footerName").textContent = config.name || "İlan Vitrini";

let page = 1;
const grid = document.getElementById("listingGrid");
const pageLabel = document.getElementById("pageLabel");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

function render() {
  const totalPages = Math.max(1, Math.ceil(listings.length / PER_PAGE));
  page = Math.min(page, totalPages);
  grid.innerHTML = "";
  const items = listings.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  if (!items.length) {
    grid.innerHTML = '<div class="empty-state"><span>♥</span><strong>Henüz ilan eklenmedi</strong><p>İlan görselleri eklendiğinde burada alt alta görünecek.</p></div>';
  } else {
    items.forEach((item) => {
      const link = document.createElement("a");
      link.className = "listing-card";
      link.href = `ilan.html?id=${encodeURIComponent(item.id)}`;
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.alt || "İlan görseli";
      img.loading = "lazy";
      link.appendChild(img);
      grid.appendChild(link);
    });
  }
  pageLabel.textContent = `${page} / ${totalPages}`;
  prev.disabled = page <= 1;
  next.disabled = page >= totalPages;
}
prev.addEventListener("click", () => { page--; render(); window.scrollTo(0,0); });
next.addEventListener("click", () => { page++; render(); window.scrollTo(0,0); });
render();
