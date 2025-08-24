# 📧 Google Auto Mail Manager

Gmail hesabınızdaki e-postaları otomatik olarak yönetmek için geliştirilmiş web uygulaması.

## ✨ Özellikler

- 🔐 **Google OAuth 2.0** ile güvenli giriş
- 📊 **Gerçek zamanlı istatistikler** (okunmamış ve toplam e-posta sayısı)
- ✅ **Toplu okundu işaretleme** - Tüm okunmamış e-postaları tek tıkla okundu yapın
- 🗑️ **Akıllı e-posta silme** - Tarih ve boyut kriterlerine göre e-postaları kalıcı olarak silin
- 📱 **Responsive tasarım** - Mobil ve masaüstü uyumlu
- ⚡ **Hızlı performans** - Gmail Labels API ile optimize edilmiş

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn
- Google Cloud Console hesabı

### 1. Projeyi klonlayın

```bash
git clone https://github.com/kullaniciadi/google-auto-mark-as-read.git
cd google-auto-mark-as-read
```

### 2. Bağımlılıkları yükleyin

```bash
npm install
```

### 3. Google Cloud Console ayarları

1. [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
2. Yeni bir proje oluşturun
3. **Gmail API**'yi etkinleştirin
4. **OAuth consent screen** oluşturun:
   - User Type: External
   - Scopes ekleyin:
     - `https://www.googleapis.com/auth/gmail.modify`
     - `https://www.googleapis.com/auth/gmail.readonly`
     - `https://www.googleapis.com/auth/userinfo.email`
     - `https://www.googleapis.com/auth/userinfo.profile`
5. **Credentials** > **OAuth 2.0 Client IDs** oluşturun
6. Authorized redirect URIs: `http://localhost:3000/auth/google/callback`

### 4. Çevre değişkenlerini ayarlayın

`.env` dosyası oluşturun:

```env
# Google OAuth 2.0 Kimlik Bilgileri
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback

# Uygulama Ayarları
PORT=3000
SESSION_SECRET=your_session_secret_here
```

### 5. Uygulamayı başlatın

```bash
npm start
```

Tarayıcıda `http://localhost:3000` adresini açın.

## 📖 Kullanım

### Giriş Yapma
1. Ana sayfada "Google ile Giriş Yap" butonuna tıklayın
2. Google hesabınızla giriş yapın
3. Gerekli izinleri verin

### E-posta İstatistikleri
- Dashboard'da okunmamış ve toplam e-posta sayısını görün
- İstatistikler otomatik olarak güncellenir

### Toplu Okundu İşaretleme
1. "Tümünü Okundu Yap" butonuna tıklayın
2. Tüm okunmamış e-postalar okundu olarak işaretlenir
3. İşlem durumu gerçek zamanlı olarak gösterilir

### E-posta Silme
1. Tarih kriteri: Belirli tarihten önce gelen e-postalar
2. Boyut kriteri: Belirli boyuttan büyük e-postalar
3. "E-postaları Sil" butonuna tıklayın
4. **⚠️ Dikkat: Bu işlem geri alınamaz!**

## 🛠️ Teknik Detaylar

### Teknolojiler
- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Authentication**: Google OAuth 2.0
- **API**: Gmail API v1
- **Styling**: Bootstrap 5, Font Awesome

### API Endpoints
- `GET /` - Ana sayfa
- `GET /auth/google` - Google OAuth başlatma
- `GET /auth/google/callback` - OAuth callback
- `GET /dashboard` - Dashboard sayfası
- `POST /api/mark-as-read` - Toplu okundu işaretleme
- `POST /api/delete-emails` - E-posta silme
- `GET /api/email-stats` - E-posta istatistikleri
- `GET /logout` - Çıkış

### Gmail API Özellikleri
- **Labels API**: INBOX message count için
- **Messages API**: E-posta listeleme ve işlemler
- **Batch Operations**: 1000 e-posta limiti ile toplu işlemler
- **Pagination**: Büyük veri setleri için sayfalama

## 🔒 Güvenlik

- OAuth 2.0 ile güvenli kimlik doğrulama
- Session tabanlı oturum yönetimi
- Çevre değişkenleri ile hassas bilgi koruması
- HTTPS desteği (production için)

## 📱 Tarayıcı Desteği

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## ⚠️ Uyarılar

- **E-posta silme işlemi geri alınamaz!**
- Büyük e-posta kutularında işlemler zaman alabilir
- Gmail API kotalarına dikkat edin
- Test ortamında önce küçük veri setleriyle deneyin

## 🆘 Destek

Sorun yaşıyorsanız:
1. [Issues](https://github.com/kullaniciadi/google-auto-mark-as-read/issues) sayfasını kontrol edin
2. Yeni issue oluşturun
3. Hata mesajlarını ve log'ları ekleyin

## 📈 Gelecek Özellikler

- [ ] E-posta filtreleme ve arama
- [ ] Otomatik e-posta arşivleme
- [ ] E-posta yedekleme
- [ ] Çoklu hesap desteği
- [ ] Webhook entegrasyonu
- [ ] API rate limiting
- [ ] Docker desteği

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!
