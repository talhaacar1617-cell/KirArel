
const araclar = [
    { ad: "Fiat Egea", fiyat: 1200 },
    { ad: "Renault Clio", fiyat: 1500 },
    { ad: "Toyota Corolla", fiyat: 1800 },
    { ad: "Volkswagen Passat", fiyat: 2500 },
    { ad: "BMW 320i", fiyat: 3500 },
    { ad: "Hyundai Tucson", fiyat: 2800 }
];

const isimAlanlari = ["adSoyad", "iletisimAd"];

isimAlanlari.forEach(function(id) {
    const alan = document.getElementById(id);

    if (alan) {
        alan.addEventListener("input", function() {
            alan.value = alan.value.replace(/[^\p{L} ]/gu, "");
        });
    }
});

function fiyatHesapla(fiyat, gun) {
    return fiyat * gun;
}

function para(tutar) {
    return tutar.toLocaleString("tr-TR") + " TL";
}

document.querySelectorAll(".arac").forEach(function(kart) {
    const baslik = kart.querySelector("h3");
    const buton = kart.querySelector("a");

    if (baslik && buton) {
        const arac = araclar.find(function(a) {
            return a.ad === baslik.textContent.trim();
        });

        if (arac) {
            buton.href = "rezervasyon.html?arac=" + arac.fiyat;
        }
    }
});

const aracSecimi = document.getElementById("arac");

if (aracSecimi) {
    const parametre = new URLSearchParams(window.location.search);
    const secilen = parametre.get("arac");

    if (araclar.some(a => a.fiyat === Number(secilen))) {
        aracSecimi.value = secilen;
    }
}

const hesaplaButon = document.getElementById("hesapla");

if (hesaplaButon) {

    hesaplaButon.addEventListener("click", function() {

        let ad = document.getElementById("adSoyad").value.trim();
        let email = document.getElementById("email");
        let fiyat = Number(aracSecimi.value);
        let gun = Number(document.getElementById("gun").value);
        let sonuc = document.getElementById("sonuc");

        sonuc.style.color = "red";

        if (ad === "" || email.value.trim() === "") {
            sonuc.textContent = "Lütfen tüm alanları doldurunuz.";
            return;
        }

        if (!/^[\p{L} ]+$/u.test(ad)) {
            sonuc.textContent = "Ad soyad sadece harf içermelidir.";
            return;
        }

        if (!email.checkValidity()) {
            sonuc.textContent = "Geçerli bir e-posta giriniz.";
            return;
        }

        if (gun < 1 || !Number.isInteger(gun)) {
            sonuc.textContent = "Geçerli bir gün sayısı giriniz.";
            return;
        }

        let secilenArac = "";

        for (let i = 0; i < araclar.length; i++) {
            if (araclar[i].fiyat === fiyat) {
                secilenArac = araclar[i].ad;
                break;
            }
        }

        if (secilenArac === "") {
            sonuc.textContent = "Lütfen bir araç seçiniz.";
            return;
        }

        let toplam = fiyatHesapla(fiyat, gun);
        let onOdeme = toplam * 0.20;
        let kalan = toplam - onOdeme;

        sonuc.style.color = "#14213d";

        sonuc.innerHTML = `
            <div class="rezervasyon-ozet">
                <h2>Rezervasyon Özeti</h2>
                <p>Araç: ${secilenArac}</p>
                <p>Kiralama süresi: ${gun} gün</p>
                <p>Günlük ücret: ${para(fiyat)}</p>
                <hr>
                <p>Toplam ücret: ${para(toplam)}</p>
                <p>Ön ödeme (%20): ${para(onOdeme)}</p>
                <p>Kalan ödeme: ${para(kalan)}</p>
                <button type="button" id="onayla">
                    Rezervasyonu Onayla
                </button>
                <small>Bu işlem temsilidir. Gerçek ödeme alınmaz.</small>
            </div>
        `;

        document.getElementById("onayla").addEventListener("click", function() {
            sonuc.innerHTML = `
                <div class="rezervasyon-ozet">
                    <h2>Rezervasyon Onaylandı!</h2>
                    <p>Örnek rezervasyonunuz oluşturuldu.</p>
                    <p>Araç: ${secilenArac}</p>
                    <p>Toplam ücret: ${para(toplam)}</p>
                    <p>Ön ödeme tutarı: ${para(onOdeme)}</p>
                    <p>Gerçek ödeme veya kiralama yapılmamıştır.</p>
                    <a href="index.html">Ana Sayfaya Dön</a>
                </div>
            `;
        });

    });

    document.getElementById("rezervasyonForm").addEventListener("input", function() {
        document.getElementById("sonuc").textContent = "";
    });
}

const iletisimForm = document.getElementById("iletisimForm");

if (iletisimForm) {

    iletisimForm.noValidate = true;

    iletisimForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let ad = document.getElementById("iletisimAd").value.trim();
        let email = document.getElementById("iletisimEmail");
        let konu = document.getElementById("konu").value.trim();
        let mesaj = document.getElementById("mesaj").value.trim();
        let sonuc = document.getElementById("iletisimSonuc");

        sonuc.style.color = "red";

        if (ad === "" || email.value.trim() === "" ||
            konu === "" || mesaj === "") {
            sonuc.textContent = "Lütfen tüm alanları doldurunuz.";
            return;
        }

        if (!/^[\p{L} ]+$/u.test(ad)) {
            sonuc.textContent = "Ad soyad sadece harf içermelidir.";
            return;
        }

        if (!email.checkValidity()) {
            sonuc.textContent = "Geçerli bir e-posta adresi giriniz.";
            return;
        }

        sonuc.style.color = "green";
        sonuc.textContent = "Form başarıyla tamamlandı. Teşekkür ederiz!";

        iletisimForm.reset();
    });
}
