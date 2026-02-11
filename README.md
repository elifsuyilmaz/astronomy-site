# Kozmik Evren - Astronomi Rehberi

🌌 Modern, interaktif astronomi ve uzay bilimleri eğitim platformu.

## 🚀 Özellikler

- **Kapsamlı İçerik**: Güneş Sistemi, Yıldızlar, Galaksiler ve Kozmik Modeller
- **İnteraktif 3D Modeller**: Three.js ile gerçekçi uzay simülasyonları
- **Modern Tasarım**: Uzay temalı, görsel açıdan zengin arayüz
- **Responsive**: Tüm cihazlarda mükemmel görüntüleme
- **Türkçe**: Anlaşılır, bilimsel doğrulukta Türkçe içerik

## 📚 İçerik

### Güneş Sistemi
8 gezegen hakkında detaylı bilgiler, özellikler ve görsel kartlar

### Yıldızlar
- Yıldız yaşam döngüsü
- Kara delikler
- Süpernovalar
- Nötron yıldızları

### Galaksiler
- Galaksi türleri (Spiral, Eliptik, Düzensiz)
- Samanyolu galaksisi
- Andromeda galaksisi
- Galaksi çarpışmaları

### Kozmik Modeller
- **Güneş Sistemi Simülasyonu**: İnteraktif yörünge animasyonu
- **Spiral Galaksi**: 15,000 parçacıklı 3D model
- **Kara Delik & Accretion Disk**: Gerçekçi visualizasyon
- **Büyük Patlama Zaman Çizelgesi**: Evrenin 13.8 milyar yıllık tarihi
- **Karanlık Madde**: Bilgilendirici görselleştirme

## 🛠️ Teknolojiler

- **HTML5**: Semantik, SEO-friendly yapı
- **CSS3**: Modern animasyonlar, gradientler, flexbox/grid
- **JavaScript (ES6+)**: OOP prensipleriyle yazılmış modüler kod
- **Three.js**: 3D grafik ve simülasyonlar
- **Google Fonts**: Orbitron & Inter font aileleri

## 💻 Yazılım Prensipleri

- ✅ **KISS** (Keep It Simple, Stupid)
- ✅ **DRY** (Don't Repeat Yourself)
- ✅ **SOLID** (Single Responsibility, Open/Closed)
- ✅ **Responsive Design** (Mobile-first approach)
- ✅ **Performance Optimization**

## 📁 Proje Yapısı

```
astronomy-site/
├── index.html              # Ana sayfa
├── solar-system.html       # Güneş Sistemi
├── stars.html              # Yıldızlar
├── galaxies.html           # Galaksiler
├── cosmic-models.html      # Kozmik Modeller (3D)
├── about.html              # Hakkında
├── styles/
│   ├── main.css           # Ana stil dosyası
│   ├── solar-system.css   # Güneş Sistemi stilleri
│   ├── cosmic-models.css  # 3D modeller stilleri
│   └── content-page.css   # İçerik sayfaları stilleri
├── scripts/
│   ├── main.js            # Ana JavaScript
│   ├── space-animation.js # Ana sayfa 3D animasyon
│   └── cosmic-models.js   # 3D model simülasyonları
└── README.md
```

## 🚀 Kurulum ve Çalıştırma

### Yerel Geliştirme

1. Repoyu klonlayın:
```bash
git clone https://github.com/[username]/astronomy-site.git
cd astronomy-site
```

2. Bir yerel sunucu başlatın:
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# Live Server (VS Code Extension)
# Sağ tık > Open with Live Server
```

3. Tarayıcınızda açın:
```
http://localhost:8000
```

### GitHub Pages Deployment

1. GitHub'da yeni bir repository oluşturun
2. Dosyaları repository'ye yükleyin:
```bash
git init
git add .
git commit -m "Initial commit: Kozmik Evren website"
git branch -M main
git remote add origin https://github.com/[username]/astronomy-site.git
git push -u origin main
```

3. Repository Settings > Pages:
   - Source: `main` branch
   - Folder: `/ (root)`
   - Save

4. Siteniz şu adreste yayında olacak:
```
https://[username].github.io/astronomy-site/
```

## 🌟 Özellikler ve Kullanım

### İnteraktif Kontroller

**Güneş Sistemi Simülasyonu:**
- ▶ Başlat: Animasyonu başlatır
- ⏸ Duraklat: Hareketi durdurur
- ↻ Sıfırla: Başlangıç pozisyonuna döner
- Hız: Animasyon hızını ayarlar

**Galaksi Modeli:**
- 🔄 Döndür: Galaksiyi döndürür
- ⏹ Durdur: Dönüşü durdurur
- Dönüş Hızı: Hız kontrolü

**Kara Delik:**
- ▶ Başlat: Accretion disk animasyonunu başlatır
- ⏸ Durdur: Animasyonu durdurur

### Responsive Tasarım

- 📱 Mobil: < 768px
- 💻 Tablet: 768px - 1024px
- 🖥️ Desktop: > 1024px

## 📖 Kaynaklar

- NASA (National Aeronautics and Space Administration)
- ESA (European Space Agency)
- Hubble Space Telescope
- Wikipedia Astronomi Makaleleri
- Scientific American
- Astronomy Magazine

## 👩‍💻 Geliştirici

**Elif Su Yılmaz**

Web Developer & Astronomy Enthusiast

## 📄 Lisans

MIT License - Eğitim amaçlı kullanım için özgür

## 🙏 Teşekkürler

Bu proje, uzay bilimlerini sevdirmek ve bilimi erişilebilir kılmak amacıyla geliştirilmiştir.

---

⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!

🌌 **"Yıldızlara bakmak, geçmişe bir yolculuktur."**
