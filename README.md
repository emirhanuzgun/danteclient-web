<div align="center">

# DANTECLIENT

**Sıfır yük, maksimum FPS. Otomatik Fabric optimizasyon paketi, Modrinth & CurseForge yöneticisi ve dahili DanteCore moduyla modern Minecraft launcher.**

[![Son Sürüm](https://img.shields.io/github/v/release/emirhanuzgun/danteclient-web?label=S%C3%BCr%C3%BCm&color=c084fc&style=for-the-badge)](https://github.com/emirhanuzgun/danteclient-web/releases/latest)
[![İndirmeler](https://img.shields.io/github/downloads/emirhanuzgun/danteclient-web/total?label=%C4%B0ndirme&color=00f2ff&style=for-the-badge)](https://github.com/emirhanuzgun/danteclient-web/releases)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-18181b?style=for-the-badge)

[**Windows için İndir (.exe)**](https://github.com/emirhanuzgun/danteclient-web/releases/latest/download/DanteClient-Setup.exe) · [**Web Sitesi**](https://danteclient-web.vercel.app) · [**Sürüm Notları**](https://github.com/emirhanuzgun/danteclient-web/releases) · [**Hata Bildir**](https://github.com/emirhanuzgun/danteclient-web/issues)

<br />

<img src="assets/launcher-preview.png" alt="DanteClient Launcher Arayüzü" width="90%" />

</div>

---

## Neden DanteClient?

| Kategori | Özellikler |
| :--- | :--- |
| **Otomatik FPS Paketi** | Seçtiğin sürüme uyumlu **Fabric Loader**, **Sodium**, **Lithium**, **FerriteCore**, **Entity Culling**, **ImmediatelyFast** ve uyumlu sürümlerde **ModernFix** tek tıkla kurulur. |
| **Sistem & JVM Optimizasyonu** | Lag spike önleyici **G1GC JVM argümanları**, otomatik **Yüksek Performans GPU** ataması, **Yüksek İşlem Önceliği** ve RAM tasarrufu için otomatik launcher gizleme. |
| **DanteCore & Pelerin Sistemi** | Dahili **DanteCore** modu ile oyun içi menü, HUD düzenleyici, **Ely.by** entegrasyonu ve presiz (`online-mode=false`) sunucularda çalışan özel pelerin desteği. |
| **Modrinth & CurseForge** | Mod, shader ve kaynak paketlerini tek tıkla ara, bağımlılıklarıyla kur, sürükle-bırak ile yerel `.jar`/`.zip` ekle ve SHA-1 kontrolüyle tek tıkla güncelle. |
| **İçerik & Galeri Yönetimi** | Modlar, shaderlar (otomatik **Iris Shaders** kurulumuyla), kaynak paketleri ve oyun içi (`F2`) ekran görüntüsü galerisi tek ekranda. |
| **Hızlı Giriş & Profiller** | Ana ekrandan doğrudan sunucuya bağlanma (**Quick Play**), izole çoklu profil, oynama süresi takibi ve eski `.minecraft` veri aktarımı. |
| **Akıllı Çökme Analizcisi** | Oyun beklenmedik şekilde kapanırsa hata loglarını tarayıp nedeni (mod çakışması, RAM, Java/OpenGL) özetler ve tek tıkla profil onarımı sunar. |
| **Canlı Ayarlar & RPC** | FOV, chunk mesafesi ve hazır grafik profillerini (FPS / Dengeli / Sinematik) oyuna girmeden ayarla; anlık **Discord Rich Presence** ve arka planda otomatik güncelleme. |

---

## Hızlı Kurulum

1. **[DanteClient-Setup.exe](https://github.com/emirhanuzgun/danteclient-web/releases/latest/download/DanteClient-Setup.exe)** dosyasını indir.
2. Kurulumu çalıştır ve launcher'ı aç.
3. Hesabını bağla, sürümünü seç ve **Oyna** butonuna bas — gerekli Fabric ve FPS modları otomatik hazırlanır.

> [!NOTE]
> **Java Gereksinimi:** Minecraft `1.21.x` sürümleri için **Java 21+**, yeni nesil `26.x` sürümleri için **Java 25+** gereklidir. Bilgisayarında uygun Java yoksa launcher açılışta seni doğrudan indirme sayfasına yönlendirir.

> [!IMPORTANT]
> **Windows SmartScreen Uyarısı:** Bağımsız bir geliştirici projesi olduğu için ücretli dijital imza sertifikası bulunmamaktadır. Kurulumda *"Windows kişisel bilgisayarınızı korudu"* uyarısı çıkarsa **Ek bilgi → Yine de çalıştır** adımıyla devam edebilirsin.

---

## Sıkça Sorulan Sorular

<details>
<summary><b>Güncellemeleri nasıl alırım?</b></summary>
<br />
DanteClient dahili otomatik güncelleyiciye sahiptir. Yeni bir sürüm yayınlandığında arka planda indirilir ve tek tıkla kurulur; ayrıca tüm sürümlere <a href="https://github.com/emirhanuzgun/danteclient-web/releases">Releases</a> sayfasından ulaşabilirsin.
</details>

<details>
<summary><b>Eski .minecraft dünyalarımı ve sunucularımı aktarabilir miyim?</b></summary>
<br />
Evet. Launcher içindeki veri aktarımı aracıyla mevcut <code>.minecraft</code> klasöründeki dünyaları, sunucu listesini, kaynak paketlerini ve ekran görüntülerini tek tıkla yeni profiline taşıyabilirsin.
</details>

<details>
<summary><b>Hata buldum veya özellik önermek istiyorum, nereye yazmalıyım?</b></summary>
<br />
<a href="https://github.com/emirhanuzgun/danteclient-web/issues">Issues</a> sekmesinden yeni bir kayıt açabilirsin. Çökme durumlarında launcher'ın çökme analizcisindeki özeti eklemen çözümü hızlandırır.
</details>

---

<div align="center">

<sub>DanteClient bağımsız bir Minecraft launcher projesidir; Mojang AB veya Microsoft ile resmi bir bağlantısı yoktur.</sub>

</div>
