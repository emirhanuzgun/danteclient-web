<div align="center">

# DANTECLIENT

**Sıfır yük, maksimum FPS.**  
Otomatik Fabric optimizasyon paketi, Modrinth & CurseForge yöneticisi ve dahili DanteCore moduyla modern Minecraft launcher.

<br />

[![Son Sürüm](https://img.shields.io/github/v/release/emirhanuzgun/danteclient-web?label=S%C3%BCr%C3%BCm&style=flat-square&labelColor=111114&color=c084fc)](https://github.com/emirhanuzgun/danteclient-web/releases/latest)
[![İndirmeler](https://img.shields.io/github/downloads/emirhanuzgun/danteclient-web/total?label=%C4%B0ndirme&style=flat-square&labelColor=111114&color=00f2ff)](https://github.com/emirhanuzgun/danteclient-web/releases)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-27272a?style=flat-square&labelColor=111114)

<br />

[![Windows için İndir](https://img.shields.io/badge/Windows%20i%C3%A7in%20%C4%B0ndir-.exe-00f2ff?style=for-the-badge&labelColor=111114)](https://github.com/emirhanuzgun/danteclient-web/releases/latest/download/DanteClient-Setup.exe)
[![Web Sitesi](https://img.shields.io/badge/Web%20Sitesi-Vitrin-c084fc?style=for-the-badge&labelColor=111114)](https://danteclient-web.vercel.app)
[![Sürüm Notları](https://img.shields.io/badge/S%C3%BCr%C3%BCm%20Notlar%C4%B1-Releases-27272a?style=for-the-badge&labelColor=111114)](https://github.com/emirhanuzgun/danteclient-web/releases)
[![Hata Bildir](https://img.shields.io/badge/Hata%20Bildir-Issues-27272a?style=for-the-badge&labelColor=111114)](https://github.com/emirhanuzgun/danteclient-web/issues)

<br />

<img src="assets/launcher-preview.png" alt="DanteClient Launcher Arayüzü" width="92%" />

<br /><br />

![Fabric](https://img.shields.io/badge/Fabric-111114?style=flat-square&logoColor=white)
![Sodium](https://img.shields.io/badge/Sodium-111114?style=flat-square)
![Lithium](https://img.shields.io/badge/Lithium-111114?style=flat-square)
![FerriteCore](https://img.shields.io/badge/FerriteCore-111114?style=flat-square)
![Entity Culling](https://img.shields.io/badge/Entity%20Culling-111114?style=flat-square)
![ImmediatelyFast](https://img.shields.io/badge/ImmediatelyFast-111114?style=flat-square)
![ModernFix](https://img.shields.io/badge/ModernFix-111114?style=flat-square)
![Iris Shaders](https://img.shields.io/badge/Iris%20Shaders-111114?style=flat-square)
![Modrinth](https://img.shields.io/badge/Modrinth-00f2ff?style=flat-square&labelColor=111114)
![CurseForge](https://img.shields.io/badge/CurseForge-c084fc?style=flat-square&labelColor=111114)
![Ely.by](https://img.shields.io/badge/Ely.by-27272a?style=flat-square)
![Discord RPC](https://img.shields.io/badge/Discord%20RPC-27272a?style=flat-square)

</div>

---

## Nasıl Çalışır?

```mermaid
flowchart LR
    A["DanteClient Başlat"] --> B["Fabric + FPS Paketi"]
    B --> C["DanteCore & Pelerin"]
    C --> D["G1GC + GPU Önceliği"]
    D --> E["Oyuna Giriş (Quick Play)"]
```

---

## Öne Çıkan Özellikler

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Otomatik FPS Paketi</b><br />
      Seçtiğin sürüme uyumlu <b>Fabric Loader</b>, <b>Sodium</b>, <b>Lithium</b>, <b>FerriteCore</b>, <b>Entity Culling</b>, <b>ImmediatelyFast</b> ve uyumlu sürümlerde <b>ModernFix</b> tek tıkla kurulur.
    </td>
    <td width="50%" valign="top">
      <b>Sistem & JVM Optimizasyonu</b><br />
      Lag spike önleyici <b>G1GC JVM argümanları</b>, otomatik <b>Yüksek Performans GPU</b> ataması, <b>Yüksek İşlem Önceliği</b> ve RAM tasarrufu için otomatik launcher gizleme.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>DanteCore & Pelerin Sistemi</b><br />
      Dahili <b>DanteCore</b> modu ile oyun içi menü, HUD düzenleyici, <b>Ely.by</b> entegrasyonu ve presiz (<code>online-mode=false</code>) sunucularda çalışan özel pelerin desteği.
    </td>
    <td width="50%" valign="top">
      <b>Modrinth & CurseForge</b><br />
      Mod, shader ve kaynak paketlerini tek tıkla ara, bağımlılıklarıyla kur, sürükle-bırak ile yerel <code>.jar</code>/<code>.zip</code> ekle ve SHA-1 kontrolüyle tek tıkla güncelle.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>İçerik & Galeri Yönetimi</b><br />
      Modlar, shaderlar (otomatik <b>Iris Shaders</b> kurulumuyla), kaynak paketleri ve oyun içi (<code>F2</code>) ekran görüntüsü galerisi tek ekranda.
    </td>
    <td width="50%" valign="top">
      <b>Hızlı Giriş & Profiller</b><br />
      Ana ekrandan doğrudan sunucuya bağlanma (<b>Quick Play</b>), izole çoklu profil, oynama süresi takibi ve eski <code>.minecraft</code> veri aktarımı.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>Akıllı Çökme Analizcisi</b><br />
      Oyun beklenmedik şekilde kapanırsa hata loglarını tarayıp nedeni (mod çakışması, RAM, Java/OpenGL) özetler ve tek tıkla profil onarımı sunar.
    </td>
    <td width="50%" valign="top">
      <b>Canlı Ayarlar & RPC</b><br />
      FOV, chunk mesafesi ve hazır grafik profillerini (FPS / Dengeli / Sinematik) oyuna girmeden ayarla; anlık <b>Discord Rich Presence</b> ve otomatik güncelleme.
    </td>
  </tr>
</table>

---

## Standart Launcher vs DanteClient

| Özellik | Standart Launcher | DanteClient |
| :--- | :---: | :---: |
| Otomatik Fabric + FPS Optimizasyon Paketi | — | **✓** |
| Dahili Oyun İçi Menü, HUD & Pelerin Sistemi (**DanteCore**) | — | **✓** |
| Modrinth & CurseForge Tek Tıkla Kurulum / SHA-1 Güncelleme | — | **✓** |
| Otomatik GPU Önceliği, G1GC & Yüksek İşlem Önceliği | — | **✓** |
| Akıllı Çökme Analizcisi & Tek Tıkla Profil Onarımı | — | **✓** |
| Ana Ekrandan Doğrudan Sunucuya Giriş (Quick Play) | — | **✓** |
| Reklamsız, Hafif Arayüz & Otomatik Launcher Gizleme | — | **✓** |

---

## Hızlı Kurulum

<table>
  <tr>
    <td align="center" width="33%">
      <b>01 · İndir</b><br /><br />
      <a href="[https://github.com/emirhanuzgun/danteclient-web/releases/latest/download/DanteClient-Setup.exe](https://github.com/emirhanuzgun/danteclient-web/releases/latest/download/DanteClient-Setup.exe)">DanteClient-Setup.exe</a> dosyasını indir.
    </td>
    <td align="center" width="33%">
      <b>02 · Kur</b><br /><br />
      Kurulumu çalıştır ve launcher'ı açıp hesabını bağla.
    </td>
    <td align="center" width="33%">
      <b>03 · Oyna</b><br /><br />
      Sürümünü seç ve <b>Oyna</b>'ya bas — Fabric ve FPS paketi otomatik hazır olur.
    </td>
  </tr>
</table>

> [!NOTE]
> **Java Gereksinimi:** Minecraft `1.21.x` sürümleri için **Java 21+**, yeni nesil `26.x` sürümleri için **Java 25+** gereklidir. Bilgisayarında uygun Java yoksa launcher açılışta seni doğrudan indirme sayfasına yönlendirir.

> [!IMPORTANT]
> **Windows SmartScreen Uyarısı:** Bağımsız bir geliştirici projesi olduğu için ücretli dijital imza sertifikası bulunmamaktadır. Kurulumda *"Windows kişisel bilgisayarınızı korudu"* uyarısı çıkarsa **Ek bilgi → Yine de çalıştır** adımıyla devam edebilirsin.

---

## Sıkça Sorulan Sorular

<details>
<summary><b>Güncellemeleri nasıl alırım?</b></summary>
<br />
DanteClient dahili otomatik güncelleyiciye sahiptir. Yeni bir sürüm yayınlandığında arka planda indirilir ve tek tıkla kurulur; ayrıca tüm sürümlere <a href="[https://github.com/emirhanuzgun/danteclient-web/releases](https://github.com/emirhanuzgun/danteclient-web/releases)">Releases</a> sayfasından ulaşabilirsin.
</details>

<details>
<summary><b>Eski .minecraft dünyalarımı ve sunucularımı aktarabilir miyim?</b></summary>
<br />
Evet. Launcher içindeki veri aktarımı aracıyla mevcut <code>.minecraft</code> klasöründeki dünyaları, sunucu listesini, kaynak paketlerini ve ekran görüntülerini tek tıkla yeni profiline taşıyabilirsin.
</details>

<details>
<summary><b>Hata buldum veya özellik önermek istiyorum, nereye yazmalıyım?</b></summary>
<br />
<a href="[https://github.com/emirhanuzgun/danteclient-web/issues](https://github.com/emirhanuzgun/danteclient-web/issues)">Issues</a> sekmesinden yeni bir kayıt açabilirsin. Çökme durumlarında launcher'ın çökme analizcisindeki özeti eklemen çözümü hızlandırır.
</details>

---

<div align="center">

<sub>DanteClient bağımsız bir Minecraft launcher projesidir; Mojang AB veya Microsoft ile resmi bir bağlantısı yoktur.</sub>

</div>
