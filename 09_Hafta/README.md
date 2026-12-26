# ⚔️ Türk Silah ve Mühimmat Arşivi

Osmanlı İmparatorluğu'nun kuruluş döneminden günümüz Türkiye Cumhuriyeti envanterine kadar uzanan tarihi ve modern silah ve mühimmat sistemlerini belgeleyen, dinamik envanter yönetimi ve canlı filtreleme sunan web tabanlı veri arşivi uygulaması.

---

## 📌 Proje Bilgileri
- **Öğrenci Adı Soyadı:** Efe TÖRE
- **Öğrenci Numarası:** 25290219
- **Üniversite / Bölüm:** Ankara Üniversitesi – Bilgisayar Mühendisliği
- **Ders Adı:** Ağ Tabanlı Programlama
- **GitHub Deposu:** [efetore552-png/A-Tabanl-Programlama](https://github.com/efetore552-png/A-Tabanl-Programlama)
- **Google Drive Klasörü:** [Proje Teslim ve Video Klasörü](https://drive.google.com/drive/u/0/folders/1KoDDZlvgNotjDEy2wdbqZD62kdAa3ULt)

---

## 💻 Kurulum ve Çalıştırma

Projeyi bilgisayarınızda yerel olarak çalıştırmak için aşağıdaki adımları takip edebilirsiniz:

### 1. Depoyu İndirin (Klonlayın)
```bash
git clone [https://github.com/efetore552-png/A-Tabanl-Programlama.git](https://github.com/efetore552-png/A-Tabanl-Programlama.git)
```
*(Alternatif olarak GitHub sayfasından **Code > Download ZIP** seçeneğiyle projeyi indirebilirsiniz.)*

### 2. Projeyi Başlatın
1. İndirdiğiniz `A-Tabanl-Programlama` klasörünü **Visual Studio Code** ile açın.
2. `anasayfa.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğiyle (veya dosyaya çift tıklayarak doğrudan güncel bir web tarayıcısında) projeyi görüntüleyin.

---

## 🚀 Temel Özellikler

* **Tarihsel Arşiv Sayfaları (`osmanlı.html` & `tc.html`):** Dönemlere ve silah sınıflarına ayrılmış teknik özellik, üretim yılı, üretici ve kalibre tabloları.
* **Canlı Arama, Filtreleme ve Sıralama:** Tüm tablolarda anlık metin arama, kategori bazlı filtreleme ve kronolojik (Romen rakamları dahil) / alfabetik sıralama motoru.
* **Dinamik Envanter Yönetimi (`envanter.html`):** Döneme bağlı dinamik kategori seçimiyle yeni silah/mühimmat ekleme, güncelleme ve silme (CRUD) işlemleri.
* **İletişim ve Hata Bildirim Formu (`iletişimformu.html`):** İstemci taraflı veri doğrulama (*Validation*) ve kayıtları **Tablo** veya **Kart** görünümünde listeleme seçeneği.
* **Kalıcı Veri Depolama (`localStorage`):** Eklenen envanter kayıtları, iletişim bildirimleri ve tema tercihlerinin tarayıcı hafızasında kalıcı olarak saklanması ve vitrin sayfalarıyla anlık senkronizasyonu.
* **Karanlık / Aydınlık Mod:** Tüm sayfalarda senkronize çalışan tema desteği.
* **Tam Mobil Uyumluluk (Responsive):** 768px altı ekranlar için dikey hizalanan menü, tam genişlikli form elemanları, tek sütun kayıt kartları ve yatay kaydırılabilir veri tabloları.

---

## 📂 Proje Klasör Yapısı

```text
A-Tabanl-Programlama/
├── anasayfa.html          # Proje tanıtımı ve genel bilgilendirme
├── osmanlı.html           # Osmanlı İmparatorluğu silah ve mühimmat arşivi
├── tc.html                # Türkiye Cumhuriyeti envanter arşivi
├── iletişimformu.html     # Doğrulamalı bildirim formu ve tablo/kart görünümü
├── envanter.html          # Dinamik silah ekleme, güncelleme ve silme paneli
├── README.md              # Proje dokümantasyonu
├── css/
│   └── stil.css           # CSS değişkenleri, karanlık mod ve responsive kurallar
├── javascript/
│   └── script.js          # CRUD, filtreleme/sıralama motoru ve localStorage yönetimi
└── images/
    ├── mit.png            # Kurumsal logo görseli
    ├── osmanlıarması.svg  # Osmanlı İmparatorluğu arması (vektörel)
    └── tcarması.webp      # Türkiye Cumhuriyeti arması
```

---

## 🛠️ Kullanılan Teknolojiler ve Mimari Yaklaşımlar

* **HTML5:** Semantik sayfa iskeleti (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), `<thead>`/`<tbody>` tablo ayrımı, `aria-label` ekran okuyucu etiketleri, `inputmode="numeric"` mobil klavye desteği ve `defer` ile gecikmesiz script yükleme.
* **CSS3:** `:root` özel renk değişkenleri, Flexbox yerleşimi, `:has()` seçicisiyle dinamik sütun genişlikleri ve `@media (max-width: 768px)` mobil kırılım noktası.
* **Vanilla JavaScript (ES6+):** `Map` tabanlı orijinal DOM sıra koruması, `DocumentFragment` ve tek seferlik `innerHTML` güncellemeleriyle yüksek render performansı, `try/catch` destekli güvenli `localStorage` yönetimi.

---

## 📊 Kalite, Erişilebilirlik ve Performans Testleri

Projenin son aşamasında Google Lighthouse, Chrome DevTools ve çoklu tarayıcı testleri tamamlanmıştır:

* **Google Lighthouse Skorları:** SEO **100**, Best Practices **96**, Accessibility **96** (TBT ve CLS metrikleri sıfır gecikme/kayma ile yeşil bantta).
* **Hata Kontrolü:** Chrome DevTools Console üzerinde sıfır çalışma zamanı hatası.
* **Tarayıcı ve Cihaz Uyumluluğu:** Google Chrome ve Microsoft Edge üzerinde masaüstü ve mobil görünümler doğrulandı.