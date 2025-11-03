## 1. Yapı ve Modülerlik
- Html, Css ve Javascript kullanılarak tasarlandı.
- Herhangi bir framework kullanılmadı.
- Kod yapısı 2 fonksiyon etrafında kuruldu:
- `createElement()` : obje oluşturma
- `updateSeesawAngle()` : fizik ve denge hesaplamaları
- Ayrıca reset ve restart butonları da kullanıldı.

 ## 2. Fiziksel Modelleme
 -  Fizik kısmında `torque = weight × distance` formülü kullanıldı. 
 - Pivot noktasını `transform-origin: center center` olarak ayarlandı ve tahterevalli döndüğü zaman objelerin konumu bozulmadı.
 -  Açı hesabını `(rightTorque - leftTorque) / 10` formülünden elde edip +30 ve -30 arası sınırlandı.

 ## 3. Kullanıcı Deneyimi (UX)
 - Tıklanan yere obje eklenmesi,
 - **Info panel:** Left weight, Right weight, Next weight, Tilt angle
 - **Next Weight :** önceden görünür olması
 - **Max 6 Obje limiti**

 ## 4. Yapay Zeka Kullanımı 
 - Bu proje boyunca yapay zekayı yardımcı amaçla kullandım: 
 - **Kodlama süreci :** Syntax hatası kontrolü, `transform-origin`,`event.offsetX,translateX()`davranışları 
 ve bazı komutları anlamada referans olarak.
 - **Yapısal Kararlar:** Kod düzeni ve yorumlama kısmında fikir desteği aldım. 
