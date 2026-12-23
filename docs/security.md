# Güvenlik ve gizlilik

- AES-256-GCM, Web Crypto API üzerinden kullanılır.
- Anahtar PBKDF2-SHA-256 ile 600.000 iterasyonda türetilir.
- Anahtar ve parola uygulama tarafından ağa gönderilmez.
- Şifreli notlar bu sürümde yalnızca IndexedDB'de tutulur.
- İlk notun salt değeri bu prototipte henüz kalıcı metadata olarak ayrıştırılmadığından, sayfa yenileme/çoklu kayıt senaryoları için parola-kasa metadata modeli geliştirilmelidir.

**Önemli:** Bu bir güvenlik denetiminden geçmiş ürün değildir. Parola kaybı kurtarılamaz; parola yöneticisi kullanın ve gerçek hassas verilerle kullanmadan önce bağımsız denetim yaptırın. HTTPS veya localhost gereklidir; bazı tarayıcılar Web Crypto API'yi güvensiz originlerde kapatır.
