
const SUPABASE_URL = "https://ravtzrdsryyjopaziuqs.supabase.co";
const SUPABASE_KEY = "sb_publishable_zS83Fhuc_ZJghP5s2LSm-Q_JpGSRix-";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const container = document.getElementById("detailContent");
const id = new URLSearchParams(location.search).get("id");

async function loadDetail() {
  if (!id) {
    container.textContent = "İlan bağlantısı geçersiz.";
    return;
  }

  try {
    const { data, error } = await db
      .from("ilanlar")
      .select("id, baslik, aciklama, resim_url, created_at, kategori")
      .eq("id", id)
      .eq("kategori", "genel")
      .single();

    if (error || !data) {
      container.textContent =
        "Bu ilan bulunamadı veya yayında değil.";
      return;
    }

    container.replaceChildren();

    if (data.resim_url) {
      const img = document.createElement("img");
      img.src = data.resim_url;
      img.alt = data.baslik || "İlan fotoğrafı";
      img.className = "detail-image";
      container.appendChild(img);
    }

    const title = document.createElement("h1");
    title.textContent = data.baslik || "İlan başlığı";
    container.appendChild(title);

    const description = document.createElement("p");
    description.textContent = data.aciklama || "Açıklama bulunmuyor.";
    container.appendChild(description);

    const date = document.createElement("small");
    date.textContent = data.created_at
      ? "İlan tarihi: " + new Date(data.created_at).toLocaleDateString("tr-TR")
      : "";
    container.appendChild(date);

  } catch (err) {
    console.error("İlan detayı hatası:", err);
    container.textContent = "İlan yüklenirken bir hata oluştu.";
  }
}

loadDetail();
