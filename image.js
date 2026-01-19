const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg"
];

const captions = [
  "Bird",
  "Reptile",
  "Bird",
  "Flower"
];

let index = 0;

const imgElement = document.getElementById("carouselImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");
const counter = document.getElementById("counter");
const caption = document.getElementById("caption");

let interval;


images.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  dot.addEventListener("click", () => showImage(i));
  dotsContainer.appendChild(dot);
});

function updateDots() {
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function showImage(i) {
  index = (i + images.length) % images.length;
  imgElement.src = images[index];
  caption.textContent = captions[index];
  counter.textContent = `${index + 1} / ${images.length}`;
  updateDots();
}

/* Buttons */
prevBtn.addEventListener("click", () => showImage(index - 1));
nextBtn.addEventListener("click", () => showImage(index + 1));


imgElement.addEventListener("mouseenter", stopAutoPlay);
imgElement.addEventListener("mouseleave", startAutoPlay);

/* Keyboard */
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") showImage(index + 1);
  if (e.key === "ArrowLeft") showImage(index - 1);
});


showImage(index);
startAutoPlay();
