document.addEventListener("DOMContentLoaded", () => {
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

function setupThemeToggle(buttonId) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    function updateLabel() {
        button.textContent = document.body.classList.contains("dark")
            ? "Light"
            : "Dark";
    }
    updateLabel();

    button.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        document.body.classList.toggle("light", !document.body.classList.contains("dark"));
        updateLabel();
    });
}

setupThemeToggle("themeToggle");
setupThemeToggle("themeToggle2");
setupThemeToggle("themeToggle3");

function startMiniClock() {
    const clockElement = document.getElementById("miniClock");
    if (!clockElement) return;

    function updateClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        clockElement.textContent = `${hh}:${mm}:${ss}`;
    }

    updateClock();
    setInterval(updateClock, 1000);

    let countdown = 10;
    let interval = null;

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            countdown = 10;
            clockElement.textContent = `Away — ${countdown}s`;

            interval = setInterval(() => {
                countdown--;
                clockElement.textContent = `Away — ${countdown}s`;

                if (countdown <= 0) {
                    clearInterval(interval);
                }
            }, 1000);

        } else {
            clearInterval(interval);
            updateClock();
        }
    });
}

startMiniClock();

function animateSkillBars() {
    const bars = document.querySelectorAll(".progress-bar");

    bars.forEach(bar => {
        const value = parseInt(bar.getAttribute("data-value"));
        setTimeout(() => {
            bar.style.width = value + "%";
        }, 200 + Math.random() * 400);
    });
}

window.addEventListener("load", animateSkillBars);

function setupProjectFilter() {
    const filterDropdown = document.getElementById("techFilter");
    if (!filterDropdown) return;

    filterDropdown.addEventListener("change", (e) => {
        const selectedTech = e.target.value;
        const cards = document.querySelectorAll(".project-card");

        cards.forEach(card => {
            const techList = card.dataset.tech.toLowerCase().split(" ");
            card.style.display =
                selectedTech === "all" || techList.includes(selectedTech)
                    ? "block"
                    : "none";
        });
    });
}

setupProjectFilter();

function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("cname");
    const emailInput = document.getElementById("cemail");
    const msgInput = document.getElementById("cmsg");
    const messageBox = document.getElementById("formMsg");

    function showMessage(text, success = true) {
        messageBox.textContent = text;
        messageBox.style.color = success ? "green" : "#d33";
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = msgInput.value.trim();

        if (name.length < 2) {
            showMessage("Please enter a valid name", false);
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage("Please enter a valid email", false);
            return;
        }

        if (message.length < 10) {
            showMessage("Message should be at least 10 characters", false);
            return;
        }

        showMessage("Message sent — Thank you!", true);
        form.reset();
    });
}

setupContactForm();

function setupReadMoreButtons() {
    const buttons = document.querySelectorAll(".read-more-btn");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const card = button.closest(".project-card");
            card.classList.toggle("open");

            button.textContent = card.classList.contains("open")
                ? "Read Less"
                : "Read More";
        });
    });
}

setupReadMoreButtons();

function setupNavHighlight() {
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        link.addEventListener("click", () => {
            links.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });
}

setupNavHighlight();
