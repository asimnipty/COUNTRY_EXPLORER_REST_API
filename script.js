const countryCardsContainer = document.getElementById(
  "country-cards-container"
);
const showMoreBtn = document.getElementById("showMoreBtn");

let displayCount = 12;
let filteredCountries = data;

// ---------- (1) FUNCTION: getFormattedNames ----------
function getFormattedNames(arrayData) {
  if (!arrayData || arrayData.length === 0) return "N/A";
  return arrayData.map((item) => item.name).join(", ");
}

// ---------- (2) FUNCTION: populateCountryCards ----------
function populateCountryCards(countries, displayCount) {
  countryCardsContainer.innerHTML = "";

  if (!countries || countries.length === 0) {
    countryCardsContainer.innerHTML =
      "<p>No country found matching the search criteria.</p>";
    showMoreBtn.style.display = "none";
    return;
  }

  const limit = Math.min(displayCount, countries.length);

  for (let i = 0; i < limit; i++) {
    const country = countries[i];

    const card = document.createElement("div");
    card.classList.add("country-card");

    const img = document.createElement("img");
    img.src = country.flags?.svg || "./assets/placeholder.svg";
    img.alt = `${country.name.common} Flag`;

    const name = document.createElement("h3");
    name.textContent = country.name.common;

    const population = document.createElement("p");
    population.innerHTML = `<strong>Population:</strong> ${country.population.toLocaleString()}`;

    const capital = document.createElement("p");
    capital.innerHTML = `<strong>Capital:</strong> ${country.capital || "N/A"}`;

    const region = document.createElement("p");
    region.innerHTML = `<strong>Region:</strong> ${country.region}`;

    card.append(img, name, population, capital, region);

    card.addEventListener("click", () => countryCardHandler(country));

    countryCardsContainer.appendChild(card);
  }

  showMoreBtn.style.display = limit >= countries.length ? "none" : "block";
}

// ---------- (3) FUNCTION: filterData ----------
function filterData() {
  const nameInput = document.getElementById("searchName").value.trim();
  const region = document.getElementById("regionSelect").value;
  const popInput = document.getElementById("populationInput").value.trim();

  const regex = /^[a-zA-Z -]*$/;
  if (nameInput && !regex.test(nameInput)) {
    countryCardsContainer.innerHTML =
      "<p>Enter valid Country Name (no special characters).</p>";
    showMoreBtn.style.display = "none";
    return;
  }

  if (popInput && parseInt(popInput) > 1500000000) {
    countryCardsContainer.innerHTML =
      "<p>Population cannot exceed 1.5 billion.</p>";
    showMoreBtn.style.display = "none";
    return;
  }

  filteredCountries = data.filter((country) => {
    const matchesName = country.name.common
      .toLowerCase()
      .includes(nameInput.toLowerCase());
    const matchesRegion = region === "All" || country.region === region;
    const matchesPop = !popInput || parseInt(popInput) <= country.population;

    return matchesName && matchesRegion && matchesPop;
  });

  displayCount = 12;
  populateCountryCards(filteredCountries, displayCount);
}

// ---------- (4) FUNCTION: showMoreHandler ----------
function showMoreHandler() {
  displayCount += 10;
  populateCountryCards(filteredCountries, displayCount);
}

// ---------- (5) FUNCTION: countryCardHandler ----------
function countryCardHandler(country) {
  const queryString =
    "?name=" +
    encodeURIComponent(country.name.official) +
    "&flag=" +
    encodeURIComponent(country.flags.svg) +
    "&population=" +
    country.population +
    "&region=" +
    encodeURIComponent(country.region) +
    "&subRegion=" +
    encodeURIComponent(country.subregion) +
    "&capital=" +
    encodeURIComponent(country.capital) +
    "&currencies=" +
    encodeURIComponent(getFormattedNames(country.currencies)) +
    "&languages=" +
    encodeURIComponent(getFormattedNames(country.languages));

  window.location.href = "detail.html" + queryString;
}

// ---------- (6) EVENT LISTENERS ----------
document.addEventListener("DOMContentLoaded", () => {
  populateCountryCards(data, displayCount);

  document.getElementById("searchName").addEventListener("input", filterData);
  document
    .getElementById("regionSelect")
    .addEventListener("change", filterData);
  document
    .getElementById("populationInput")
    .addEventListener("input", filterData);

  showMoreBtn.addEventListener("click", showMoreHandler);
});
