const cards = document.querySelectorAll(".card");
const yearEl = document.getElementById("year");

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

cards.forEach((card, index) => {
    card.style.opacity = "0.85";
    card.style.transform = "translateY(18px)";
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
});

window.addEventListener("scroll", function () {
    cards.forEach(function (card) {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < window.innerHeight - 120) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});