
const SUPABASE_URL = "https://ravtzrdsryyjopaziuqs.supabase.co";
const SUPABASE_KEY = "sb_publishable_zS83Fhuc_ZJghP5s2LSm-Q_JpGSRix-";

const PER_PAGE = 20;
let listings = [];
let page = 1;

const grid = document.getElementById("listingGrid");
const pageLabel = document.getElementById("pageLabel");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

// İlanları rastgele karıştır
function shuffleListings(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

async function loadListings() {
  grid.innerHTML = '<p>ANTALYANIN ATEŞLİ KADINLARI...</p>';

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/ilanlar?select=id,baslik,aciklama,resim_url,created_at,kategori&kategori=eq.genel&order=created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error("İlanlar alınamadı: " + response.status);
    }

    const data = await response.json();
    listings = shuffleListings(data);
    page = 1;
    render();

  } catch (error) {
    console.error(error);
    grid.innerHTML =
      '<p>İlanlar yüklenemedi. Bağlantı ayarlarını kontrol etmek gerekiyor.</p>';
  }
}

function render() {
  const totalPages = Math.max(1, Math.ceil(listings.length / PER_PAGE));
  page = Math.min(page, totalPages);
  grid.innerHTML = "";

  const items = listings.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  if (!items.length) {
    grid.innerHTML =
      '<div class="empty-state"><span>♥</span><strong>Henüz ilan eklenmedi</strong></div>';
  } else {
    items.forEach((item) => {
      const link = document.createElement("a");
      link.className = "listing-card";
      link.href = `ilan.html?id=${encodeURIComponent(item.id)}`;

      const img = document.createElement("img");
      img.src = item.resim_url;
      img.alt = item.baslik || "İlan görseli";
      img.loading = "lazy";

      link.appendChild(img);
      grid.appendChild(link);
    });
  }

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
  const totalPages = Math.max(1, Math.ceil(listings.length / PER_PAGE));

  if (page < totalPages) {
    page++;
    render();
    window.scrollTo(0, 0);
  }
});

// İlk açılışta yükle
loadListings();

// Her 30 saniyede bir yeniden karıştır
setInterval(() => {
  if (listings.length > 1) {
    listings = shuffleListings(listings);
    page = 1;
    render();
  }
}, 3000 );
