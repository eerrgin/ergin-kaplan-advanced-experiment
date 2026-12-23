# Mimari

QuietNote, bağımlılıksız ve tarayıcı-öncelikli bir not kasası deneyidir. Arayüz statik HTML/CSS/ES modules kullanır; veri IndexedDB'de saklanır. Şifreleme Web Crypto API ile istemcide yapılır.

## Veri akışı

1. Kullanıcı parola girer.
2. PBKDF2-SHA-256 ile 600.000 iterasyonda AES-256-GCM anahtarı türetilir.
3. Not içeriği rastgele 96-bit IV ile şifrelenir.
4. Şifreli payload IndexedDB'ye yazılır.

## Eşzamanlama durumu

Vector clock ve eğitim amaçlı temel OT dönüşüm fonksiyonu bulunmaktadır. Bu sürümde ağ üzerinden eşzamanlama sunucusu/taşıyıcısı yoktur; dolayısıyla çoklu cihaz senkronizasyonu iddia edilmez. Gerçek bir taşıyıcı eklenmeden bu özellik üretim özelliği sayılmamalıdır.

## Trade-off

CRDT yerine OT araştırma tercihi, kısa ve sıralı tek-kullanıcı notları varsayımına dayanır. OT algoritması bu prototipte sınırlı insert/delete işlemlerini kapsar; genel amaçlı eşzamanlı düzenleme çözümü değildir. Vector clock cihaz saatine bağlı değildir; ancak saat kayması politikası henüz uygulanmamıştır.
