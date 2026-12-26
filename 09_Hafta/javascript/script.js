/*------------- Güvenli Veri Okuma Yardımcısı -------------*/
function guvenliStorageOku(anahtar) {
    try {
        return JSON.parse(localStorage.getItem(anahtar)) || [];
    } catch (e) {
        return [];
    }
}

/*------------- Form Validation (İletişim Formu) -------------*/
const form = document.getElementById("İletişimFormu");
const errormsg = document.getElementById("error");
const kayitTablosu = document.getElementById("kayitTablosu");
const kayitKartlari = document.getElementById("kayitKartlari");

let kayitListesi = guvenliStorageOku("kayitListesi");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const yeniKayit = {
            ad: document.getElementById("ad").value.trim(),
            soyad: document.getElementById("soyad").value.trim(),
            cinsiyet: document.getElementById("cinsiyet").value,
            tc: document.getElementById("tc").value.trim(),
            email: document.getElementById("posta").value.trim(),
            telefon: document.getElementById("telefon").value.trim(),
            kurum: document.getElementById("kurum").value,
            sebep: document.getElementById("sebep").value,
            aciklama: document.getElementById("aciklama").value.trim()
        };

        if (yeniKayit.ad.length < 3) {
            errormsg.innerText = "İsim en az 3 karakter içermelidir.";
            return;
        }

        if (yeniKayit.soyad.length < 2) {
            errormsg.innerText = "Soyisim en az 2 karakter içermelidir.";
            return;
        }

        if (!yeniKayit.email.includes("@") || !yeniKayit.email.includes(".")) {
            errormsg.innerText = "Geçerli bir e-posta adresi giriniz.";
            return;
        }

        if (!/^\d{11}$/.test(yeniKayit.tc)) {
            errormsg.innerText = "Geçerli bir T.C. Kimlik Numarası giriniz (11 rakam).";
            return;
        }

        if (!/^\d{10,11}$/.test(yeniKayit.telefon)) {
            errormsg.innerText = "Geçerli bir telefon numarası giriniz (10 veya 11 rakam).";
            return;
        }

        errormsg.innerText = "";
        kayitListesi.push(yeniKayit);
        localStorage.setItem("kayitListesi", JSON.stringify(kayitListesi));

        ekraniGuncelle();
        form.reset();

        alert("Form geçerli! Kayıt başarıyla eklendi.");
    });
}

/*------------- Tablo ve Kart Listeleme (Performanslı Tek Seferde Render) -------------*/
function ekraniGuncelle() {
    if (!kayitTablosu || !kayitKartlari) return;

    let tabloHTML = "";
    let kartHTML = "";

    kayitListesi.forEach(function (kayit) {
        tabloHTML += `
            <tr>
                <td>${kayit.ad} ${kayit.soyad}</td>
                <td>${kayit.cinsiyet}</td>
                <td>${kayit.tc}</td>
                <td>${kayit.email}</td>
                <td>${kayit.telefon}</td>
                <td>${kayit.kurum}</td>
                <td>${kayit.sebep}</td>
                <td>${kayit.aciklama}</td>
            </tr>
        `;

        kartHTML += `
            <div class="kayit-karti">
                <span class="sebep-etiket">${kayit.sebep}</span>
                <h4>${kayit.ad} ${kayit.soyad}</h4>
                <p><strong>Kurum:</strong> ${kayit.kurum}</p>
                <p><strong>Cinsiyet:</strong> ${kayit.cinsiyet}</p>
                <p><strong>T.C. No:</strong> ${kayit.tc}</p>
                <p><strong>E-Posta:</strong> ${kayit.email}</p>
                <p><strong>Telefon:</strong> ${kayit.telefon}</p>
                <p><strong>Açıklama:</strong> ${kayit.aciklama}</p>
            </div>
        `;
    });

    kayitTablosu.innerHTML = tabloHTML;
    kayitKartlari.innerHTML = kartHTML;
}

ekraniGuncelle();

/*------------- Tablo / Kart Görünüm Geçişi -------------*/
const gorunumBtn = document.getElementById("gorunumBtn");
const tabloAlani = document.getElementById("tabloAlani");
const kartAlani = document.getElementById("kartAlani");

if (gorunumBtn && tabloAlani && kartAlani) {
    gorunumBtn.addEventListener("click", function () {
        if (tabloAlani.style.display !== "none") {
            tabloAlani.style.display = "none";
            kartAlani.style.display = "block";
            gorunumBtn.innerText = "📋 Tablo Görünümüne Geç";
        } else {
            kartAlani.style.display = "none";
            tabloAlani.style.display = "block";
            gorunumBtn.innerText = "🗂️ Kart Görünümüne Geç";
        }
    });
}

