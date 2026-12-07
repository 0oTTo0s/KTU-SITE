document.addEventListener("DOMContentLoaded", function () {
    // 1. Sol taraftaki "Keşfet" menüsü
    const acilirMenu = document.querySelector(".acilir-menu");
    const acilirBtn = document.querySelector(".acilir-btn");

    // 2. Sağ üst köşedeki "Fakülteler" menüsü
    const fakulteMenu = document.querySelector(".fakulte-menu");
    const fakulteBtn = document.querySelector(".fakulte-btn");
    const fakulteItems = document.querySelectorAll(".fakulte-item");

    if (acilirBtn && acilirMenu) {
        acilirBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            if (fakulteMenu) fakulteMenu.classList.remove("acik");
            acilirMenu.classList.toggle("acik");
        });
    }

    if (fakulteBtn && fakulteMenu) {
        fakulteBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            if (acilirMenu) acilirMenu.classList.remove("acik");
            fakulteMenu.classList.toggle("acik");
        });
    }

    // Fakülteye tıklayınca o fakültenin bölümlerini aç
    fakulteItems.forEach(function (item) {
        const btn = item.querySelector(".fakulte-item-btn");
        if (btn) {
            btn.addEventListener("click", function (e) {
                e.stopPropagation();
                fakulteItems.forEach(function (diger) {
                    if (diger !== item) diger.classList.remove("acik");
                });
                item.classList.toggle("acik");
            });
        }
    });

    // Boş bir yere tıklanınca tüm açık menüleri kapat
    document.addEventListener("click", function () {
        if (acilirMenu) acilirMenu.classList.remove("acik");
        if (fakulteMenu) fakulteMenu.classList.remove("acik");
        fakulteItems.forEach(function (item) {
            item.classList.remove("acik");
        });
    });
});