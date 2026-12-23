# Çakışma senaryoları

Bu dosya test planını tanımlar; aşağıdaki sonuçlar henüz ölçülmüş benchmark sonucu değildir.

| Senaryo | Test yaklaşımı | Durum |
|---|---|---|
| Eşzamanlı yazma | Aynı pozisyonda iki insert operasyonunu deterministik client ID ile dönüştür | OT birim testi var; kapsam sınırlı |
| 40 saniye offline | İki istemcinin bağlantısını kesip yeniden bağlama | Ağ taşıyıcısı yok; uygulanmadı |
| Cihaz saati kayması | Sistem saatini ±10 dakika değiştir | Sıralama vector clock ile; durdurma politikası yok |
| %30 paket kaybı | Test taşıyıcısında rastgele paket düşürme | Taşıyıcı yok; uygulanmadı |

## Raporlama

Gerçek cihaz, tarayıcı sürümü, not sayısı, payload boyutu ve ölçüm komutunu kaydetmeden performans rakamı yayımlamayın.