/*------------- Silah ve Mühimmat Yönetimi (CRUD) -------------*/
const donemKategorileri = {
    "Osmanlı": [
        "Tüfekler",
        "Karabinalar",
        "Tabancalar",
        "Ağır / Hafif Makineli Tüfekler",
        "Özel Silahlar",
        "El Bombaları"
    ],
    "Cumhuriyet": [
        "Tabancalar",
        "Av Tüfekleri",
        "Hafif Makineli Tüfekler",
        "Piyade Tüfekler",
        "Keskin Nişancı ve Anti Materyal Tüfekler",
        "Makineli Tüfekler",
        "Bombalar ve Mayınlar"
    ]
};

const donemSelect = document.getElementById("donem");
const kategoriSelect = document.getElementById("kategori");
const silahFormu = document.getElementById("silahFormu");
const silahError = document.getElementById("silahError");
const silahTablosu = document.getElementById("silahTablosu");
const silahKaydetBtn = document.getElementById("silahKaydetBtn");
const iptalBtn = document.getElementById("iptalBtn");

const osmanliDinamikTablo = document.getElementById("osmanliDinamikTablo");
const tcDinamikTablo = document.getElementById("tcDinamikTablo");

let silahListesi = guvenliStorageOku("silahEnvanteri");
let duzenleIndex = -1;

function kategorileriGuncelle(secilenDonem) {
    if (!kategoriSelect) return;

    if (!secilenDonem || !donemKategorileri[secilenDonem]) {
        kategoriSelect.innerHTML = '<option value="">-- Önce Dönem Seçmelisiniz --</option>';
        kategoriSelect.disabled = true;
        return;
    }

    kategoriSelect.disabled = false;
    kategoriSelect.innerHTML = '<option value="">-- Kategori Seçiniz --</option>';

    donemKategorileri[secilenDonem].forEach(function (kat) {
        const option = document.createElement("option");
        option.value = kat;
        option.textContent = kat;
        kategoriSelect.appendChild(option);
    });
}

if (donemSelect) {
    donemSelect.addEventListener("change", function () {
        kategorileriGuncelle(this.value);
    });
}

if (silahFormu) {
    silahFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const yeniSilah = {
            ad: document.getElementById("silahAdi").value.trim(),
            donem: document.getElementById("donem").value,
            kategori: document.getElementById("kategori").value,
            yil: document.getElementById("uretimYili").value.trim(),
            ozellik: document.getElementById("silahOzellik").value.trim()
        };

        if (yeniSilah.ad === "") {
            silahError.innerText = "Lütfen silah/mühimmat adı giriniz.";
            return;
        }
        if (yeniSilah.donem === "") {
            silahError.innerText = "Lütfen dönem seçiniz.";
            return;
        }
        if (yeniSilah.kategori === "") {
            silahError.innerText = "Lütfen kategori seçiniz.";
            return;
        }
        if (!/^\d{4}$/.test(yeniSilah.yil) || Number(yeniSilah.yil) < 1302 || Number(yeniSilah.yil) > 2026) {
            silahError.innerText = "Geçerli bir 4 haneli yıl giriniz (1302 - 2026 arası).";
            return;
        }
        if (yeniSilah.ozellik === "") {
            silahError.innerText = "Lütfen silahın teknik özelliklerini giriniz.";
            return;
        }

        const ayniKayitVar = silahListesi.some((item, idx) =>
            item.ad.toLowerCase() === yeniSilah.ad.toLowerCase() && idx !== duzenleIndex
        );
        if (ayniKayitVar) {
            silahError.innerText = "Bu silah/mühimmat zaten envanterde kayıtlı!";
            return;
        }

        silahError.innerText = "";

        if (duzenleIndex === -1) {
            silahListesi.push(yeniSilah);
            alert("Yeni kayıt envantere eklendi!");
        } else {
            silahListesi[duzenleIndex] = yeniSilah;
            duzenleIndex = -1;
            silahKaydetBtn.innerText = "Envantere Ekle";
            iptalBtn.style.display = "none";
            alert("Kayıt güncellendi!");
        }

        localStorage.setItem("silahEnvanteri", JSON.stringify(silahListesi));
        silahFormu.reset();
        kategorileriGuncelle("");
        tumEnvanteriCiz();
    });

    if (iptalBtn) {
        iptalBtn.addEventListener("click", function () {
            duzenleIndex = -1;
            silahFormu.reset();
            kategorileriGuncelle("");
            silahError.innerText = "";
            silahKaydetBtn.innerText = "Envantere Ekle";
            iptalBtn.style.display = "none";
        });
    }
}

