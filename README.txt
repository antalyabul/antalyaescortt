İLAN VİTRİNİ - BAŞLANGIÇ DOSYALARI

Bu paket, istediğiniz görsel yapının statik ön yüz başlangıcıdır:
- Kırmızı/kalpli arka plan
- İlan görselleri alt alta
- Sayfa başına 20 ilan
- Görsele tıklayınca ayrı detay sayfası
- Detay sayfasında WhatsApp iletişim düğmesi

ÖNEMLİ:
Bu ilk paket henüz güvenli, çevrimiçi yönetici paneli içermez.
Yayınlanmış statik bir sitede sadece tarayıcı tarafında çalışan şifre
koymak güvenli değildir. İlanları ve WhatsApp numarasını güvenli biçimde
yönetebilmek için sonraki aşamada sunucu taraflı yönetim/kimlik doğrulama
ve kalıcı veri deposu eklenmelidir.

İLAN EKLEME (şimdilik kod dosyasından):
1. Fotoğrafları images klasörüne koyun.
2. listings.js içindeki window.LISTINGS dizisine kayıt ekleyin:
   { id: "ilan-1", image: "images/ilan-1.jpg", alt: "İlan görseli" }
3. WhatsApp numarası daha sonra listings.js içindeki SITE_CONFIG.whatsapp
   alanına ülke koduyla, + işareti olmadan yazılır. Örn: 905XXXXXXXXX

Ücretsiz statik yayın:
GitHub deposuna dosyaları yükleyip GitHub Pages veya Cloudflare Pages ile
yayınlamak mümkündür. Fakat güvenli yönetici paneli için ayrıca backend gerekir.
