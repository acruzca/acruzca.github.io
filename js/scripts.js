/*!
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/

const nav = document.getElementById("mainNav");
const menu = document.getElementById("navbarResponsive");
const toggle = nav.querySelector(".navbar-toggler");
const collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

new bootstrap.ScrollSpy(document.body, {
    target: "#mainNav",
    rootMargin: "0px 0px -40%",
});

function updateNavOffset() {
    const mobile = toggle.getClientRects().length > 0;
    const menuHeight = mobile ? menu.getBoundingClientRect().height : 0;
    const height = nav.getBoundingClientRect().height - menuHeight;
    document.documentElement.style.setProperty("--nav-offset", `${height}px`);
}

const observer = new ResizeObserver(updateNavOffset);
observer.observe(nav);
updateNavOffset();

nav.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("show")) {
        collapse.hide();
        toggle.focus();
    }
});

nav.addEventListener("click", event => {
    const link = event.target.closest(".nav-link, .navbar-brand");
    if (!link || !menu.classList.contains("show") || !toggle.getClientRects().length) return;

    const target = document.getElementById(link.hash.slice(1));
    if (target && target !== document.body) {
        target.focus({ preventScroll: true });
    } else {
        toggle.focus();
    }
    collapse.hide();
});