/*------------- Vitrin Tablolarının Orijinal Sıra Hafızası -------------*/
const tabloOrijinalSatirlari = new Map();
document.querySelectorAll("main table").forEach((tablo) => {
    const tbody = tablo.querySelector("tbody");
    if (tbody && tbody.id !== "silahTablosu" && tbody.id !== "kayitTablosu") {
        tabloOrijinalSatirlari.set(tablo, Array.from(tbody.querySelectorAll("tr")));
    }
});

function tumEnvanteriCiz() {
    if (silahTablosu) {
        let envanterHTML = "";
        silahListesi.forEach(function (silah, index) {
            envanterHTML += `
                <tr>
                    <td>${silah.ad}</td>
                    <td>${silah.donem}</td>
                    <td>${silah.kategori}</td>
                    <td>${silah.yil}</td>
                    <td>${silah.ozellik}</td>
                    <td>
                        <div class="islem-butonlari">
                            <button type="button" class="btn-duzenle" onclick="silahDuzenle(${index})">✏️ Düzenle</button>
                            <button type="button" class="btn-sil" onclick="silahSil(${index})">🗑️ Sil</button>
                        </div>
                    </td>
                </tr>
            `;
        });
        silahTablosu.innerHTML = envanterHTML;
    }

    if (osmanliDinamikTablo) {
        let osmanliHTML = "";
        silahListesi
            .filter(silah => silah.donem === "Osmanlı")
            .forEach(function (silah) {
                osmanliHTML += `
                    <tr>
                        <td>${silah.ad}</td>
                        <td>${silah.kategori}</td>
                        <td>${silah.yil}</td>
                        <td>${silah.ozellik}</td>
                    </tr>
                `;
            });
        osmanliDinamikTablo.innerHTML = osmanliHTML;

        const osmanliTablo = osmanliDinamikTablo.closest("table");
        if (osmanliTablo) {
            tabloOrijinalSatirlari.set(osmanliTablo, Array.from(osmanliDinamikTablo.querySelectorAll("tr")));
        }
    }

    if (tcDinamikTablo) {
        let tcHTML = "";
        silahListesi
            .filter(silah => silah.donem === "Cumhuriyet")
            .forEach(function (silah) {
                tcHTML += `
                    <tr>
                        <td>${silah.ad}</td>
                        <td>${silah.kategori}</td>
                        <td>${silah.yil}</td>
                        <td>${silah.ozellik}</td>
                    </tr>
                `;
            });
        tcDinamikTablo.innerHTML = tcHTML;

        const tcTablo = tcDinamikTablo.closest("table");
        if (tcTablo) {
            tabloOrijinalSatirlari.set(tcTablo, Array.from(tcDinamikTablo.querySelectorAll("tr")));
        }
    }
}

function silahDuzenle(index) {
    const secilen = silahListesi[index];
    document.getElementById("silahAdi").value = secilen.ad;
    document.getElementById("donem").value = secilen.donem;

    kategorileriGuncelle(secilen.donem);
    document.getElementById("kategori").value = secilen.kategori;

    document.getElementById("uretimYili").value = secilen.yil;
    document.getElementById("silahOzellik").value = secilen.ozellik;

    duzenleIndex = index;
    silahKaydetBtn.innerText = "Değişiklikleri Kaydet";
    iptalBtn.style.display = "inline-block";
    silahError.innerText = "";
}

function silahSil(index) {
    if (confirm(`"${silahListesi[index].ad}" kaydını silmek istediğinize emin misiniz?`)) {
        silahListesi.splice(index, 1);
        localStorage.setItem("silahEnvanteri", JSON.stringify(silahListesi));
        if (duzenleIndex === index) iptalBtn.click();
        tumEnvanteriCiz();
    }
}

tumEnvanteriCiz();

/*------------- Canlı Arama, Filtreleme ve Sıralama -------------*/
const vitrinArama = document.getElementById("vitrinArama");
const vitrinKategori = document.getElementById("vitrinKategori");
const vitrinSirala = document.getElementById("vitrinSirala");

function yilSayisinaCevir(yilMetni) {
    const romenMap = {
        "XIII": 1200, "XIV": 1300, "XV": 1400, "XVI": 1500,
        "XVII": 1600, "XVIII": 1700, "XIX": 1800, "XX": 1900, "XXI": 2000
    };
    const temiz = yilMetni.trim().toUpperCase();
    for (const [romen, deger] of Object.entries(romenMap)) {
        if (temiz.startsWith(romen + ".") || temiz.startsWith(romen + "-") || temiz === romen) {
            return deger;
        }
    }
    const eslesme = temiz.match(/\d{4}/);
    return eslesme ? Number(eslesme[0]) : 9999;
}

