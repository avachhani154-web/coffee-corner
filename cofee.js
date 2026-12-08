const themeButton = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("coffeeTheme") || "light";

function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme);

    if (themeButton) {
        themeButton.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    }

    localStorage.setItem("coffeeTheme", theme);
}

applyTheme(currentTheme);

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const nextTheme = document.body.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(nextTheme);
    });
}

const menuCards = Array.from(document.querySelectorAll(".coffee-card"));
const searchResults = document.getElementById("search-results");
const menuSearch = document.getElementById("menu-search");

if (menuCards.length && searchResults) {
    const query = new URLSearchParams(window.location.search).get("q") || "";

    if (menuSearch) {
        menuSearch.value = query;
    }

    const normalizedQuery = query.trim().toLowerCase();
    let visibleCount = 0;

    menuCards.forEach(function (card) {
        const matches = !normalizedQuery || card.textContent.toLowerCase().includes(normalizedQuery);
        card.hidden = !matches;

        if (matches) {
            visibleCount += 1;
        }
    });

    searchResults.textContent = normalizedQuery
        ? visibleCount
            ? `${visibleCount} coffee${visibleCount === 1 ? "" : "s"} found for "${query.trim()}".`
            : `No coffee found for "${query.trim()}". Try another search.`
        : "Browse our coffee menu.";
}

const accountForm = document.getElementById("account-form");
const accountPanel = document.getElementById("account-panel");
const feedbackForm = document.getElementById("feedback-form");

function showAccount() {
    if (!accountPanel) {
        return;
    }

    const account = JSON.parse(localStorage.getItem("coffeeAccount") || "null");

    if (account) {
        accountPanel.innerHTML = `
            <h2>Welcome, ${escapeHtml(account.name)}!</h2>
            <p>Your local Coffee Corner profile is signed in as <strong>${escapeHtml(account.email)}</strong>.</p>
            <button type="button" id="sign-out">Sign out</button>
            <p class="account-note">This profile is saved only in this browser.</p>
        `;

        document.getElementById("sign-out").addEventListener("click", function () {
            localStorage.removeItem("coffeeAccount");
            window.location.reload();
        });
    }
}

function escapeHtml(value) {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
}

showAccount();

if (accountForm) {
    accountForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const formData = new FormData(accountForm);
        const account = {
            name: formData.get("name").trim(),
            email: formData.get("email").trim()
        };

        localStorage.setItem("coffeeAccount", JSON.stringify(account));
        showAccount();
    });
}

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const message = document.getElementById("form-message");
        message.textContent = "Thank you! This demo does not send feedback to a server.";
        message.style.display = "block";
        feedbackForm.reset();
    });
}
