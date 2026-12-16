// Add your WhatsApp number with country code, without + or spaces.
const WHATSAPP_NUMBER = "23278209636";
let count = 0;
const countEl = document.getElementById("cartCount");
const toast = document.getElementById("toast");
document.querySelectorAll(".add").forEach(button => button.addEventListener("click", () => {
  count++;
  countEl.textContent = count;
  toast.textContent = button.dataset.name + " added to cart";
  toast.classList.add("show");
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => toast.classList.remove("show"), 2000);
}));
document.getElementById("search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  let shown = 0;
  document.querySelectorAll(".product").forEach(card => {
    const match = (card.dataset.search || "").includes(query);
    card.hidden = !match;
    if (match) shown++;
  });
  document.getElementById("noResults").hidden = shown !== 0;
});
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.getElementById("whatsappLink").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hello Caleb Sound Electronic, I would like to make an enquiry.");