function vitrinSayfasiniFiltreleVeSirala() {
    if (!vitrinArama && !vitrinKategori && !vitrinSirala) return;

    const aranan = vitrinArama ? vitrinArama.value.toLowerCase().trim() : "";
    const secilenKat = vitrinKategori ? vitrinKategori.value : "Tümü";
    const siralama = vitrinSirala ? vitrinSirala.value : "varsayilan";

    const mainIcerik = document.querySelector("main");
    if (!mainIcerik) return;

    let aktifKategoriBasligi = "";
    const elemanlar = Array.from(mainIcerik.children);

    const tabloKategoriMap = new Map();
    elemanlar.forEach((el) => {
        if (el.tagName === "H2") {
            aktifKategoriBasligi = el.innerText.trim();
        } else if (el.tagName === "TABLE") {
            tabloKategoriMap.set(el, aktifKategoriBasligi);
        }
    });

    tabloOrijinalSatirlari.forEach((orijinalSatirlar, tablo) => {
        const tbody = tablo.querySelector("tbody");
        const tabloKategorisi = tabloKategoriMap.get(tablo) || "";

        let satirlar = [...orijinalSatirlar];

        const kategoriUygun =
            secilenKat === "Tümü" ||
            tabloKategorisi.toLowerCase() === secilenKat.toLowerCase() ||
            (secilenKat === "Sonradan Eklenenler" && (tbody.id === "osmanliDinamikTablo" || tbody.id === "tcDinamikTablo"));

        if (!kategoriUygun) {
            tablo.style.display = "none";
            return;
        }

        let gorunenSatirlar = satirlar.filter((tr) =>
            tr.innerText.toLowerCase().includes(aranan)
        );

        const yilSutunIndex = (tbody.id === "osmanliDinamikTablo" || tbody.id === "tcDinamikTablo") ? 2 : 1;

        if (siralama === "ad-artan") {
            gorunenSatirlar.sort((a, b) =>
                a.cells[0].innerText.trim().localeCompare(b.cells[0].innerText.trim(), "tr")
            );
        } else if (siralama === "ad-azalan") {
            gorunenSatirlar.sort((a, b) =>
                b.cells[0].innerText.trim().localeCompare(a.cells[0].innerText.trim(), "tr")
            );
        } else if (siralama === "yil-artan") {
            gorunenSatirlar.sort((a, b) =>
                yilSayisinaCevir(a.cells[yilSutunIndex].innerText) - yilSayisinaCevir(b.cells[yilSutunIndex].innerText)
            );
        } else if (siralama === "yil-azalan") {
            gorunenSatirlar.sort((a, b) =>
                yilSayisinaCevir(b.cells[yilSutunIndex].innerText) - yilSayisinaCevir(a.cells[yilSutunIndex].innerText)
            );
        } else if (siralama === "uretici-artan") {
            gorunenSatirlar.sort((a, b) =>
                a.cells[1].innerText.trim().localeCompare(b.cells[1].innerText.trim(), "tr")
            );
        } else if (siralama === "uretici-azalan") {
            gorunenSatirlar.sort((a, b) =>
                b.cells[1].innerText.trim().localeCompare(a.cells[1].innerText.trim(), "tr")
            );
        }

        tbody.innerHTML = "";
        if (gorunenSatirlar.length === 0) {
            tablo.style.display = "none";
        } else {
            tablo.style.display = "table";
            const fragment = document.createDocumentFragment();
            gorunenSatirlar.forEach((tr) => fragment.appendChild(tr));
            tbody.appendChild(fragment);
        }
    });

    let sonH2 = null;
    let gorunenTabloVar = false;

    elemanlar.forEach((el) => {
        const tanitimMi = el.parentElement && (el.parentElement.id === "osmanlıtanitim" || el.parentElement.id === "tctanitim");
        if (el.tagName === "H2" && !tanitimMi) {
            if (sonH2) sonH2.style.display = gorunenTabloVar ? "block" : "none";
            sonH2 = el;
            gorunenTabloVar = false;
        } else if (el.tagName === "TABLE") {
            if (el.style.display !== "none") gorunenTabloVar = true;
        }
    });
    if (sonH2) sonH2.style.display = gorunenTabloVar ? "block" : "none";
}

if (vitrinArama) vitrinArama.addEventListener("input", vitrinSayfasiniFiltreleVeSirala);
if (vitrinKategori) vitrinKategori.addEventListener("change", vitrinSayfasiniFiltreleVeSirala);
if (vitrinSirala) vitrinSirala.addEventListener("change", vitrinSayfasiniFiltreleVeSirala);

/*------------- Dark / Light Mode -------------*/
const temaBtn = document.getElementById("temaBtn");

if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark-mode");
    if (temaBtn) temaBtn.innerText = "☀️ Aydınlık Mod";
}

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("tema", "dark");
            temaBtn.innerText = "☀️ Aydınlık Mod";
        } else {
            localStorage.setItem("tema", "light");
            temaBtn.innerText = "🌙 Karanlık Mod";
        }
    });
}