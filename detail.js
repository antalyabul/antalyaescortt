const SUPABASE_URL = "https://ravtzrdsryyjopaziuqs.supabase.co";

// Buraya app.js dosyasındaki aynı publishable key'i koy.
const SUPABASE_KEY = "sb_publishable_zS83Fhuc_ZJghP5s2LSm-Q_JpGSRix-";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const id = new URLSearchParams(location.search).get("id");
const container = document.getElementById("detailContent");

async function loadDetail() {
  const { data, error } = await db
    .from("ilanlar")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    container.textContent = "İlan bulunamadı.";
    return;
  }

  const img = document.createElement("img");
  img.src = data.resim_url;
  img.className = "detail-image";
  img.alt = data.baslik || "İlan görseli";

  const title = document.createElement("h2");
  title.textContent = data.baslik;

  const desc = document.createElement("p");
  desc.textContent = data.aciklama;

  container.replaceChildren(img, title, desc);
}

loadDetail();
