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

function matchBackgroundToImage(imgElement) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 1;
  canvas.height = 1;

  // Samples the top-left pixel (x: 2, y: 2) of the image to avoid edge artifacts
  ctx.drawImage(imgElement, 2, 2, 1, 1, 0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;

  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

// Run when the first swappable image loads and whenever images swap
const firstImg = document.querySelector("img.swappable");
if (firstImg.complete) {
  matchBackgroundToImage(firstImg);
} else {
  firstImg.addEventListener("load", () => matchBackgroundToImage(firstImg));
}
