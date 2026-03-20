 // script.js

document.addEventListener("DOMContentLoaded", () => {

    const page = window.location.pathname.split("/").pop();

    // =============================
    //  NAVBAR ACTIVE LINK
    // =============================
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        if (link.getAttribute("href") === page) {
            link.classList.add("active");
        }
    });

    // =============================
    //  DARK MODE TOGGLE
    // =============================
    const toggleBtn = document.getElementById("themeToggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.body.classList.add(savedTheme);
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            // Save theme
            if (document.body.classList.contains("dark")) {
                localStorage.setItem("theme", "dark");
            } else {
                localStorage.setItem("theme", "light");
            }
        });
    }

    // =============================
    //  INDEX PAGE
    // =============================
    if (page === "index.html" || page === "") {
        const btn = document.getElementById("welcomeBtn");

        if (btn) {
            btn.addEventListener("click", () => {
                alert("Welcome ,Hope you enjoy learning about Biomedical Engineering");
            });
        }

        
    }
    

    // =============================
    //  ABOUT PAGE
    // =============================
    if (page === "about.html") {
        const text = document.getElementById("aboutText");

        if (text) {
            text.addEventListener("mouseover", () => {
                text.style.transform = "scale(1.5)";
            });

            text.addEventListener("mouseout", () => {
                text.style.transform = "scale(1)";
            });
        }
    }
if (page === "about.html") {
        const text = document.getElementById("aboutText2");

        if (text) {
            text.addEventListener("mouseover", () => {
                text.style.transform = "scale(1.3)";
            });

            text.addEventListener("mouseout", () => {
                text.style.transform = "scale(1)";
            });
        }
    }

    // =============================
    //  CONTACT PAGE (VALIDATION)
    // =============================
    if (page === "contact.html") {
        const form = document.getElementById("contactForm");

        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();

                const name = document.getElementById("name").value.trim();
                const email = document.getElementById("email").value.trim();

                const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

                if (name.length < 3) {
                    alert("Name must be at least 3 characters.");
                    return;
                }

                if (!email.match(emailPattern)) {
                    alert("Enter a valid email address.");
                    return;
                }

                alert("Message sent successfully,Thank you.");
                form.reset();
            });
        }
    }

    // =============================
    // SMOOTH SCROLL
    // =============================
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});

