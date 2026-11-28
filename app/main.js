// Statistika Kita — router hash kecil: setiap tautan nav memuat satu halaman.
import { render, headerHtml, footerHtml } from "./views.js";

function currentRoute() {
  const hash = window.location.hash || "#/";
  return hash.replace(/^#/, "") || "/";
}

function mount() {
  const route = currentRoute();
  document.getElementById("chrome").innerHTML = headerHtml("#" + route);
  render(route);
  document.getElementById("foot").innerHTML = footerHtml();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", mount);
mount();
