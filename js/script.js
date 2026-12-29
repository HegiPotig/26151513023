const EPOSTA = "semihfirat6934@gmail.com";

// Alt bilgi yılı
const altYil = document.getElementById("altYil");
if (altYil) altYil.textContent = new Date().getFullYear();

// Tema (tüm sayfalarda hatırlanır)
const temaBtn = document.getElementById("temaBtn");
function temaButonuGuncelle() {
  if (!temaBtn) return;
  const koyu = document.body.classList.contains("koyu");
  temaBtn.textContent = koyu ? "Açık tema" : "Koyu tema";
}
try {
  if (localStorage.getItem("tema") === "koyu") document.body.classList.add("koyu");
} catch (e) {}
temaButonuGuncelle();

if (temaBtn) {
  temaBtn.addEventListener("click", () => {
    const koyu = document.body.classList.toggle("koyu");
    try { localStorage.setItem("tema", koyu ? "koyu" : "acik"); } catch (e) {}
    temaButonuGuncelle();
  });
}

// Mobil menü
const menuBtn = document.getElementById("menuBtn");
const anaMenu = document.getElementById("anaMenu");
if (menuBtn && anaMenu) {
  menuBtn.addEventListener("click", () => anaMenu.classList.toggle("acik"));
}

// Bildirim kutusu (sadece iletişim sayfasında bulunur)
const toastEl = document.getElementById("toast");
let toastZamanlayici = null;
function toastGoster(mesaj) {
  if (!toastEl) return;
  toastEl.textContent = mesaj;
  toastEl.classList.add("goster");
  clearTimeout(toastZamanlayici);
  toastZamanlayici = setTimeout(() => toastEl.classList.remove("goster"), 2400);
}

// İletişim formu (sadece iletisim.html)
const iletisimFormu = document.getElementById("iletisimFormu");
if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", e => {
    e.preventDefault();
    const ad = document.getElementById("mesajAd").value.trim();
    const gonderen = document.getElementById("mesajEposta").value.trim();
    const mesaj = document.getElementById("mesajIcerik").value.trim();
    const konu = encodeURIComponent(`Siteden mesaj: ${ad}`);
    const govde = encodeURIComponent(gonderen ? `${mesaj}\n\nYanıt adresi: ${gonderen}` : mesaj);
    location.href = `mailto:${EPOSTA}?subject=${konu}&body=${govde}`;
    toastGoster("E-posta uygulaması açılıyor...");
  });
}

// E-posta kopyalama (sadece iletisim.html)
const kopyalaBtn = document.getElementById("epostaKopyalaBtn");
if (kopyalaBtn) {
  kopyalaBtn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EPOSTA)
        .then(() => toastGoster("E-posta kopyalandı."))
        .catch(() => yedekKopyala(EPOSTA));
    } else {
      yedekKopyala(EPOSTA);
    }
  });
}

function yedekKopyala(metin) {
  const alan = document.createElement("textarea");
  alan.value = metin;
  document.body.appendChild(alan);
  alan.select();
  try {
    const oldu = document.execCommand("copy");
    toastGoster(oldu ? "E-posta kopyalandı." : "Kopyalama desteklenmedi.");
  } catch (e) {
    toastGoster("Kopyalama desteklenmedi.");
  }
  document.body.removeChild(alan);
}
