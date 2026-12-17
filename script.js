// UDH Digital interactions
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");

    if (menuToggle && navbar) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navbar.querySelectorAll('a[href*="#"]').forEach((link) => {
            link.addEventListener("click", () => {
                navbar.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open Menu");
                menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    document.querySelectorAll(".faq-question").forEach((button) => {
        button.setAttribute("aria-expanded", "false");
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const isOpen = item.classList.toggle("active");
            button.setAttribute("aria-expanded", String(isOpen));
            const answer = item.querySelector(".faq-answer");
            if (answer) answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0";
        });
    });

    const year = document.getElementById("currentYear");
    if (year) year.textContent = String(new Date().getFullYear());


});
