# Güvenlik ve gizlilik

- Not başlığı ve gövdesi tek JSON payload olarak AES-256-GCM ile şifrelenir.
- Şifreleme Web Crypto API üzerinden tarayıcıda gerçekleşir.
- Anahtar PBKDF2-SHA-256 ile 600.000 iterasyonda türetilir.
- Anahtar ve parola uygulama tarafından ağa gönderilmez.
- Şifreli notlar IndexedDB'de tutulur; salt, vector clock ve güncelleme zamanı metadata olarak görünür.
- Başlıklar da içerikle birlikte şifrelenir; not listesi kasa açıldıktan sonra bellekte çözülür.

**Önemli:** Bu bir güvenlik denetiminden geçmiş ürün değildir. Parola kaybı kurtarılamaz; parola yöneticisi kullanın ve gerçek hassas verilerle kullanmadan önce bağımsız denetim yaptırın. HTTPS veya localhost gereklidir; bazı tarayıcılar Web Crypto API'yi güvensiz originlerde kapatır.
