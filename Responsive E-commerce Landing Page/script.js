// Add to Cart animation
const buttons = document.querySelectorAll(".product-card button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.textContent = "Added!";
    btn.style.background = "linear-gradient(135deg, #2af598, #00f2fe)";
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.style.background = "linear-gradient(135deg, #ff0080, #7928ca)";
    }, 1500);
  });
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
