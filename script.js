const swapBtn = document.getElementById("swap-all-btn");
const images = document.querySelectorAll("img.swappable");
let isAlt = false;

console.log("Button found:", swapBtn, "Images found:", images.length);

swapBtn.addEventListener("click", () => {
  console.log("Button clicked!");

  images.forEach((img) => {
    const currentSrc = img.getAttribute("src");
    const altSrc = img.getAttribute("data-alt-src");

    if (altSrc) {
      img.setAttribute("src", altSrc);
      img.setAttribute("data-alt-src", currentSrc);
    }
  });

  isAlt = !isAlt;
  swapBtn.textContent = isAlt
    ? "Switch to Original Images"
    : "Switch to Alternative Images";
});
