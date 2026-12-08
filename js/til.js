
(() => {
    const translations = {
        "Bosh Sahifa": ["Bosh Sahifa", "Главная"],
        "Ko'p Qavatli Uylar": ["Ko'p Qavatli Uylar", "Многоэтажные дома"],
        "Hovlili Uylar": ["Hovlili Uylar", "Частные дома"],
        "Aksiyali Uylar": ["Aksiyali Uylar", "Дома со скидкой"],
        "Aloqa": ["Aloqa", "Контакты"],
        "Barcha Uylar": ["Barcha Uylar", "Все дома"],
        "Yuklanmoqda...": ["Yuklanmoqda...", "Загрузка..."],
        "Hudud yoki nom bo'yicha qidirish...": ["Hudud yoki nom bo'yicha qidirish...", "Поиск по району или названию..."],
        "Barcha xonalar": ["Barcha xonalar", "Все комнаты"],
        "Barcha xonalar (1–4)": ["Barcha xonalar (1–4)", "Все варианты (1–4)"],
        "Barcha xonalar (5–10)": ["Barcha xonalar (5–10)", "Все варианты (5–10)"],
        "1 xonali": ["1 xonali", "1-комнатная"],
        "2 xonali": ["2 xonali", "2-комнатная"],
        "3 xonali": ["3 xonali", "3-комнатная"],
        "4 xonali": ["4 xonali", "4-комнатная"],
        "5 xonali": ["5 xonali", "5-комнатная"],
        "6 xonali": ["6 xonali", "6-комнатная"],
        "7 xonali": ["7 xonali", "7-комнатная"],
        "8 xonali": ["8 xonali", "8-комнатная"],
        "9+ xonali": ["9+ xonali", "9+ комнат"],
        "5+ xonali": ["5+ xonali", "5+ комнат"],
        "1–2 xonali": ["1–2 xonali", "1–2 комнаты"],
        "3–4 xonali": ["3–4 xonali", "3–4 комнаты"],
        "5–7 xonali (Hovli)": ["5–7 xonali (Hovli)", "5–7 комнат (частный дом)"],
        "8+ xonali (Katta villa)": ["8+ xonali (Katta villa)", "8+ комнат (большая вилла)"],
        "Saralash: Standart": ["Saralash: Standart", "Сортировка: стандартная"],
        "Narx: Arzondan qimmatga": ["Narx: Arzondan qimmatga", "Цена: сначала дешевле"],
        "Narx: Qimmatdan arzonga": ["Narx: Qimmatdan arzonga", "Цена: сначала дороже"],
        "Maydon: Kattadan kichikka": ["Maydon: Kattadan kichikka", "Площадь: по убыванию"],
        "Xonalar: Ko'pdan kamga": ["Xonalar: Ko'pdan kamga", "Комнаты: по убыванию"],
        "Chegirma: Eng katta aksiya": ["Chegirma: Eng katta aksiya", "Скидка: сначала больше"],
        "UYTOP YORDAM MARKAZI": ["UYTOP YORDAM MARKAZI", "ЦЕНТР ПОДДЕРЖКИ UYTOP"],
        "Savollaringiz bormi? Yoki yangi uy izlayapsizmi? Biz bilan bog'laning. Sizga yordam berishdan mamnunmiz.": ["Savollaringiz bormi? Yoki yangi uy izlayapsizmi? Biz bilan bog'laning. Sizga yordam berishdan mamnunmiz.", "Есть вопросы или ищете новый дом? Свяжитесь с нами. Мы будем рады помочь."],
        "Taklif va savollaringizni yuboring. Sizga imkon qadar tezroq javob beramiz.": ["Taklif va savollaringizni yuboring. Sizga imkon qadar tezroq javob beramiz.", "Отправьте предложения и вопросы. Мы ответим вам как можно скорее."],
        "Sizga kerakli uyni topishda": ["Sizga kerakli uyni topishda", "Поможем найти"],
        "yordam beramiz.": ["yordam beramiz.", "подходящий вам дом."],
        "Savollaringiz bormi? Yoki yangi uy izlayapsizmi?": ["Savollaringiz bormi? Yoki yangi uy izlayapsizmi?", "Есть вопросы или ищете новый дом?"],
        "Biz bilan bog'laning. Sizga yordam berishdan mamnunmiz.": ["Biz bilan bog'laning. Sizga yordam berishdan mamnunmiz.", "Свяжитесь с нами. Мы будем рады помочь."],
        "Murojaat qilish": ["Murojaat qilish", "Связаться"],
        "Orzuyingizdagi uy": ["Orzuyingizdagi uy", "Дом вашей мечты"],
        "UyTop bilan osonroq!": ["UyTop bilan osonroq!", "С UyTop проще!"],
        "Sizga mos takliflar": ["Sizga mos takliflar", "Подходящие предложения"],
        "UYTOP XIZMATLARI": ["UYTOP XIZMATLARI", "УСЛУГИ UYTOP"],
        "Uyni qanday sotib olmoqchisiz?": ["Uyni qanday sotib olmoqchisiz?", "Как вы хотите купить дом?"],
        "O'zingizga qulay xarid usulini tanlang.": ["O'zingizga qulay xarid usulini tanlang.", "Выберите удобный способ покупки."],
        "Online uy sotib olish": ["Online uy sotib olish", "Покупка дома онлайн"],
        "Uyni internet orqali tanlang va xarid jarayonini boshlang.": ["Uyni internet orqali tanlang va xarid jarayonini boshlang.", "Выберите дом в интернете и начните процесс покупки."],
        "Uyni borib ko'rib sotib olish": ["Uyni borib ko'rib sotib olish", "Осмотр дома перед покупкой"],
        "Uyni manziliga borib ko'ring, ma'qul kelsa xarid qiling.": ["Uyni manziliga borib ko'ring, ma'qul kelsa xarid qiling.", "Посетите дом и купите его, если он вам подойдёт."],
        "BOG'LANISH": ["BOG'LANISH", "СВЯЗЬ"],
        "Biz bilan aloqada bo'ling": ["Biz bilan aloqada bo'ling", "Оставайтесь на связи"],
        "Taklif va savollaringizni yuboring.": ["Taklif va savollaringizni yuboring.", "Отправьте свои предложения и вопросы."],
        "Sizga imkon qadar tezroq javob beramiz.": ["Sizga imkon qadar tezroq javob beramiz.", "Мы ответим вам как можно скорее."],
        "Telefon raqam": ["Telefon raqam", "Номер телефона"],
        "Telefon raqamingizni kiriting": ["Telefon raqamingizni kiriting", "Введите номер телефона"],
        "Telegram manzilingizni kiriting": ["Telegram manzilingizni kiriting", "Укажите Telegram"],
        "Elektron pochta": ["Elektron pochta", "Электронная почта"],
        "Email manzilingizni kiriting": ["Email manzilingizni kiriting", "Укажите адрес электронной почты"],
        "Manzil": ["Manzil", "Адрес"],
        "Manzilingizni kiriting": ["Manzilingizni kiriting", "Укажите адрес"],
        "Aloqa ma'lumotlarini o'zingizning haqiqiy ma'lumotlaringiz bilan almashtiring.": ["Aloqa ma'lumotlarini o'zingizning haqiqiy ma'lumotlaringiz bilan almashtiring.", "Замените контактные данные на свои реальные данные."],
        "ONLAYN MUROJAAT": ["ONLAYN MUROJAAT", "ОНЛАЙН-ОБРАЩЕНИЕ"],
        "Xabar qoldiring": ["Xabar qoldiring", "Оставьте сообщение"],
        "Quyidagi formani to'ldiring.": ["Quyidagi formani to'ldiring.", "Заполните форму ниже."],
        "Ismingiz": ["Ismingiz", "Ваше имя"],
        "Ismingizni kiriting": ["Ismingizni kiriting", "Введите ваше имя"],
        "Murojaat mavzusi": ["Murojaat mavzusi", "Тема обращения"],
        "Xarid usulini tanlang": ["Xarid usulini tanlang", "Выберите способ покупки"],
        "Xabaringiz": ["Xabaringiz", "Ваше сообщение"],
        "Xabaringizni yozing...": ["Xabaringizni yozing...", "Напишите сообщение..."],
        "Xabarni yuborish": ["Xabarni yuborish", "Отправить сообщение"],
        "Xarid qilish usulini tanlang": ["Xarid qilish usulini tanlang", "Выберите способ покупки"],
        "Uy tanlanmagan. Iltimos, uylar sahifasidan uy tanlang.": ["Uy tanlanmagan. Iltimos, uylar sahifasidan uy tanlang.", "Дом не выбран. Выберите дом на странице каталога."],
        "Bu ID bo'yicha uy topilmadi!": ["Bu ID bo'yicha uy topilmadi!", "Дом с таким ID не найден!"],
        "Bosh sahifaga qaytish": ["Bosh sahifaga qaytish", "Вернуться на главную"],
        "Uylar yuklanmadi! JSON faylini tekshiring.": ["Uylar yuklanmadi! JSON faylini tekshiring.", "Не удалось загрузить дома. Проверьте JSON-файл."],
        "So'rovingiz bo'yicha uy topilmadi.": ["So'rovingiz bo'yicha uy topilmadi.", "По вашему запросу дома не найдены."],
        "Uyni sotib olish": ["Uyni sotib olish", "Купить дом"],
        "Ko'p qavatli": ["Ko'p qavatli", "Многоэтажный дом"],
        "Hovli": ["Hovli", "Частный дом"],
        "xona": ["xona", "комн."],
        "mln so'm": ["mln so'm", "млн сум"],


        "Yopish": ["Yopish", "Закрыть"],
        "Sotib olish": ["Sotib olish", "Купить"],
        "Xavfsiz to'lov": ["Xavfsiz to'lov", "Безопасная оплата"],
        "To'lov provayderi ulanmagan": ["To'lov provayderi ulanmagan", "Платёжный провайдер не подключён"],
        "Hozircha onlayn to'lov mavjud emas. Karta ma'lumotlarini bu saytda kiritmang.": ["Hozircha onlayn to'lov mavjud emas. Karta ma'lumotlarini bu saytda kiritmang.", "Онлайн-оплата пока недоступна. Не вводите данные карты на этом сайте."],
        "Aloqa bo'limi": ["Aloqa bo'limi", "Связаться с нами"],
        "Savollaringiz bo'lsa, biz bilan bog'laning.": ["Savollaringiz bo'lsa, biz bilan bog'laning.", "Если у вас есть вопросы, свяжитесь с нами."],
        "Aloqa sahifasiga o'tish": ["Aloqa sahifasiga o'tish", "Перейти на страницу контактов"],
        "Xonadon haqida": ["Xonadon haqida", "Информация о доме"],
        "Aksiya": ["Aksiya", "Скидка"],
        "ta taklif topildi": ["ta taklif topildi", "предложений найдено"],
        "xona": ["xona", "комн."],
        "Nega karta kiritib bo'lmaydi?": ["Nega karta kiritib bo'lmaydi?", "Почему нельзя ввести карту?"],
        "Haqiqiy karta to'lovi uchun Click yoki Payme kabi provayderning rasmiy ulanishi va server tomoni kerak. Hozircha karta raqami va CVV kiritish xavfsiz emas.": ["Haqiqiy karta to'lovi uchun Click yoki Payme kabi provayderning rasmiy ulanishi va server tomoni kerak. Hozircha karta raqami va CVV kiritish xavfsiz emas.", "Для настоящей оплаты картой требуется официальное подключение провайдера, например Click или Payme, и серверная часть. Пока вводить номер карты и CVV небезопасно."],
        "Karta orqali to'lov": ["Karta orqali to'lov", "Оплата картой"],
        "Bu demo shakl. Karta ma'lumotlari saqlanmaydi va haqiqiy to'lov amalga oshirilmaydi.": ["Bu demo shakl. Karta ma'lumotlari saqlanmaydi va haqiqiy to'lov amalga oshirilmaydi.", "Это демонстрационная форма. Данные карты не сохраняются, реальная оплата не выполняется."],
        "Karta egasining ismi": ["Karta egasining ismi", "Имя владельца карты"],
        "Karta raqami": ["Karta raqami", "Номер карты"],
        "Amal qilish muddati": ["Amal qilish muddati", "Срок действия"],
        "Ism Familiya": ["Ism Familiya", "Имя Фамилия"],

        "Bu demo. Haqiqiy to'lov amalga oshirilmadi.": ["Bu demo. Haqiqiy to'lov amalga oshirilmadi.", "Это демо. Реальная оплата не выполнена."],
        "Bosh sahifa": ["Bosh sahifa", "Главная страница"],
        "Aksiyalar": ["Aksiyalar", "Акции"],
        "Barcha huquqlar himoyalangan.": ["Barcha huquqlar himoyalangan.", "Все права защищены."],
        "Bu uy mavjud emas yoki sotuvda emas": ["Bu uy mavjud emas yoki sotuvda emas", "Этот дом недоступен или не продаётся"],
        "Xonalar": ["Xonalar", "Комнаты"],
        "Maydon": ["Maydon", "Площадь"],
        "Qavat": ["Qavat", "Этаж"],
        "Narx": ["Narx", "Цена"],
        "Telefon raqamini to'liq kiriting!": ["Telefon raqamini to'liq kiriting!", "Введите номер телефона полностью!"],
        "Telegram ochildi. Xabarni yuborishni tasdiqlang.": ["Telegram ochildi. Xabarni yuborishni tasdiqlang.", "Telegram открыт. Подтвердите отправку сообщения."],
        "UyTop | Barcha uylar": ["UyTop | Barcha uylar", "UyTop | Все дома"],
        "UyTop | Ko'p qavatli uylar": ["UyTop | Ko'p qavatli uylar", "UyTop | Многоэтажные дома"],
        "UyTop | Hovlili uylar": ["UyTop | Hovlili uylar", "UyTop | Частные дома"],
        "UyTop | Aksiyali uylar": ["UyTop | Aksiyali uylar", "UyTop | Дома со скидкой"],
        "UyTop | Xarid": ["UyTop | Xarid", "UyTop | Покупка"],
        "Aloqa | UyTop": ["Aloqa | UyTop", "Контакты | UyTop"],
        "Tavsiya etiladigan uylar": ["Tavsiya etiladigan uylar", "Рекомендуемые дома"],
        "UYTOP RAQAMLARDA": ["UYTOP RAQAMLARDA", "UYTOP В ЦИФРАХ"],
        "Uy tanlashda ishonchli ko‘rsatkichlar": ["Uy tanlashda ishonchli ko‘rsatkichlar", "Надёжные показатели для выбора дома"],
        "Uylar katalogidagi haqiqiy takliflar va ushbu qurilmadagi tashriflar.": ["Uylar katalogidagi haqiqiy takliflar va ushbu qurilmadagi tashriflar.", "Реальные предложения каталога и посещения на этом устройстве."],
        "Ko‘p qavatli uylar": ["Ko‘p qavatli uylar", "Многоэтажные дома"],
        "Hovlili uylar": ["Hovlili uylar", "Частные дома"],
        "Tashriflar · ushbu qurilmada": ["Tashriflar · ushbu qurilmada", "Посещения · на этом устройстве"],
        "Sotilgan uylar": ["Sotilgan uylar", "Проданные дома"],
        "Global sotuv hisobi serverga ulanmagan": ["Global sotuv hisobi serverga ulanmagan", "Глобальный учёт продаж не подключён к серверу"],
        "SIZ UCHUN TANLADIK": ["SIZ UCHUN TANLADIK", "МЫ ВЫБРАЛИ ДЛЯ ВАС"],
        "Valyuta kursi yuklanmoqda...": ["Valyuta kursi yuklanmoqda...", "Загрузка курса валют..."],
        "Valyuta kursi hozircha mavjud emas": ["Valyuta kursi hozircha mavjud emas", "Курс валют пока недоступен"],
        "Jonli kurs": ["Jonli kurs", "Текущий курс"],
        "Valyuta kursini yuklab bo‘lmadi": ["Valyuta kursini yuklab bo‘lmadi", "Не удалось загрузить курс валют"],
        "Xona": ["Xona", "Комната"],
        "Uy chizmasi": ["Uy chizmasi", "План дома"],
        "ta yashash xonasi": ["ta yashash xonasi", "жилых комнат"],
        "Oshxona": ["Oshxona", "Кухня"],
        "Hammom": ["Hammom", "Ванная"],
        "Tualet": ["Tualet", "Туалет"],
        "Chizma xonalar soniga mos namunaviy reja. Oshxona, hammom va tualet yashash xonalariga kiritilmagan.": ["Chizma xonalar soniga mos namunaviy reja. Oshxona, hammom va tualet yashash xonalariga kiritilmagan.", "Схематичный план с указанным числом жилых комнат. Кухня, ванная и туалет не входят в число жилых комнат."],
        "Batafsil ma'lumot": ["Batafsil ma'lumot", "Подробная информация"],
        "Ushbu uy": ["Ushbu uy", "Этот дом"],
        "xonadan iborat, umumiy maydoni": ["xonadan iborat, umumiy maydoni", "комнат, общая площадь"],
        "Qulay reja va kundalik yashash uchun zarur xonalar bilan.": ["Qulay reja va kundalik yashash uchun zarur xonalar bilan.", "Удобная планировка и необходимые помещения для повседневной жизни."],
        "Uy haqida to‘liq": ["Uy haqida to‘liq", "Подробнее о доме"],
        "ARXITEKTURA REJASI": ["ARXITEKTURA REJASI", "АРХИТЕКТУРНЫЙ ПЛАН"],
        "ta xona": ["ta xona", "комнат"],
        "Chizma manbasi": ["Chizma manbasi", "Источник чертежа"],
        "Bu internetdagi namunaviy arxitektura chizmasi. E'londagi uyning tasdiqlangan loyiha chizmasi emas; xona soni e'lon ma'lumotida alohida ko'rsatilgan.": ["Bu internetdagi namunaviy arxitektura chizmasi. E'londagi uyning tasdiqlangan loyiha chizmasi emas; xona soni e'lon ma'lumotida alohida ko'rsatilgan.", "Это пример архитектурного плана из интернета, а не утверждённый проект дома из объявления; число комнат отдельно указано в данных объявления."],
        "UYTOP • BATAFSIL MA'LUMOT": ["UYTOP • BATAFSIL MA'LUMOT", "UYTOP • ПОДРОБНАЯ ИНФОРМАЦИЯ"],
        "Uy tafsilotlarini ochish": ["Uy tafsilotlarini ochish", "Открыть сведения о доме"],
        "Uy haqida": ["Uy haqida", "О доме"],
        "xonadan iborat": ["xonadan iborat", "комнат"],
        "umumiy maydoni": ["umumiy maydoni", "общая площадь"],
        "Manzil va boshqa ko‘rsatkichlar e'lon ma'lumotlari asosida berilgan.": ["Manzil va boshqa ko‘rsatkichlar e'lon ma'lumotlari asosida berilgan.", "Адрес и остальные характеристики указаны по данным объявления."],
        "Oddiy narx": ["Oddiy narx", "Обычная цена"],
        "Taklif": ["Taklif", "Предложение"],
        "tavsiya etilgan uy": ["tavsiya etilgan uy", "рекомендуемых домов"]
    };
    const keys = Object.keys(translations);
    const convert = value => value.replace(/O‘|Oʻ|O'/g, "Ö").replace(/o‘|oʻ|o'/g, "ö").replace(/G‘|Gʻ|G'/g, "Ğ").replace(/g‘|gʻ|g'/g, "ğ").replace(/SH/g, "Ş").replace(/Sh/g, "Ş").replace(/sh/g, "ş").replace(/CH/g, "Ç").replace(/Ch/g, "Ç").replace(/ch/g, "ç");
    const languageNames = { uz: "UZ — O'zbekcha", oz: "ÖZ — Özbekça", ru: "RU — Русский" };
    const getLanguage = () => {
        const saved = localStorage.getItem("uytop-language");
        return ["uz", "oz", "ru"].includes(saved) ? saved : "uz";
    };
    const t = value => {
        const lang = getLanguage();
        const key = String(value ?? "");
        const normalized = key.replace(/\s+/g, " ").trim();
        const item = translations[key] || translations[normalized];
        if (lang === "ru" && item) return item[1];
        if (lang === "oz") return convert(item ? item[0] : key);
        return item ? item[0] : key;
    };
    const originalText = new WeakMap();
    const originalAttributes = new WeakMap();
    const originalTitle = document.title;
    function applyTranslations() {
        const lang = getLanguage();
        document.documentElement.lang = lang === "ru" ? "ru" : lang === "oz" ? "uz-Latn" : "uz";
        document.title = t(originalTitle);
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
            if (!originalText.has(node)) originalText.set(node, node.nodeValue);
            const original = originalText.get(node);
            const trimmed = original.trim();
            if (!trimmed) return;
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            node.nodeValue = leading + t(trimmed.replace(/\s+/g, " ")) + trailing;
        });
        document.querySelectorAll("[placeholder]").forEach(el => {
            if (!originalAttributes.has(el)) originalAttributes.set(el, el.getAttribute("placeholder"));
            const value = originalAttributes.get(el);
            if (translations[value]) el.setAttribute("placeholder", t(value));
        });
        document.querySelectorAll("option").forEach(el => {
            if (!originalText.has(el)) originalText.set(el, el.textContent);
            const value = originalText.get(el).trim();
            if (translations[value]) el.textContent = t(value);
        });
        document.querySelectorAll("#uytop-language .language-option").forEach(button => {
            const active = button.dataset.language === lang;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }
    function addLanguageControl() {
        const header = document.querySelector("header");
        if (!header || document.querySelector("#uytop-language")) return;
        const control = document.createElement("div");
        control.id = "uytop-language";
        control.className = "uytop-language";
        control.setAttribute("role", "group");
        control.setAttribute("aria-label", "Tilni tanlash");
        [["uz", "UZ"], ["oz", "ÖZ"], ["ru", "RU"]].forEach(([value, label]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "language-option";
            button.dataset.language = value;
            button.textContent = label;
            button.setAttribute("aria-pressed", String(getLanguage() === value));
            button.addEventListener("click", () => {
                localStorage.setItem("uytop-language", value);
                control.querySelectorAll(".language-option").forEach(item => {
                    const active = item.dataset.language === value;
                    item.classList.toggle("active", active);
                    item.setAttribute("aria-pressed", String(active));
                });
                applyTranslations();
                document.dispatchEvent(new CustomEvent("uytop:languagechange"));
            });
            if (getLanguage() === value) button.classList.add("active");
            control.appendChild(button);
        });
        header.appendChild(control);
    }
    window.UyTopLang = { t, getLanguage, applyTranslations };
    document.addEventListener("DOMContentLoaded", () => {
        addLanguageControl();
        applyTranslations();
    });
})();