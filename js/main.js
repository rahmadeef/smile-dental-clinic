// Mobile menu
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
menuBtn.addEventListener("click", function() {
navLinks.classList.toggle("show");
});
}

// FAQ accordion
let questions = document.querySelectorAll(".faq-question");
questions.forEach(function(q) {
q.addEventListener("click", function() {
q.nextElementSibling.classList.toggle("open");
});
});

// Live search filter
let searchInput = document.getElementById("searchInput");
if (searchInput) {
searchInput.addEventListener("input", function() {
let text = searchInput.value.toLowerCase();
document.querySelectorAll(".services article").forEach(function(card) {
card.style.display = card.textContent.toLowerCase().includes(text) ? "" : "none";
});
});
}