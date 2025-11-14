const imagesContainer = document.querySelector('.carousel-images');
const totalImages = document.querySelectorAll('.carousel-images img').length;
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

function updateCarousel() {
  imagesContainer.style.transform = `translateX(-${index * 100}%)`;
}

function nextImage() {
  index = (index + 1) % totalImages;
  updateCarousel();
}

function prevImage() {
  index = (index - 1 + totalImages) % totalImages;
  updateCarousel();
}

nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);

// Auto slide cada 5 segundos
setInterval(nextImage, 5000);
