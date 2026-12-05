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