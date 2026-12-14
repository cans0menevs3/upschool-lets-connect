# Let’s Connect! · UP School BGK ’27

Birbirini Geliştiren Kadınlar açılışında Community Builder (CB) ekibinin Zoom odalarında oynatabileceği bir tanışma oyunu. Her CB kendi ekranında bir tur başlatır ve soruları ekran paylaşımıyla gösterir. Katılımcılar söz alarak veya Zoom sohbetinden yanıt verir. Oyunda giriş, oda kodu, sohbet veya yanıt toplama özelliği yoktur.

## İlk turunu başlat

1. Oyunu aç ve **Soruları seç** düğmesine bas.
2. **Rastgele çek** ile soru sayısını belirle veya **Kendim seçeyim** ile 40 soru arasından istediklerini işaretle. Her iki modda da sorular karışık sırayla ve tekrarsız gelir.
3. Soru başına süreyi seç ve **Kaydet** düğmesine bas. Varsayılan 5 soru ve 60 saniye, geçişler hariç 5 dakika sürer.
4. Zoom’da oyun penceresini paylaş. Sağ üstten tam ekrana geç ve **İlk soruyu çek** düğmesine bas.
5. Her soruda birkaç gönüllüye söz ver. Süre dolunca soru ekranda kalır. Hazır olduğunda **Sonraki soru** ile ilerle ve son soruda **Bitir** düğmesine bas.

| Kontrol | İşlev |
| --- | --- |
| → / ← | Sonraki veya önceki soruya geçer. Geçişte sayaç baştan başlar. |
| Duraklat / Devam et | Sayacı durdurur veya sürdürür. |
| +15 sn | Mevcut soruya 15 saniye ekler. |
| Yeniden oyna | Aynı ayarlarla yeni bir tur başlatır. |

## Kendi sorularını hazırla

**Soruları seç → Soru havuzunu düzenle** bölümüne her satıra bir soru yaz. Havuz en fazla 50 soru, her soru en fazla 180 karakter olabilir. Seçim modunda değiştirdiğin soruları tekrar işaretle. Oyun sırasında ayarları kaydetmek mevcut turu sonlandırır.

Ayarlar tarayıcının yerel depolamasında tutulur. Başka bir cihazdaki CB kendi seçimini yapar. Kaynak dosyadaki güncel soru listesini yüklemek için **Varsayılanlar → Kaydet** seçeneğini kullan. Bu işlem kişisel soru havuzunu ve seçimlerini sıfırlar.

## Bilgisayarda çalıştırma

GitHub’da **Code → Download ZIP** ile projeyi indir, arşivi çıkar ve `index.html` dosyasını tarayıcıda aç. HTML, CSS ve iki JavaScript dosyasını aynı klasörde tut. Kurulum, sunucu veya internet bağlantısı gerekmez.

## Vercel ile yayınlama

Vercel’de **Add New → Project** üzerinden [upschool-lets-connect](https://github.com/cans0menevs3/upschool-lets-connect) deposunu içe aktar. Proje kökünü `./`, Framework Preset seçimini **Other** olarak bırak. Build Command alanını boş bırak ve çıktı dizini olarak proje kökünü kullan. **Deploy** sonrasında oluşan bağlantıyı açıp ilk sorunun göründüğünü kontrol et.

## Kaynak dosyalar

| Dosya | İçerik |
| --- | --- |
| [index.html](index.html) | Oyun ekranı, çizimler ve ayar formu |
| [styles.css](styles.css) | Renkler, tipografi ve farklı ekran boyutlarına uyum |
| [questions.js](questions.js) | Varsayılan Türkçe sorular |
| [game.js](game.js) | Soru seçimi, karıştırma, sayaç ve tarayıcı ayarları |

Kalıcı bir soru eklemek için `questions.js` içindeki `defaults` dizisine yeni bir metin ekle. Dosyayı UTF-8 olarak kaydet. Oyunu açıp **Kendim seçeyim** bölümünde yeni soruyu ara. Yalnızca o soruyu seçerek bir tur başlat ve doğru metnin göründüğünü kontrol et.
