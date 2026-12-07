const araclar = [
    { ad: "Fiat Egea", fiyat: 1200 },
    { ad: "Renault Clio", fiyat: 1500 },
    { ad: "Toyota Corolla", fiyat: 1800 },
    { ad: "Volkswagen Passat", fiyat: 2500 },
    { ad: "BMW 320i", fiyat: 3500 },
    { ad: "Hyundai Tucson", fiyat: 2800 }
];


function fiyatHesapla(fiyat, gun) {
    return fiyat * gun;
}


const hesaplaButon = document.getElementById("hesapla");

if (hesaplaButon) {

    hesaplaButon.addEventListener("click", function () {

        let adSoyad = document.getElementById("adSoyad").value.trim();
        let email = document.getElementById("email");
        let fiyat = Number(document.getElementById("arac").value);
        let gun = Number(document.getElementById("gun").value);
        let sonuc = document.getElementById("sonuc");

        if (adSoyad === "" || email.value.trim() === "" || gun === 0) {
            sonuc.textContent = "Lütfen tüm alanları doldurunuz.";
            sonuc.style.color = "red";
            return;
        }

        if (!email.checkValidity()) {
            sonuc.textContent = "Geçerli bir e-posta adresi giriniz.";
            sonuc.style.color = "red";
            return;
        }

        if (gun < 1 || !Number.isInteger(gun)) {
            sonuc.textContent = "Geçerli bir gün sayısı giriniz.";
            sonuc.style.color = "red";
            return;
        }

        let toplam = fiyatHesapla(fiyat, gun);
        let secilenArac = "";

        for (let i = 0; i < araclar.length; i++) {
            if (araclar[i].fiyat === fiyat) {
                secilenArac = araclar[i].ad;
                break;
            }
        }

        sonuc.style.color = "green";

        sonuc.textContent =
            secilenArac + " - " +
            gun + " günlük toplam ücret: " +
            toplam.toLocaleString("tr-TR") + " TL";

    });
}


const iletisimForm = document.getElementById("iletisimForm");

if (iletisimForm) {

    iletisimForm.noValidate = true;

    iletisimForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let ad = document.getElementById("iletisimAd").value.trim();
        let email = document.getElementById("iletisimEmail");
        let konu = document.getElementById("konu").value.trim();
        let mesaj = document.getElementById("mesaj").value.trim();
        let sonuc = document.getElementById("iletisimSonuc");

        if (ad === "" || email.value.trim() === "" ||
            konu === "" || mesaj === "") {

            sonuc.textContent = "Lütfen tüm alanları doldurunuz.";
            sonuc.style.color = "red";
            return;
        }

        if (!email.checkValidity()) {
            sonuc.textContent = "Geçerli bir e-posta adresi giriniz.";
            sonuc.style.color = "red";
            return;
        }

        sonuc.style.color = "green";
        sonuc.textContent = "Form başarıyla tamamlandı. Teşekkür ederiz!";

        iletisimForm.reset();

    });
}
