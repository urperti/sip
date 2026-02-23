# Yemek Listesi - Basit Sipariş Demo

Bu küçük proje, `malzemeler.txt` içindeki yemek listesinden yararlanarak HTML/CSS/JS ile interaktif bir menü gösterir.

Ne yapar?
- Menüdeki herhangi bir yemeğe tıklayın.
- Tıklanınca yemeğin siparişi alınır ve sağ tarafta "Siparişler" listesine eklenir.
- Aynı zamanda yemeğin ihtiyaç duyduğu malzemeler "Alınacak Malzemeler" listesine eklenir (tekil olarak).
- "Temizle" butonuyla siparişleri ve alınacak malzemeleri sıfırlayabilirsiniz.

Nasıl çalıştırılır (Windows PowerShell):

1. Dosya gezgininde `index.html` dosyasına çift tıklayıp varsayılan tarayıcıda açabilirsiniz.

2. Alternatif olarak, PowerShell'de bulunduğunuz dizine gidip aşağıdaki komutu kullanabilirsiniz:

```powershell
start .\index.html
```

Dosyalar:
- `index.html` - Uygulamanın ana sayfası
- `styles.css` - Basit stiller
- `script.js` - Menü, sipariş ve alışveriş listesi mantığı

İhtiyacınız olursa listeyi filtreleme, malzeme adedini gösterme veya sipariş iptal etme gibi özellikler ekleyebilirim.