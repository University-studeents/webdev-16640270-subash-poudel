
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    
        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

    });

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && navLinks && navLinks.classList.contains("active")) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.focus();
    }

});



const yearElement = document.querySelector(".year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}



const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", function () {
        header.classList.toggle("scrolled", window.scrollY > 20);
    });

}


const revealItems = document.querySelectorAll(
    ".section-heading, .service-card, .event-card, .join-section"
);

revealItems.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, { threshold: 0.15 });

revealItems.forEach(function (element) {
    observer.observe(element);
});
// ---------- Pre-select the event when a Register link is clicked ----------

document.querySelectorAll("[data-event]").forEach(function (link) {

    link.addEventListener("click", function () {

        const eventSelect = document.getElementById("event");

        if (eventSelect) {
            eventSelect.value = link.dataset.event;
        }

    });

});


// ---------- Form checking (booking and contact forms) ----------

document.querySelectorAll(".js-form").forEach(function (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let formIsValid = true;

        form.querySelectorAll("[required]").forEach(function (field) {

            const group = field.closest(".form-group");
            const errorBox = group.querySelector(".error-message");

            if (field.checkValidity()) {
                errorBox.textContent = "";
                field.removeAttribute("aria-invalid");
            } else {
                formIsValid = false;
                errorBox.textContent = field.validationMessage;
                field.setAttribute("aria-invalid", "true");
            }

        });

        if (formIsValid) {
            const success = document.getElementById(form.dataset.success);
            form.hidden = true;
            success.hidden = false;
            success.scrollIntoView({ behavior: "smooth", block: "center" });
        }

    });

});