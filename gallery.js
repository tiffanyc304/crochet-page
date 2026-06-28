const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const thumbs = document.querySelectorAll(".gallery-thumb");
const prevBtn = document.querySelector(".lightbox-prev");
const nextBtn = document.querySelector(".lightbox-next");
const closeBtn = document.querySelector(".lightbox-close");
const backdrop = document.querySelector(".lightbox-backdrop");

const photos = Array.from(thumbs).map((thumb) => {
  const img = thumb.querySelector("img");
  const caption = thumb.closest(".gallery-item").querySelector("figcaption");
  return {
    src: img.src,
    alt: img.alt,
    caption: caption.textContent,
  };
});

let currentIndex = 0;

function showPhoto(index) {
  currentIndex = index;
  const photo = photos[currentIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImg.src = "";
}

function showPrev() {
  const index = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
  showPhoto(index);
}

function showNext() {
  const index = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
  showPhoto(index);
}

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    openLightbox(Number(thumb.dataset.index));
  });
});

prevBtn.addEventListener("click", showPrev);
nextBtn.addEventListener("click", showNext);
closeBtn.addEventListener("click", closeLightbox);
backdrop.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPrev();
  if (event.key === "ArrowRight") showNext();
});
