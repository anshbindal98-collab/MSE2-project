
const actions = [
  "Switch off lights and fans when you leave a room.",
  "Carry a reusable water bottle instead of buying single-use plastic.",
  "Walk, cycle or use public transport for a short journey when possible.",
  "Use both sides of paper and recycle it properly.",
  "Share one climate fact with a friend or family member.",
  "Take care of a plant or help protect a green space."
];

// Selecting HTML elements
const actionBtn = document.getElementById("actionBtn");
const actionResult = document.getElementById("actionResult");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Show a random climate-friendly action
actionBtn.addEventListener("click", function () {

  const randomIndex = Math.floor(
    Math.random() * actions.length
  );

  actionResult.textContent = actions[randomIndex];

});

// Open or close mobile navigation
menuBtn.addEventListener("click", function () {

  navLinks.classList.toggle("open");

});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {

  link.addEventListener("click", function () {

    navLinks.classList.remove("open");

  });

});
