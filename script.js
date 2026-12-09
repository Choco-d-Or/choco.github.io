const swapBtn = document.getElementById("swap-all-btn");
const images = document.querySelectorAll("img.swappable");
let isAlt = false;

console.log("Button found:", swapBtn, "Images found:", images.length);

swapBtn.addEventListener("click", () => {
  images.forEach((img) => {
    const currentSrc = img.getAttribute("src");
    const altSrc = img.getAttribute("data-alt-src");

    if (altSrc) {
      img.setAttribute("src", altSrc);
      img.setAttribute("data-alt-src", currentSrc);
    }
  });

  isAlt = !isAlt;
  swapBtn.textContent = isAlt ? "🇬🇪" : "🇬🇧";
  swapBtn.setAttribute(
    "aria-label",
    isAlt ? "Switch to original images" : "Switch to alternative images"
  );
});
