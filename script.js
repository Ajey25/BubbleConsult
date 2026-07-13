const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

function showSlide(index) {
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
}

function nextSlide() {
  current++;
  if (current >= slides.length) {
    current = 0;
  }
  showSlide(current);
}

function prevSlide() {
  current--;
  if (current < 0) {
    current = slides.length - 1;
  }
  showSlide(current);
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetInterval();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetInterval();
});

let autoSlide = setInterval(nextSlide, 5000);

function resetInterval() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, 5000);
}

const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav-right");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");

  if (nav.classList.contains("active")) {
    hamburger.innerHTML = "&times;"; // ✕
  } else {
    hamburger.innerHTML = "&#9776;"; // ☰
  }
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;

  alert(
    `Thank you for contacting us!\n\nWe will get back to you at:\n${email}`,
  );

  form.reset();
});

const subscribeForm = document.getElementById("subscribeForm");

subscribeForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailInput = document.getElementById("subscribeEmail");

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity(); // Shows browser validation message
    return;
  }

  alert(
    `Thank you for subscribing!\n\nWe'll keep you updated at:\n${emailInput.value}`,
  );

  subscribeForm.reset();
});
