
const PER_PAGE = 20;

const SUPABASE_URL = "https://ravtzrdsryyjopaziuqs.supabase.co";

// Yönetici panelindeki SUPABASE_KEY değerini buraya kopyala.
const SUPABASE_KEY = "sb_publishable_zS83Fhuc_ZJghP5s2LSm-Q_JpGSRix-";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

let listings = [];
let page = 1;

const grid = document.getElementById("listingGrid");
const pageLabel = document.getElementById("pageLabel");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

async function loadListings() {
  grid.textContent = "İlanlar yükleniyor...";

  const { data, error } = await db
    .from("ilanlar")
    .select("id,baslik,aciklama,resim_url,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    grid.textContent = "İlan yükleme hatası: " + error.message;
    return;
  }

  listings = data || [];
  page = 1;
  render();
}

function render() {
  const totalPages = Math.max(
    1,
    Math.ceil(listings.length / PER_PAGE)
  );

  page = Math.min(page, totalPages);
  grid.innerHTML = "";

  const items = listings.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  if (!items.length) {
    grid.textContent = "Henüz ilan eklenmedi.";
  }

  items.forEach(item => {
    const link = document.createElement("a");
    link.className = "listing-card";
    link.href = `ilan.html?id=${encodeURIComponent(item.id)}`;

    const img = document.createElement("img");
    img.className = "preview";
    img.src = item.resim_url;
    img.alt = item.baslik || "İlan görseli";
    img.loading = "lazy";

    img.onerror = () => {
      img.alt = "Fotoğraf yüklenemedi";
    };

    link.appendChild(img);
    grid.appendChild(link);
  });

  pageLabel.textContent = `${page} / ${totalPages}`;
  prev.disabled = page <= 1;
  next.disabled = page >= totalPages;
}

prev.addEventListener("click", () => {
  if (page > 1) {
    page--;
    render();
    window.scrollTo(0, 0);
  }
});

next.addEventListener("click", () => {
  if (page < Math.ceil(listings.length / PER_PAGE)) {
    page++;
    render();
    window.scrollTo(0, 0);
  }
});

loadListings();
