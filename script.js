
/* ========================================
   GAGANA — PORTFOLIO JAVASCRIPT
======================================== */


/* ELEMENTS */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);


/* ========================================
   DARK / LIGHT THEME
======================================== */

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    if (theme === "dark") {

        themeIcon.textContent = "☼";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "◐";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


/* LOAD SAVED THEME */

const savedTheme = localStorage.getItem("gagana-theme");

const preferredTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches ? "dark" : "light";

applyTheme(savedTheme || preferredTheme);


/* THEME BUTTON */

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem(
        "gagana-theme",
        newTheme
    );

});


/* ========================================
   MOBILE NAVIGATION
======================================== */

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


/* CLOSE MENU AFTER CLICKING A LINK */

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* CLOSE MENU WITH ESCAPE */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.focus();

    }

});


/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion) {

    /* SHOW EVERYTHING WITHOUT ANIMATION */

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    /* OBSERVE ELEMENTS WHILE SCROLLING */

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* ========================================
   CLOSE MOBILE MENU ON RESIZE
======================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 600) {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

});


/* ========================================
   UPDATE THEME COLOR META TAG
======================================== */

const themeColorMeta = document.querySelector(
    'meta[name="theme-color"]'
);

const themeObserver = new MutationObserver(() => {

    const theme = document.documentElement.getAttribute(
        "data-theme"
    );

    if (themeColorMeta) {

        themeColorMeta.setAttribute(
            "content",
            theme === "dark" ? "#121815" : "#F6F1E7"
        );

    }

});


themeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);
