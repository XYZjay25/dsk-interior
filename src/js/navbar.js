export default function navbar() {

    const navbar = document.querySelector("#navbar");

    if (!navbar) return;

    const toggle = navbar.querySelector(".navbar__toggle");
    const mobile = navbar.querySelector(".navbar__mobile");
    const overlay = navbar.querySelector(".navbar__overlay");
    const close = navbar.querySelector(".navbar__close");

    const desktopLinks = navbar.querySelectorAll(".navbar__link");
    const mobileLinks = navbar.querySelectorAll(".navbar__mobile-link");

    const sections = document.querySelectorAll("section[id]");

    /* ==========================================
       SCROLL NAVBAR
    ========================================== */

    function navbarScroll() {

        navbar.classList.toggle(

            "navbar--scrolled",

            window.scrollY > 40

        );

    }

    window.addEventListener("scroll", navbarScroll);

    navbarScroll();

    /* ==========================================
       OPEN
    ========================================== */

    function openMenu() {

        navbar.classList.add("navbar--open");

        document.body.classList.add("nav-open");

    }

    /* ==========================================
       CLOSE
    ========================================== */

    function closeMenu() {

        navbar.classList.remove("navbar--open");

        document.body.classList.remove("nav-open");

    }

    /* ==========================================
       TOGGLE
    ========================================== */

    toggle?.addEventListener("click", () => {

        navbar.classList.contains("navbar--open")

            ? closeMenu()

            : openMenu();

    });

    close?.addEventListener("click", closeMenu);

    overlay?.addEventListener("click", closeMenu);

    /* ==========================================
       CLOSE WHEN LINK CLICKED
    ========================================== */

    mobileLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    /* ==========================================
       ESC KEY
    ========================================== */

    document.addEventListener("keydown", (event) => {

        if (

            event.key === "Escape" &&

            navbar.classList.contains("navbar--open")

        ) {

            closeMenu();

        }

    });

    /* ==========================================
       ACTIVE LINK
    ========================================== */

    function updateActiveLink() {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            const bottom = top + section.offsetHeight;

            if (

                window.scrollY >= top &&

                window.scrollY < bottom

            ) {

                current = section.id;

            }

        });

        desktopLinks.forEach(link => {

            link.classList.toggle(

                "navbar__link--active",

                link.getAttribute("href") === `#${current}`

            );

        });

        mobileLinks.forEach(link => {

            link.classList.toggle(

                "navbar__mobile-link--active",

                link.getAttribute("href") === `#${current}`

            );

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();

}