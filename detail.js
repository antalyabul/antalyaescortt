const config = window.SITE_CONFIG || {};
const listings = window.LISTINGS || [];
document.getElementById("siteName").textContent = config.name || "İlan Vitrini";
document.getElementById("footerName").textContent = config.name || "İlan Vitrini";

const id = new URLSearchParams(location.search).get("id");
const item = listings.find(x => x.id === id);
const container = document.getElementById("detailContent");

if (!item) {
  container.innerHTML = '<div class="empty-state"><strong>İlan bulunamadı</strong><p>İlan kaldırılmış veya bağlantı hatalı olabilir.</p><a class="back-button" href="index.html">İlanlara dön</a></div>';
} else {
  const img = document.createElement("img");
  img.className = "detail-image";
  img.src = item.image;
  img.alt = item.alt || "İlan görseli";
  container.appendChild(img);

  const wa = document.createElement("a");
  wa.className = "whatsapp-button";
  const phone = (config.whatsapp || "").replace(/\D/g, "");
  wa.href = phone ? `https://wa.me/${phone}` : "#";
  wa.textContent = "♥  WhatsApp ile iletişim";
  if (!phone) {
    wa.classList.add("disabled");
    wa.addEventListener("click", e => {
      e.preventDefault();
      alert("WhatsApp numarası daha sonra yönetici ayarlarından eklenecek.");
    });
  } else {
    wa.target = "_blank";
    wa.rel = "noopener";
  }
  container.appendChild(wa);
}
