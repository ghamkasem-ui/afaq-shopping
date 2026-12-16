const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = [...navMenu.querySelectorAll("a")];
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const year = document.getElementById("year");

year.textContent = String(new Date().getFullYear());

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
}

navToggle.addEventListener("click", () => {
  setMenu(!navMenu.classList.contains("open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 8);

  const marker = window.scrollY + navbar.offsetHeight + 40;
  let current = sections[0];

  sections.forEach((section) => {
    if (section.offsetTop <= marker) current = section;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(name, message) {
  const node = form.querySelector(`[data-for="${name}"]`);
  const field = form.elements[name];
  node.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  let valid = true;

  setError("name", "");
  setError("email", "");
  setError("message", "");
  status.textContent = "";
  status.classList.remove("success");

  if (name.length < 2) {
    setError("name", "اكتب الاسم كاملاً.");
    valid = false;
  }

  if (!emailPattern.test(email)) {
    setError("email", "أدخل بريداً إلكترونياً صحيحاً.");
    valid = false;
  }

  if (message.length < 10) {
    setError("message", "اكتب رسالة أوضح من عشر حروف.");
    valid = false;
  }

  if (!valid) return;
      const webhookUrl = 'https://hook.eu1.make.com/6u01kmpra21ahtiqy1syitltk76qaatm';
    fetch(`${webhookUrl}?name=${encodeURIComponent(name + ' (' + email + ')')}&message=${encodeURIComponent(message)}`, { mode: 'no-cors' });


  form.reset();
  status.classList.add("success");
  status.textContent = "تم استلام رسالتك بنجاح. سأتواصل معك قريباً.";
});
