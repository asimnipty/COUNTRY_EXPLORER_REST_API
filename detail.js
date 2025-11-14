document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  const name = decodeURIComponent(params.get("name"));
  const flag = decodeURIComponent(params.get("flag"));
  const population = params.get("population");
  const region = decodeURIComponent(params.get("region"));
  const subRegion = decodeURIComponent(params.get("subRegion"));
  const capital = decodeURIComponent(params.get("capital"));
  const currencies = decodeURIComponent(params.get("currencies"));
  const languages = decodeURIComponent(params.get("languages"));

  document.getElementById("countryName").textContent = name;
  document.getElementById("countryFlag").src = flag;
  document.getElementById("population").textContent =
    parseInt(population).toLocaleString();
  document.getElementById("region").textContent = region;
  document.getElementById("subRegion").textContent = subRegion;
  document.getElementById("capital").textContent = capital;
  document.getElementById("currencies").textContent = currencies;
  document.getElementById("languages").textContent = languages;

  document
    .getElementById("backBtn")
    .addEventListener("click", backButtonHandler);
});

function backButtonHandler() {
  window.location.href = "index.html";
}
