# Kozmik Evren - Deployment Notları

## GitHub Pages için Deployment Adımları

### 1. Repository Oluşturma

1. GitHub'da yeni bir repository oluşturun:
   - Repository adı: `astronomy-site` (veya istediğiniz bir isim)
   - Public olarak ayarlayın
   - README eklemeyin (zaten var)

### 2. Yerel Repository'yi Git ile Başlatma

Terminal'de proje klasörüne gidin ve aşağıdaki komutları çalıştırın:

```bash
cd d:\Projects\astronomy-site

# Git repository'yi başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit: Kozmik Evren - Modern Astronomi Sitesi"

# Ana branch'i main olarak ayarla
git branch -M main

# Remote repository ekle (username'i kendi GitHub kullanıcı adınızla değiştirin)
git remote add origin https://github.com/USERNAME/astronomy-site.git

# Push to GitHub
git push -u origin main
```

### 3. GitHub Pages Ayarları

1. GitHub repository'nizde **Settings** sekmesine gidin
2. Sol menüden **Pages** seçin
3. **Source** bölümünde:
   - Branch: `main`
   - Folder: `/ (root)`
   - **Save** butonuna tıklayın

4. Birkaç dakika sonra siteniz şu adreste yayında olacak:
   ```
   https://USERNAME.github.io/astronomy-site/
   ```

### 4. Özel Domain (Opsiyonel)

Eğer kendi domain adınızı kullanmak isterseniz:

1. Domain sağlayıcınızda (GoDaddy, Namecheap, vb.) CNAME kaydı ekleyin:
   ```
   www  ->  USERNAME.github.io
   ```

2. Repository kök dizinine `CNAME` dosyası oluşturun:
   ```
   www.yourdomain.com
   ```

3. GitHub Pages Settings'de **Custom domain** alanına domain'inizi girin

## Dosya Yapısı

Tüm dosyalar root directory'de olmalı. GitHub Pages otomatik olarak `index.html` dosyasını ana sayfa olarak kullanır.

```
astronomy-site/
├── index.html
├── solar-system.html
├── stars.html
├── galaxies.html
├── cosmic-models.html
├── about.html
├── styles/
├── scripts/
├── README.md
└── .gitignore (opsiyonel)
```

## .gitignore Önerisi

Eğer geliştirme sırasında bazı dosyaları ignore etmek isterseniz:

```
# Editor directories and files
.vscode/
.idea/
*.swp
*.swo
*~

# OS files
.DS_Store
Thumbs.db

# Logs
*.log

# Temporary files
*.tmp
```

## Güncelleme Yapmak

Değişiklik yaptıktan sonra:

```bash
git add .
git commit -m "Update: açıklama"
git push
```

Birkaç dakika içinde değişiklikler yayında olacaktır.

## Sorun Giderme

### Site Yükleniyor Ama CSS/JS Çalışmıyor

- Dosya yollarının doğru olduğundan emin olun (relative paths kullanın)
- Browser console'da hata mesajlarını kontrol edin
- GitHub Pages'in dosyaları yüklediğinden emin olun (Settings > Pages)

### 404 Hatası

- Repository'nin public olduğundan emin olun
- GitHub Pages'in etkinleştirildiğini kontrol edin
- URL'nin doğru olduğundan emin olun

### Değişiklikler Görünmüyor

- Tarayıcı cache'ini temizleyin (Ctrl+Shift+R / Cmd+Shift+R)
- GitHub Pages'in build işleminin tamamlanmasını bekleyin (1-2 dakika)

## Performans İpuçları

1. **Image Optimization**: Görsel kullanacaksanız optimize edin
2. **Minification**: Production için CSS/JS dosyalarını minify edin
3. **CDN**: Three.js gibi kütüphaneler zaten CDN'den geldiği için sorun yok

## SEO İyileştirmeleri

Siteniz zaten SEO-friendly:
- ✅ Semantic HTML
- ✅ Meta descriptions
- ✅ Proper heading hierarchy
- ✅ Alt tags (görsel eklenirse)
- ✅ Fast loading times

## Destek

Herhangi bir sorun yaşarsanız:
1. GitHub Issues kullanın
2. README.md'yi kontrol edin
3. GitHub Pages documentation: https://docs.github.com/en/pages

---

**Hazırlayan:** Elif Su Yılmaz
**Tarih:** Şubat 2026
**Versiyon:** 1.0.0
