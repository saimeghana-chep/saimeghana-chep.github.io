const roles = [
  ".NET Enterprise Applications",
  "Azure Cloud Native Systems",
  "Microservices Architecture",
  "Healthcare Technology",
  "AI-Powered Workflows",
  "Modern Full Stack Development"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedText = document.getElementById("typed-text");

function typeEffect() {
  const current = roles[roleIndex];

  if (isDeleting) {
    typedText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === current.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(element => revealOnScroll.observe(element));

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("mousemove", event => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  document.querySelector(".orb-one").style.transform = `translate(${x * 25}px, ${y * 25}px)`;
  document.querySelector(".orb-two").style.transform = `translate(${x * -30}px, ${y * 30}px)`;
  document.querySelector(".orb-three").style.transform = `translate(${x * 20}px, ${y * -25}px)`;
});
