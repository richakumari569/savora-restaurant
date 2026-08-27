const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const cartCount = document.getElementById("cartCount");

function updateHeader() {
  if (header) header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("savoraCart")) || [];
  } catch {
    return [];
  }
}

function updateCartCount() {
  if (!cartCount) return;
  const count = getCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  cartCount.textContent = count;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.savoraToastTimer);
  window.savoraToastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

updateCartCount();
window.savora = { getCart, updateCartCount, showToast };
