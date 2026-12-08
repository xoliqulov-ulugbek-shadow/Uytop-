document.addEventListener("DOMContentLoaded", () => {
    const t = value => window.UyTopLang ? UyTopLang.t(value) : value;
    const phoneInput = document.querySelector("#contactPhone");
    phoneInput?.addEventListener("input", () => {
        let numbers = phoneInput.value.replace(/\D/g, "");
        if (numbers.startsWith("998")) numbers = numbers.slice(3);
        numbers = numbers.slice(0, 9);
        let result = "+998";
        if (numbers.length) result += " (" + numbers.slice(0, 2);
        if (numbers.length >= 2) result += ") " + numbers.slice(2, 5);
        if (numbers.length >= 6) result += " " + numbers.slice(5, 7);
        if (numbers.length >= 8) result += " " + numbers.slice(7, 9);
        phoneInput.value = result;
    });

    document.querySelectorAll(".option-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".option-card").forEach(el => el.classList.remove("active"));
            card.classList.add("active");
            const topic = document.querySelector("#contactTopic");
            if (topic) topic.value = card.dataset.topic || "";
            document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    const contactForm = document.querySelector("#contactForm");
    contactForm?.addEventListener("submit", event => {
        event.preventDefault();
        const name = document.querySelector("#contactName")?.value.trim() || "";
        const phone = phoneInput?.value.trim() || "";
        const topic = document.querySelector("#contactTopic")?.value || "";
        const message = document.querySelector("#contactMessage")?.value.trim() || "";
        const status = document.querySelector("#formStatus");
        if (!name) {
            if (status) status.textContent = t("Ismingizni kiriting");
            return;
        }
        if (phone.replace(/\D/g, "").length !== 12) {
            if (status) status.textContent = t("Telefon raqamini to'liq kiriting!");
            phoneInput?.focus();
            return;
        }
        const text = `UYTOP — YANGI MUROJAAT\nIsm: ${name}\nTelefon: ${phone}\nMurojaat: ${topic}\nXabar: ${message}`;
        const url = `https://t.me/xol1qulovu?text=${encodeURIComponent(text)}`;
        const telegramWindow = window.open(url, "_blank", "noopener,noreferrer");
        if (status) status.textContent = telegramWindow ? t("Telegramdagi @xol1qulovu chatiga tayyor xabar ochildi. Yuborish uchun Telegramda Send tugmasini bosing.") : t("Telegramni ochish bloklandi. Brauzerda yangi oynaga ruxsat bering.");
    });

    const detail = document.querySelector("#house-detail");
    if (detail) initKalitPage();
    document.addEventListener("uytop:languagechange", () => {
        if (detail) initKalitPage();
    });

    async function initKalitPage() {
        const params = new URLSearchParams(location.search);
        const id = params.get("uy");
        if (!id) {
            detail.innerHTML = `<div class="kalit-message">${t("Uy tanlanmagan. Iltimos, uylar sahifasidan uy tanlang.")}</div><a class="kalit-back-link" href="./index.html">${t("Bosh sahifaga qaytish")}</a>`;
            return;
        }
        try {
            const response = await fetch("./json/uylar.json");
            if (!response.ok) throw new Error("uylar.json yuklanmadi");
            const houses = await response.json();
            const house = houses.find(item => String(item.id) === String(id));
            if (!house) {
                detail.innerHTML = `<div class="kalit-message">${t("Bu ID bo'yicha uy topilmadi!")}</div><a class="kalit-back-link" href="./index.html">${t("Bosh sahifaga qaytish")}</a>`;
                return;
            }
            const lang = window.UyTopLang ? UyTopLang.getLanguage() : "uz";
            const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
            })[c]);
            const price = value => {
                const amount = Number(String(value ?? "").replace(/[^\d]/g, ""));
                return Number.isFinite(amount) ? amount.toLocaleString("en-US") : "—";
            };
            let localizedTitle = String(house.title || "");
            if (lang === "ru") {
                localizedTitle = localizedTitle
                    .replace(/(\d+)\s*xonali\s*xonadon/gi, "$1-комнатная квартира")
            .replace(/(\d+)\s*xonali/gi, "$1-комнатный")
                    .replace(/xonadon/gi, "квартира")
                    .replace(/hovli uy/gi, "частный дом")
                    .replace(/hovli/gi, "дом");
            } else if (lang === "oz") {
                localizedTitle = t(localizedTitle);
            }
            let localizedRegion = String(house.region || "");
            if (lang === "ru") {
                localizedRegion = localizedRegion
                    .replace(/Toshkent sh\./g, "г. Ташкент")
                    .replace(/Toshkent vil\./g, "Ташкентская обл.")
                    .replace(/Qashqadaryo sh\./g, "г. Кашкадарья")
                    .replace(/Samarqand sh\./g, "г. Самарканд")
                    .replace(/Farg'ona sh\./g, "г. Фергана")
                    .replace(/Qarshi sh\./g, "г. Карши")
                    .replace(/Urganch sh\./g, "г. Ургенч")
                    .replace(/Jizzax sh\./g, "г. Джизак")
                    .replace(/ t\./g, " р-н");
            } else if (lang === "oz") {
                localizedRegion = t(localizedRegion);
            }
            const roomLabel = lang === "ru" ? "комн." : t("xona");
            const localizedFloor = lang === "ru"
                ? String(house.floor || "").replace(/qavatli/gi, "этажный").replace(/qavat/gi, "этаж")
                : lang === "oz" ? t(String(house.floor || "")) : String(house.floor || "");
            detail.innerHTML = `
                <section class="kalit-detail">
                    <div class="kalit-image-wrap">
                        ${house.isAksiya ? `<span class="aksiya-badge">-${safe(house.discount)}% ${t("Aksiya")}</span>` : ""}
                        <img src="${safe(house.image || "./img/key.png")}" alt="${safe(localizedTitle)}" loading="lazy" onerror="this.onerror=null;this.src='./img/key.png'">
                    </div>
                    <div class="kalit-info">
                        <div class="kalit-title-row">
                            <span class="kalit-eyebrow">${t("Xonadon haqida")}</span>
                            <button class="unavailable-button" id="unavailableButton" type="button" aria-label="X">
                                <i class="bx bx-x" aria-hidden="true"></i>
                            </button>
                        </div>
                        <h1>${safe(localizedTitle)}</h1>
                        <p class="kalit-region">📍 ${safe(localizedRegion)}</p>
                        <div class="kalit-specs">
                            <span><i class="bx bx-home" aria-hidden="true"></i>${safe(house.rooms)} ${safe(roomLabel)}</span>
                            <span><i class="bx bx-ruler" aria-hidden="true"></i>${safe(house.area)} m²</span>
                            <span><i class="bx bx-buildings" aria-hidden="true"></i>${safe(localizedFloor)}</span>
                        </div>
                        ${house.oldPrice ? `<p class="kalit-old-price">${price(house.oldPrice)} ${t("mln so'm")}</p>` : ""}
                        <p class="kalit-price">${price(house.price)} ${t("mln so'm")}</p>
                        <button id="openPurchase" class="kalit-buy-button" type="button">${t("Sotib olish")}</button>
                    </div>
                </section>
                <div class="uytop-notification" id="uytopNotification" role="status" aria-live="polite" hidden></div>
                <div class="purchase-overlay" id="purchaseOverlay" hidden>
                    <section class="purchase-modal" role="dialog" aria-modal="true" aria-labelledby="purchaseTitle">
                        <button class="purchase-close" id="purchaseClose" type="button" aria-label="${t("Yopish")}">&times;</button>
                        <h2 id="purchaseTitle">${t("Sotib olish")}</h2>
                        <div class="purchase-columns">
                            <div class="purchase-column payment-column">
                                <span class="purchase-icon"><i class="bx bx-credit-card"></i></span>
                                <h3>${t("Karta orqali to'lov")}</h3>
                                <p class="demo-payment-note">${t("Bu demo shakl. Karta ma'lumotlari saqlanmaydi va haqiqiy to'lov amalga oshirilmaydi.")}</p>
                                <form id="demoPaymentForm" class="demo-payment-form" autocomplete="off">
                                    <label>${t("Karta raqami")}<input type="text" name="cardNumber" inputmode="numeric" maxlength="19" placeholder="XXXX XXXX XXXX XXXX" autocomplete="new-password" aria-label="XXXX XXXX XXXX XXXX" pattern="[0-9]{4} [0-9]{4} [0-9]{4} [0-9]{4}" required></label>
                                    <label>${t("Karta egasining ismi")}<input type="text" name="cardName" placeholder="${t("Ism Familiya")}" autocomplete="off" required></label>
                                    <div class="card-form-row">
                                        <label>${t("Amal qilish muddati")}<input type="text" name="expiry" inputmode="numeric" maxlength="5" placeholder="XX/XX" autocomplete="new-password" pattern="[0-9]{2}/[0-9]{2}" required></label>
                                        <label>CVV<input type="password" name="cvv" inputmode="numeric" maxlength="3" placeholder="XXX" autocomplete="new-password" pattern="[0-9]{3}" required></label>
                                    </div>
                                    <button class="demo-pay-button" type="submit">${t("Sotib olish")}</button>
                                </form>
                            </div>
                            <a class="purchase-column contact-column" href="./aloqa.html">
                                <span class="purchase-icon"><i class="bx bx-phone"></i></span>
                                <h3>${t("Aloqa bo'limi")}</h3>
                                <p>${t("Savollaringiz bo'lsa, biz bilan bog'laning.")}</p>
                                <span class="contact-link">${t("Aloqa sahifasiga o'tish")} <i class="bx bx-right-arrow-alt"></i></span>
                            </a>
                        </div>
                    </section>
                </div>`;
            const notification = document.querySelector("#uytopNotification");
            let notificationTimer;
            const showNotification = message => {
                notification.textContent = message;
                notification.hidden = false;
                notification.classList.remove("show");
                requestAnimationFrame(() => notification.classList.add("show"));
                clearTimeout(notificationTimer);
                notificationTimer = setTimeout(() => {
                    notification.classList.remove("show");
                    setTimeout(() => { notification.hidden = true; }, 220);
                }, 2600);
            };
            document.querySelector("#unavailableButton")?.addEventListener("click", () => {
                const purchaseOverlay = document.querySelector("#purchaseOverlay");
                if (purchaseOverlay) purchaseOverlay.hidden = true;
                document.body.classList.remove("modal-open");
                detail.querySelector(".kalit-detail")?.remove();
                showNotification(t("Bu uy mavjud emas yoki sotuvda emas"));
            });
            const overlay = document.querySelector("#purchaseOverlay");
            const paymentForm = document.querySelector("#demoPaymentForm");
            const cardNumberInput = paymentForm?.elements.namedItem("cardNumber");
            const expiryInput = paymentForm?.elements.namedItem("expiry");
            const cvvInput = paymentForm?.elements.namedItem("cvv");
            cardNumberInput?.addEventListener("input", () => {
                const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
                cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
            });
            expiryInput?.addEventListener("input", () => {
                const digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
                expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
            });
            cvvInput?.addEventListener("input", () => {
                cvvInput.value = cvvInput.value.replace(/\D/g, "").slice(0, 3);
            });
            document.querySelector("#openPurchase")?.addEventListener("click", () => {
                overlay.hidden = false;
                document.body.classList.add("modal-open");
            });
            const closePurchase = () => {
                overlay.hidden = true;
                document.body.classList.remove("modal-open");
            };
            document.querySelector("#purchaseClose")?.addEventListener("click", closePurchase);
            document.querySelector("#demoPaymentForm")?.addEventListener("submit", event => {
                event.preventDefault();
                const form = event.currentTarget;
                if (!form.reportValidity()) return;
                form.reset();
                showNotification(t("Bu demo. Haqiqiy to'lov amalga oshirilmadi."));
            });
            overlay?.addEventListener("click", event => {
                if (event.target === overlay) closePurchase();
            });
            document.addEventListener("keydown", event => {
                if (event.key === "Escape" && overlay && !overlay.hidden) closePurchase();
            });
        } catch (error) {
            console.error("Kalit sahifasi xatoligi:", error);
            detail.innerHTML = `<p class="kalit-message">${t("Uylar yuklanmadi! JSON faylini tekshiring.")}</p>`;
        }
    }
});
