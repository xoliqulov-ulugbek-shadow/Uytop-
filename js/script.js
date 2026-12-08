
document.addEventListener("DOMContentLoaded", () => {
    const t = value => window.UyTopLang ? UyTopLang.t(value) : value;
    const housesGrid = document.getElementById("houses-grid");
    const pageTitle = document.getElementById("page-title");
    const pageCount = document.getElementById("page-count");
    const searchInput = document.getElementById("search-input");
    const roomsFilter = document.getElementById("rooms-filter");
    const sortSelect = document.getElementById("sort-select");
    let pageUylar = [];
    const isHomePage = /(^|\/)index\.html$/.test(location.pathname.toLowerCase()) || location.pathname.endsWith("/");
    let activeCurrency = "UZS";
    let usdRate = null;

    if (document.querySelector(".mySwiper") && typeof Swiper !== "undefined") {
        new Swiper(".mySwiper", {
            loop: true,
            autoplay: { delay: 4000, disableOnInteraction: false },
            navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
            pagination: { el: ".swiper-pagination", clickable: true },
            speed: 700
        });
    }

    const getPrice = price => Number(String(price || "").replace(/[^\d]/g, "")) || 0;
    const formatPrice = price => getPrice(price).toLocaleString("en-US");
    const formatDisplayPrice = price => {
        const amount = getPrice(price);
        const formatUzNumber = value => Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        const formatUsdNumber = value => {
            const rounded = Math.round(value);
            const digits = String(rounded);
            return digits.length === 4
                ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
                : rounded.toLocaleString("en-US");
        };
        if (activeCurrency === "USD" && usdRate) {
            let usd = Math.round(amount * 1000000 * usdRate);
            if (usd % 1000 === 0) usd = usd / 1000;
            return `$${formatUsdNumber(usd)}`;
        }
        return `${formatUzNumber(amount)} ${t("mln so'm")}`;
    };

    function alternateHouseTypes(items) {
        const apartments = items.filter(item => item.type === "kop-qavatli");
        const privateHomes = items.filter(item => item.type === "hovlili");
        const mixed = [];
        const total = Math.max(apartments.length, privateHomes.length);
        for (let i = 0; i < total; i++) {
            if (apartments[i]) mixed.push(apartments[i]);
            if (privateHomes[i]) mixed.push(privateHomes[i]);
        }
        return mixed;
    }

    function animateCounter(element, target) {
        if (!element) return;
        const duration = 1150;
        const start = performance.now();
        const draw = now => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.round(target * eased).toLocaleString("en-US");
            if (progress < 1) requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
    }

    function setupHomeStats(items) {
        const apartments = items.filter(item => item.type === "kop-qavatli").length;
        const privateHomes = items.filter(item => item.type === "hovlili").length;
        let visits = 24000;
        if (!sessionStorage.getItem("uytop-visit-counted")) {
            visits += 1;
            localStorage.setItem("uytop-local-visits", String(visits));
            sessionStorage.setItem("uytop-visit-counted", "1");
        }
        animateCounter(document.getElementById("stat-apartments"), apartments);
        animateCounter(document.getElementById("stat-houses"), privateHomes);
        animateCounter(document.getElementById("stat-visits"), visits);
        animateCounter(document.getElementById("stat-sold"), 20000);
    }

    async function setupCurrency() {
        let button = document.getElementById("currency-toggle");
        let note = document.getElementById("currency-rate-note");
        if (!button && housesGrid) {
            const header = document.querySelector(".controls-bar") || document.querySelector(".section-header");
            if (header) {
                const tools = document.createElement("div");
                tools.className = "currency-tools";
                tools.innerHTML = '<span id="currency-rate-note">Jonli kurs yuklanmoqda...</span><button id="currency-toggle" class="currency-toggle" type="button">UZS <i class="bx bx-transfer"></i> USD</button>';
                header.appendChild(tools);
                button = tools.querySelector("button");
                note = tools.querySelector("span");
            }
        }
        if (!button) return;
        button.addEventListener("click", () => {
            if (!usdRate) {
                if (note) note.textContent = t("Valyuta kursi hozircha mavjud emas");
                return;
            }
            activeCurrency = activeCurrency === "UZS" ? "USD" : "UZS";
            button.innerHTML = activeCurrency === "UZS" ? 'UZS <i class="bx bx-transfer"></i> USD' : 'USD <i class="bx bx-transfer"></i> UZS';
            document.querySelectorAll(".house-card").forEach(card => {
                const price = card.dataset.price;
                const oldPrice = card.dataset.oldPrice;
                const current = card.querySelector(".new-price");
                const old = card.querySelector(".old-price");
                if (current) current.textContent = formatDisplayPrice(price);
                if (old && oldPrice) old.textContent = formatDisplayPrice(oldPrice);
            });
            document.querySelectorAll(".house-detail-modal .detail-price").forEach(el => el.textContent = formatDisplayPrice(el.dataset.price));
        });
        try {
            const response = await fetch("https://open.er-api.com/v6/latest/UZS", { cache: "no-store" });
            if (!response.ok) throw new Error("Exchange rate API unavailable");
            const data = await response.json();
            const rate = Number(data?.rates?.USD);
            if (!Number.isFinite(rate) || rate <= 0) throw new Error("USD rate is missing");
            usdRate = rate;
            if (note) note.textContent = `${t("Jonli kurs")}: 1 USD = ${(1 / rate).toLocaleString("uz-UZ", { maximumFractionDigits: 0 })} UZS`;
            document.querySelectorAll(".house-card").forEach(card => {
                const price = card.dataset.price;
                const oldPrice = card.dataset.oldPrice;
                card.querySelectorAll(".new-price").forEach(el => el.textContent = formatDisplayPrice(price));
                const old = card.querySelector(".old-price");
                if (old && oldPrice) old.textContent = formatDisplayPrice(oldPrice);
            });
            document.querySelectorAll(".house-detail-modal .detail-price").forEach(el => el.textContent = formatDisplayPrice(el.dataset.price));
        } catch (error) {
            if (note) note.textContent = t("Valyuta kursini yuklab bo‘lmadi");
        }
    }

    function floorPlanMarkup(house) {
        const rooms = Math.max(1, Number(house.rooms) || 1);
        const seedText = String(house.id || house.title || "uy");
        let seed = 0;
        for (let i = 0; i < seedText.length; i++) seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
        const cols = rooms <= 2 ? 2 : rooms <= 5 ? (seed % 2 ? 2 : 3) : (seed % 2 ? 3 : 4);
        const cellW = 190, cellH = 112, gap = 10, pad = 28;
        const rows = Math.ceil(rooms / cols);
        const width = pad * 2 + cols * cellW + (cols - 1) * gap;
        const palette = ["#eaf3ff", "#f1f7ee", "#fff3e7", "#f5efff"];
        let roomRects = "";
        for (let i = 0; i < rooms; i++) {
            const position = (i + (seed % rooms)) % rooms;
            const x = pad + (position % cols) * (cellW + gap);
            const y = pad + Math.floor(position / cols) * (cellH + gap);
            const fill = palette[(i + seed) % palette.length];
            roomRects += `<g><rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="5" fill="${fill}" stroke="#26364a" stroke-width="5"/><text x="${x + cellW/2}" y="${y + 48}" text-anchor="middle" font-size="17" font-weight="700" fill="#26364a">${t("Xona")} ${i + 1}</text></g>`;
        }
        const utilityY = pad + rows * (cellH + gap);
        const utilities = [t("Oshxona"), t("Hammom"), t("Hojatxona")];
        const utilityFills = ["#fff0c9", "#dff5fa", "#f4e9f7"];
        let utilRects = "";
        utilities.forEach((label, i) => {
            const x = pad + (i % cols) * (cellW + gap);
            const y = utilityY + Math.floor(i / cols) * (cellH + gap);
            utilRects += `<g><rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="5" fill="${utilityFills[i]}" stroke="#26364a" stroke-width="5"/><text x="${x+cellW/2}" y="${y+60}" text-anchor="middle" font-size="16" font-weight="700" fill="#26364a">${label}</text></g>`;
        });
        const height = utilityY + 2 * (cellH + gap) + pad;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#fff"/><text x="${pad}" y="18" font-size="12" fill="#526174">${t("Namunaviy reja")} • ${rooms} ${t("ta xona")}</text>${roomRects}${utilRects}</svg>`;
        const data = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
        return `<section class="modal-floorplan"><div class="modal-section-heading"><div><span class="modal-kicker">${t("ARXITEKTURA REJASI")}</span><h3>${t("Uy chizmasi")}</h3></div><span class="modal-room-count">${rooms} ${t("ta xona")}</span></div><div class="plan-image-frame"><img src="${data}" alt="${rooms} xonali uy uchun alohida namunaviy reja chizmasi"></div><p class="plan-disclaimer">${t("Har bir uy uchun xona soniga mos alohida namunaviy chizma tuzildi. Oshxona, hammom va hojatxona yashash xonalari hisobiga kiritilmagan.")}</p></section>`;
    }

    function openHouseModal(house) {
        const old = document.querySelector(".house-modal-overlay");
        if (old) old.remove();
        const rooms = Number(house.rooms) || 0;
        const overlay = document.createElement("div");
        overlay.className = "house-modal-overlay";
        overlay.innerHTML = `<section class="house-detail-modal" role="dialog" aria-modal="true" aria-label="${escapeHTML(localizeHouseTitle(house.title || "Uy"))}">
            <button class="house-modal-close" type="button" aria-label="${t("Yopish")}"><i class="bx bx-x"></i></button>
            <div class="house-modal-topline"><span class="modal-kicker">${t("UYTOP • BATAFSIL MA'LUMOT")}</span><span class="modal-type-pill">${t(house.type === "kop-qavatli" ? "Ko'p qavatli" : "Hovli")}</span></div>
            <h2 class="house-modal-title">${escapeHTML(localizeHouseTitle(house.title || "Uy"))}</h2>
            <div class="house-modal-main"><div class="house-modal-photo"><img src="${escapeHTML(house.image || "./img/key.png")}" alt="${escapeHTML(house.title || "Uy")}" onerror="this.onerror=null;this.src='./img/key.png'"></div>
            <div class="house-modal-info"><p class="house-modal-location"><i class="bx bx-map-pin"></i> ${escapeHTML(localizeRegion(house.region || "Manzil ko'rsatilmagan"))}</p>
            <strong class="detail-price" data-price="${escapeHTML(house.price)}">${formatDisplayPrice(house.price)}</strong>
            <div class="modal-spec-grid"><div><i class="bx bx-door-open"></i><span><b>${rooms}</b>${t("xona")}</span></div><div><i class="bx bx-ruler"></i><span><b>${escapeHTML(house.area || "—")} m²</b>${t("Maydon")}</span></div><div><i class="bx bx-buildings"></i><span><b>${escapeHTML(localizeFloor(house.floor || "—"))}</b>${t("Qavat")}</span></div><div><i class="bx bx-purchase-tag"></i><span><b>${house.isAksiya ? `-${escapeHTML(house.discount)}%` : t("Oddiy narx")}</b>${t("Taklif")}</span></div></div>
            <div class="modal-description"><h3>${t("Uy haqida")}</h3><p>${t("Ushbu uy")} ${rooms} ${t("xonadan iborat")}, ${t("umumiy maydoni")} ${escapeHTML(house.area || "—")} m². ${t("Manzil va boshqa ko‘rsatkichlar e'lon ma'lumotlari asosida berilgan.")}</p></div>
            <a class="modal-buy-button" href="./kalit.html?uy=${encodeURIComponent(house.id)}">${t("Uyni sotib olish")} <i class="bx bx-right-arrow-alt"></i></a></div></div>
            ${floorPlanMarkup(house)}
        </section>`;
        document.body.appendChild(overlay);
        document.body.classList.add("house-modal-open");
        const onEscape = event => { if (event.key === "Escape") close(); };
        const close = () => {
            overlay.remove();
            document.body.classList.remove("house-modal-open");
            document.removeEventListener("keydown", onEscape);
        };
        overlay.querySelector(".house-modal-close").addEventListener("click", close);
        overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
        document.addEventListener("keydown", onEscape);
        overlay.querySelector(".house-modal-close").focus();
    }

    function setupCardInteractions() {
        if (!housesGrid || housesGrid.dataset.detailsReady) return;
        housesGrid.dataset.detailsReady = "1";
        housesGrid.addEventListener("click", event => {
            if (event.target.closest("a, button")) return;
            const card = event.target.closest(".house-card");
            if (!card) return;
            const house = pageUylar.find(item => String(item.id) === card.dataset.houseId);
            if (house) openHouseModal(house);
        });
        housesGrid.addEventListener("keydown", event => {
            if ((event.key !== "Enter" && event.key !== " ") || !event.target.classList.contains("house-card")) return;
            event.preventDefault();
            const house = pageUylar.find(item => String(item.id) === event.target.dataset.houseId);
            if (house) openHouseModal(house);
        });
    }

    function observeHouseCards() {
        const cards = document.querySelectorAll(".house-card.reveal-pending");
        if (!("IntersectionObserver" in window)) {
            cards.forEach(card => card.classList.add("is-visible"));
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        cards.forEach(card => observer.observe(card));
    }
    const localizeHouseTitle = title => {
        const lang = window.UyTopLang ? UyTopLang.getLanguage() : "uz";
        const value = String(title || "");
        if (lang === "ru") return value
            .replace(/(\d+)\s*xonali\s*xonadon/gi, "$1-комнатная квартира")
            .replace(/(\d+)\s*xonali/gi, "$1-комнатный")
            .replace(/xonadon/gi, "квартира")
            .replace(/hovli uy/gi, "частный дом")
            .replace(/hovli/gi, "дом");
        if (lang === "oz") return t(value);
        return value;
    };
    const localizeRegion = region => {
        const value = String(region || "");
        if ((window.UyTopLang ? UyTopLang.getLanguage() : "uz") !== "ru") return t(value);
        return value
            .replace(/Toshkent sh\./g, "г. Ташкент")
            .replace(/Toshkent vil\./g, "Ташкентская обл.")
            .replace(/Qashqadaryo sh\./g, "г. Кашкадарья")
            .replace(/Samarqand sh\./g, "г. Самарканд")
            .replace(/Farg'ona sh\./g, "г. Фергана")
            .replace(/Qarshi sh\./g, "г. Карши")
            .replace(/Urganch sh\./g, "г. Ургенч")
            .replace(/Jizzax sh\./g, "г. Джизак")
            .replace(/ t\./g, " р-н");
    };
    const localizeFloor = floor => {
        const value = String(floor || "");
        const lang = window.UyTopLang ? UyTopLang.getLanguage() : "uz";
        if (lang === "ru") return value.replace(/qavatli/gi, "этажный").replace(/qavat/gi, "этаж");
        return lang === "oz" ? t(value) : value;
    };
    const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

    function setupRoomsOptions(path) {
        if (!roomsFilter) return;
        let options;
        if (path.includes("uchazka.html")) {
            options = [["all", "Barcha xonalar (5–10)"], ["5", "5 xonali"], ["6", "6 xonali"], ["7", "7 xonali"], ["8", "8 xonali"], ["9+", "9+ xonali"]];
        } else if (path.includes("dom.html")) {
            options = [["all", "Barcha xonalar (1–4)"], ["1", "1 xonali"], ["2", "2 xonali"], ["3", "3 xonali"], ["4", "4 xonali"]];
        } else {
            options = [["all", "Barcha xonalar"], ["1-2", "1–2 xonali"], ["3-4", "3–4 xonali"], ["5-7", "5–7 xonali (Hovli)"], ["8+", "8+ xonali (Katta villa)"]];
        }
        const selected = roomsFilter.value || "all";
        roomsFilter.innerHTML = options.map(([value, label]) => `<option value="${value}">${escapeHTML(t(label))}</option>`).join("");
        roomsFilter.value = options.some(item => item[0] === selected) ? selected : "all";
    }

    function setupSortOptions(path) {
        if (!sortSelect) return;
        const options = [["default", "Saralash: Standart"], ["price-asc", "Narx: Arzondan qimmatga"], ["price-desc", "Narx: Qimmatdan arzonga"], ["area-desc", "Maydon: Kattadan kichikka"]];
        if (path.includes("uchazka.html")) options.push(["rooms-desc", "Xonalar: Ko'pdan kamga"]);
        options.push(["discount-desc", "Chegirma: Eng katta aksiya"]);
        const selected = sortSelect.value || "default";
        sortSelect.innerHTML = options.map(([value, label]) => `<option value="${value}">${escapeHTML(t(label))}</option>`).join("");
        sortSelect.value = options.some(item => item[0] === selected) ? selected : "default";
    }

    function pageTitleKey(path) {
        if (path.includes("dom.html")) return "Ko'p Qavatli Uylar";
        if (path.includes("uchazka.html")) return "Hovlili Uylar";
        if (path.includes("aksiya.html")) return "Aksiyali Uylar";
        return "Barcha Uylar";
    }

    async function initUyTop() {
        if (!housesGrid) return;
        try {
            const response = await fetch("./json/uylar.json");
            if (!response.ok) throw new Error("uylar.json yuklanmadi");
            const allUylar = await response.json();
            if (!Array.isArray(allUylar)) throw new Error("JSON massivi noto'g'ri");
            const path = location.pathname.toLowerCase();
            const titleKey = isHomePage ? "Tavsiya etiladigan uylar" : pageTitleKey(path);
            if (path.includes("dom.html")) pageUylar = allUylar.filter(u => u.type === "kop-qavatli");
            else if (path.includes("uchazka.html")) pageUylar = allUylar.filter(u => u.type === "hovlili");
            else if (path.includes("aksiya.html")) pageUylar = allUylar.filter(u => u.isAksiya === true);
            else if (isHomePage) pageUylar = alternateHouseTypes(allUylar).slice(0, 12);
            else pageUylar = allUylar;
            if (isHomePage) setupHomeStats(allUylar);
            setupCurrency();
            setupCardInteractions();
            if (pageTitle) pageTitle.textContent = t(titleKey);
            setupRoomsOptions(path);
            setupSortOptions(path);
            applyFiltersAndSort();
        } catch (error) {
            console.error("UyTop xatoligi:", error);
            housesGrid.innerHTML = `<p class="load-error">${t("Uylar yuklanmadi! JSON faylini tekshiring.")}</p>`;
        }
    }

    function applyFiltersAndSort() {
        let result = [...pageUylar];
        const query = searchInput ? searchInput.value.trim().toLocaleLowerCase() : "";
        if (query) result = result.filter(u => `${u.title || ""} ${u.region || ""}`.toLocaleLowerCase().includes(query));
        const roomVal = roomsFilter ? roomsFilter.value : "all";
        if (roomVal !== "all") {
            if (roomVal === "1-2") result = result.filter(u => u.rooms >= 1 && u.rooms <= 2);
            else if (roomVal === "3-4") result = result.filter(u => u.rooms >= 3 && u.rooms <= 4);
            else if (roomVal === "5-7") result = result.filter(u => u.rooms >= 5 && u.rooms <= 7);
            else if (roomVal === "8+") result = result.filter(u => u.rooms >= 8);
            else if (roomVal === "9+") result = result.filter(u => u.rooms >= 9);
            else result = result.filter(u => Number(u.rooms) === Number(roomVal));
        }
        const sortVal = sortSelect ? sortSelect.value : "default";
        if (sortVal === "price-asc") result.sort((a, b) => getPrice(a.price) - getPrice(b.price));
        else if (sortVal === "price-desc") result.sort((a, b) => getPrice(b.price) - getPrice(a.price));
        else if (sortVal === "area-desc") result.sort((a, b) => Number(b.area) - Number(a.area));
        else if (sortVal === "rooms-desc") result.sort((a, b) => Number(b.rooms) - Number(a.rooms));
        else if (sortVal === "discount-desc") result.sort((a, b) => Number(b.discount) - Number(a.discount));
        if (pageCount) pageCount.textContent = isHomePage ? `${result.length} ${t("tavsiya etilgan uy")}` : `${result.length} ${t("ta taklif topildi")}`;
        renderCards(result);
    }

    function renderCards(list) {
        if (!housesGrid) return;
        if (!list.length) {
            housesGrid.innerHTML = `<p class="empty-result">${t("So'rovingiz bo'yicha uy topilmadi.")}</p>`;
            return;
        }
        housesGrid.innerHTML = list.map(uy => `
            <article class="house-card reveal-pending" tabindex="0" role="button" aria-label="${t("Uy tafsilotlarini ochish")}" data-house-id="${escapeHTML(uy.id)}" data-price="${escapeHTML(uy.price)}" data-old-price="${escapeHTML(uy.oldPrice || "")}">
                <div class="card-img">
                    ${uy.isAksiya ? `<span class="aksiya-badge">-${escapeHTML(uy.discount)}% ${t("Aksiya")}</span>` : ""}
                    <span class="type-badge">${t(uy.type === "kop-qavatli" ? "Ko'p qavatli" : "Hovli")}</span>
                    <img src="${escapeHTML(uy.image || "./img/key.png")}" alt="${escapeHTML(uy.title || "Uy")}" loading="lazy" onerror="this.onerror=null;this.src='./img/key.png';">
                </div>
                <div class="card-content">
                    <span class="card-region">📍 ${escapeHTML(localizeRegion(uy.region || ""))}</span>
                    <h3 class="card-title">${escapeHTML(localizeHouseTitle(uy.title || ""))}</h3>
                    <div class="card-specs">
                        <span><i class='bx bx-home'></i> ${escapeHTML(uy.rooms || 0)} ${t("xona")}</span>
                        <span><i class='bx bx-ruler'></i> ${escapeHTML(uy.area || 0)} m²</span>
                        <span><i class='bx bx-buildings'></i> ${escapeHTML(localizeFloor(uy.floor || ""))}</span>
                    </div>
                    <div class="card-footer">
                        <div class="card-price">
                            ${uy.oldPrice ? `<span class="old-price">${formatDisplayPrice(uy.oldPrice)}</span>` : ""}
                            <span class="new-price">${formatDisplayPrice(uy.price)}</span>
                        </div>
                        <a href="./kalit.html?uy=${encodeURIComponent(uy.id)}" class="card-btn">${t("Uyni sotib olish")} <i class='bx bx-right-arrow-alt'></i></a>
                    </div>
                </div>

            </article>
        `).join("");
        setupCardInteractions();
        observeHouseCards();
    }

    searchInput?.addEventListener("input", applyFiltersAndSort);
    roomsFilter?.addEventListener("change", applyFiltersAndSort);
    sortSelect?.addEventListener("change", applyFiltersAndSort);
    document.addEventListener("uytop:languagechange", () => {
        if (housesGrid) {
            const path = location.pathname.toLowerCase();
            if (pageTitle) pageTitle.textContent = isHomePage ? t("Tavsiya etiladigan uylar") : t(pageTitleKey(path));
            setupRoomsOptions(path);
            setupSortOptions(path);
            applyFiltersAndSort();
        }
    });
    initUyTop();
});
