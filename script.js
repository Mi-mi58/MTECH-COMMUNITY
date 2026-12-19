document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation menu
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            const opened = nav.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", opened);
            menuButton.textContent = opened ? "✕" : "☰";
        });
    }

    // Light and dark theme
    const themeButtons = document.querySelectorAll(".theme-toggle");

    if (localStorage.getItem("mtech-theme") === "dark") {
        document.body.classList.add("dark-theme");
    }

    themeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            document.body.classList.toggle("dark-theme");

            const dark = document.body.classList.contains("dark-theme");

            localStorage.setItem(
                "mtech-theme",
                dark ? "dark" : "light"
            );

            button.textContent = dark ? "☀" : "☾";
        });
    });

    // Community announcements
    const announcements = [
        "Welcome to MTECH Community!",
        "Together we can build a better community.",
        "Stay connected for community activities and news."
    ];

    let index = 0;

    const nextButton =
        document.getElementById("next-announcement");

    const announcementText =
        document.getElementById("announcement-text");

    if (nextButton && announcementText) {
        nextButton.addEventListener("click", function () {
            index = (index + 1) % announcements.length;
            announcementText.textContent = announcements[index];
        });
    }

    // Contact form validation
    const form = document.getElementById("contact-form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const message =
                document.getElementById("message").value.trim();

            const feedback =
                document.getElementById("form-feedback");

            if (!name || !email || !message) {
                feedback.textContent =
                    "Please fill in all the fields.";
                feedback.style.color = "red";
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                feedback.textContent =
                    "Please enter a valid email address.";
                feedback.style.color = "red";
                return;
            }

            if (message.length < 10) {
                feedback.textContent =
                    "Your message must contain at least 10 characters.";
                feedback.style.color = "red";
                return;
            }

            feedback.textContent =
                "Your form has been validated successfully!";
            feedback.style.color = "green";

            form.reset();
        });
    }

    // Automatic footer year
    document.querySelectorAll("footer").forEach(function (footer) {
        footer.innerHTML = footer.innerHTML.replace(
            "2026",
            new Date().getFullYear()
        );
    });

});