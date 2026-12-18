const announcement = document.querySelector(".announcement");
const announcementClose = document.querySelector(".announcement-close");
const searchPanel = document.querySelector(".search-panel");
const mobileMenu = document.querySelector(".mobile-menu");

announcementClose.addEventListener("click", () => {
  announcement.style.display = "none";
});

function openPanel(panel) {
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}

function closePanel(panel) {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}

document.querySelector(".icon-button[aria-label='Ara']").addEventListener("click", () => {
  openPanel(searchPanel);
  document.querySelector("#search-input").focus();
});

document.querySelector(".search-close").addEventListener("click", () => closePanel(searchPanel));

document.querySelector(".menu-button").addEventListener("click", () => openPanel(mobileMenu));
document.querySelector(".mobile-menu-close").addEventListener("click", () => closePanel(mobileMenu));

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => closePanel(mobileMenu));
});

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  closePanel(searchPanel);
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const button = event.currentTarget.querySelector("button");
  button.innerHTML = "✓";
  input.value = "";
  input.placeholder = "Kaydınız alındı";
});

document.querySelectorAll(".wishlist").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    button.classList.toggle("active");
  });
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const bagCount = document.querySelector(".bag-count");
    bagCount.textContent = String(Number(bagCount.textContent) + 1);
    button.textContent = "Eklendi";
    window.setTimeout(() => {
      button.textContent = "Sepete ekle";
    }, 1200);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePanel(searchPanel);
    closePanel(mobileMenu);
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
