document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#uytop-nav");
    if (!button || !nav) return;

    const icon = button.querySelector("i");
    const closeMenu = () => {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Menyuni ochish");
        if (icon) icon.className = "bx bx-menu";
    };

    button.addEventListener("click", () => {
        const opened = nav.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(opened));
        button.setAttribute("aria-label", opened ? "Menyuni yopish" : "Menyuni ochish");
        if (icon) icon.className = opened ? "bx bx-x" : "bx bx-menu";
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
        if (!nav.contains(event.target) && !button.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
    });
});
