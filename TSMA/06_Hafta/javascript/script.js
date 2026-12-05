/*-------------Form Validation-------------*/

const form = document.getElementById("İletişimFormu");
const errormsg = document.getElementById("error");
const kayitTablosu = document.getElementById("kayitTablosu");
const kayitKartlari = document.getElementById("kayitKartlari");

let kayitListesi = JSON.parse(localStorage.getItem("kayitListesi")) || [];


if (form) {
    form.addEventListener('submit', function(e){
    e.preventDefault();

    const yeniKayit = {
            ad: document.getElementById("ad").value.trim(),
            soyad: document.getElementById("soyad").value,
            cinsiyet: document.getElementById("cinsiyet").value,
            tc: document.getElementById("tc").value.trim(),
            email: document.getElementById("posta").value.trim(),
            telefon: document.getElementById("telefon").value.trim(),
            kurum: document.getElementById("kurum").value,
            sebep: document.getElementById("sebep").value,
            aciklama: document.getElementById("aciklama").value
        };

    if (yeniKayit.ad.length < 3) {
            errormsg.innerText = "İsim en az 3 karakter içermelidir";
            return;
    }

    if(!yeniKayit.email.includes('@') || !yeniKayit.email.includes(".")){
        errormsg.innerText = "Email geçerli değil";
        return;
    }

    if(yeniKayit.tc.length < 11){
        errormsg.innerText = "Geçerli bir T.C. Numarası giriniz (en az 11 hane)";
        return;
    }

    if (yeniKayit.telefon.length < 10) {
        errormsg.innerText = "Geçerli bir telefon numarası giriniz (en az 10 hane)";
        return;
    }


    errormsg.innerText = "";
    kayitListesi.push(yeniKayit);
    localStorage.setItem("kayitListesi", JSON.stringify(kayitListesi));

    ekraniGuncelle();
    form.reset();

    alert("Form geçerli! Gönderiliyor")
    });
}


/*-------------Tablo ve Kart Listeleme-------------*/
function ekraniGuncelle() {
    if (!kayitTablosu || !kayitKartlari) return;

    kayitTablosu.innerHTML = "";
    kayitKartlari.innerHTML = "";

    kayitListesi.forEach(function(kayit) {
        kayitTablosu.innerHTML += `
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

        kayitKartlari.innerHTML += `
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
}

ekraniGuncelle();


/*-------------Tablo / Kart Görünüm Geçişi-------------*/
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

/*-------------Silah ve Mühimmat Yönetimi-------------*/
const donemKategorileri = {
    "Osmanlı": [
        "Tüfekler",
        "Karabinalar",
        "Tabancalar",
        "Ağır/Hafif Makineli Tüfekler",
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

let silahListesi = JSON.parse(localStorage.getItem("silahEnvanteri")) || [];
let duzenleIndex = -1;

function kategorileriGuncelle(secilenDonem) {
    if (!kategoriSelect) return;

    kategoriSelect.innerHTML = "";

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
            ad: document.getElementById("silahAdi").value,
            donem: document.getElementById("donem").value,
            kategori: document.getElementById("kategori").value,
            yil: document.getElementById("uretimYili").value.trim(),
            ozellik: document.getElementById("silahOzellik").value.trim()
        };

        // --- Hatalı / Boş Veri Kontrolleri ---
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

        // Aynı isimde kayıt engeli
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

    iptalBtn.addEventListener("click", function () {
        duzenleIndex = -1;
        silahFormu.reset();
        kategorileriGuncelle("");
        silahError.innerText = "";
        silahKaydetBtn.innerText = "Envantere Ekle";
        iptalBtn.style.display = "none";
    });
}

function tumEnvanteriCiz() {
    if (silahTablosu) {
        silahTablosu.innerHTML = "";
        silahListesi.forEach(function (silah, index) {
            silahTablosu.innerHTML += `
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
    }

    if (osmanliDinamikTablo) {
        osmanliDinamikTablo.innerHTML = "";
        silahListesi
            .filter(silah => silah.donem === "Osmanlı")
            .forEach(function (silah) {
                osmanliDinamikTablo.innerHTML += `
                    <tr>
                        <td>${silah.ad}</td>
                        <td>${silah.kategori}</td>
                        <td>${silah.yil}</td>
                        <td>${silah.ozellik}</td>
                    </tr>
                `;
            });
    }

    if (tcDinamikTablo) {
        tcDinamikTablo.innerHTML = "";
        silahListesi
            .filter(silah => silah.donem === "Cumhuriyet")
            .forEach(function (silah) {
                tcDinamikTablo.innerHTML += `
                    <tr>
                        <td>${silah.ad}</td>
                        <td>${silah.kategori}</td>
                        <td>${silah.yil}</td>
                        <td>${silah.ozellik}</td>
                    </tr>
                `;
            });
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

/*-------------Dark/Light Mode-------------*/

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