const text = "GOA - მატრიციდან გაქცევა";
const typingElement = document.getElementById("typingText");
let index = 0;

function typeEffect() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}
typeEffect();

const searchInput = document.getElementById("searchInput");
const searchItems = document.querySelectorAll(".search-item");
const filterButtons = document.querySelectorAll(".filter-btn");
let currentCategory = "all";

function filterItems() {
    const query = searchInput.value.toLowerCase();

    searchItems.forEach(function (item) {
        const text = item.textContent.toLowerCase();
        const category = item.getAttribute("data-category");
        const matchesSearch = text.includes(query);
        const matchesCategory = (currentCategory === "all" || category === currentCategory);

        if (matchesSearch && matchesCategory) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", filterItems);

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.getAttribute("data-category");
        filterItems();
    });
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    formMessage.textContent = "მადლობა, " + name + "! შენი შეტყობინება მიღებულია.";
    contactForm.reset();
});