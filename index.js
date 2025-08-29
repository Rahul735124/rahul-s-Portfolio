

// View Project button
document.getElementById("buttns").addEventListener("click", function () {
  window.open("https://github.com/Rahul735124", "_blank");
});

// Smooth Scroll for Navbar Links
document.querySelectorAll('.navlist a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('href').startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Active link highlight on scroll
// ====== View Project Button ======
document.getElementById("buttns").addEventListener("click", function () {
  window.open("https://github.com/Rahul735124", "_blank");
});

// ====== Open YouTube Link for Interview Preparation ======
document.getElementById("ytBtn").addEventListener("click", function () {
  window.open("https://www.youtube.com/watch?v=l5g38haVsJk", "_blank"); // Web Dev Interview Prep Video
});
document.getElementById("curl").addEventListener("click", function () {
  window.open("https://abym.in/", "_blank"); // Web Dev Interview Prep Video
});

// ====== Smooth Scroll for Navbar Links ======
document.querySelectorAll('.navlist a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.getAttribute('href').startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ====== Active link highlight on scroll ======
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section, .left");
  let scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      document.querySelectorAll(".navlist a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").replace("#", "") === section.id) {
          link.classList.add("active");
        }
      });
    }
  });
});

// ====== Footer Year Update ======
document.getElementById("year").textContent = new Date().getFullYear();

// ====== Extra Interactivity ======
// Glow effect on buttons
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("mouseover", () => {
    btn.style.boxShadow = "0 0 15px #3877ff, 0 0 30px #3877ff";
  });
  btn.addEventListener("mouseout", () => {
    btn.style.boxShadow = "none";
  });
});

// Fade-in effect for sections on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".section").forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});

document.querySelector(".btn button").addEventListener("click", function () {
  window.location.href = "mailto:rahulkumarrajput2019@gmail.com?subject=Hire%20Me%20Opportunity&body=Hello%20Rahul,%0D%0A%0D%0AWe%20would%20like%20to%20connect%20with%20you%20regarding%20a%20job%20opportunity.%0D%0A%0D%0ARegards,";
});


// for responsive ness

// Scroll animation for sections
const sections = document.querySelectorAll(".section");

const revealOnScroll = () => {
  sections.forEach(sec => {
    const secTop = sec.getBoundingClientRect().top;
    if (secTop < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);

