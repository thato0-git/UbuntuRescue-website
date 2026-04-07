// 1. Intersection Observer for Scroll Reveals
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => observer.observe(el));

// 2. Mobile Menu Logic with Accessibility
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰"; // Optional: Toggle icon
  });

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  // Close menu on Escape key press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });
}

// 3. Kit Checklist Persistence
const checkboxes = document.querySelectorAll('.kit-item input');
const loadKitProgress = () => {
  checkboxes.forEach(cb => {
    const state = localStorage.getItem(`ubuntu_kit_${cb.dataset.kit}`);
    if (state === 'true') cb.checked = true;
    cb.addEventListener('change', (e) => {
      localStorage.setItem(`ubuntu_kit_${cb.dataset.kit}`, e.target.checked);
    });
  });
};
loadKitProgress();

// 4. Copy Link Utility
const copyBtn = document.getElementById('copy-link');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      // Create and show toast
      let toast = document.querySelector('.toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = 'Link Copied to Clipboard';
        document.body.appendChild(toast);
      }
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
    });
  });
}

// 3. Dynamic Header Styling on Scroll
const nav = document.querySelector("nav");
const progressBar = document.getElementById("scroll-progress");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // Nav shadow toggle
  nav.classList.toggle("nav-scrolled", scrollY > 50);

  // Scroll Spy: Update active link
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href*=${sectionId}]`);
    
    if (link) {
      link.classList.toggle("active", scrollY > sectionTop && scrollY <= sectionTop + sectionHeight);
    }
  });

  // Scroll progress logic
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  if (progressBar) progressBar.style.width = scrolled + "%";
}, { passive: true });

// 4. Clean up: Reset mobile menu on window resize
window.addEventListener('resize', () => {
  if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
    navLinks.classList.remove('active');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }
  }
});