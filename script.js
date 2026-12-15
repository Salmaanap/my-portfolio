const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Display the visitor's local date and time and refresh after backgrounding the tab.
const currentDate = $("#current-date");
const currentTime = $("#current-time");
function updateCurrentDate() {
  const now = new Date();
  if (currentDate) {
    currentDate.dateTime = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
    currentDate.textContent = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(now).toUpperCase();
  }
  if (currentTime) {
    currentTime.dateTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    currentTime.textContent = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now);
  }
}
updateCurrentDate();
setInterval(updateCurrentDate, 1_000);
document.addEventListener("visibilitychange", updateCurrentDate);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

$$(".reveal").forEach((element) => {
  const delay = element.dataset.delay;
  if (delay) element.style.setProperty("--delay", `${delay}ms`);
  revealObserver.observe(element);
});

const progress = $(".page-progress span");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

// Gentle magnetic movement gives the main call-to-action a tactile feel without moving it far from its target.
$$('.magnetic').forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * .16;
    const y = (event.clientY - rect.top - rect.height / 2) * .16;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });
  button.addEventListener('pointerleave', () => { button.style.transform = ''; });
});

const toast = $("#toast");
let toastTimer;
$$('[data-missing-file]').forEach((link) => {
  link.addEventListener('click', (event) => {
    // A deployment with real assets will open normally. On the local template, make missing uploads self-explanatory.
    const assetName = link.getAttribute('href');
    if (assetName && !link.dataset.ready) {
      event.preventDefault();
      toast.textContent = `Upload ${link.dataset.missingFile} first, then replace this link.`;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
    }
  });
});
