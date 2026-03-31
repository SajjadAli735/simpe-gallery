let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("previous");
let image = document.getElementById("image");

let images = [
  "./img/images (0).jpg",
  "./img/images (1).jpg",
  "./img/images (2).jpg",
  "./img/images (3).jpg",
  "./img/images (4).jpg",
  "./img/images (5).jpg",
  "./img/images (6).jpg",
  "./img/images (7).jpg",
];

let index = 0;

image.src = images[index];

if (index === 0) {
  prevBtn.style.cursor = "not-allowed";
  prevBtn.style.opacity = "0.5";
} else {
  prevBtn.style.cursor = "pointer";
  prevBtn.style.opacity = "1";
}

if (index === images.length - 1) {
  nextBtn.style.cursor = "not-allowed";
  nextBtn.style.opacity = "0.5";
} else {
  nextBtn.style.cursor = "pointer";
  nextBtn.style.opacity = "1";
}

nextBtn.addEventListener("click", () => {
  if (index < images.length - 1) {
    index++;
    image.src = images[index];

    if (index === images.length - 1) {
      nextBtn.style.cursor = "not-allowed";
      nextBtn.style.opacity = "0.5";
    }

    prevBtn.style.cursor = "pointer";
    prevBtn.style.opacity = "1";
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    image.src = images[index];

    if (index === 0) {
      prevBtn.style.cursor = "not-allowed";
      prevBtn.style.opacity = "0.5";
    }

    nextBtn.style.cursor = "pointer";
    nextBtn.style.opacity = "1";

    console.log(index);
  }
});
