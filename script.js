const countryCardsContainer = document.getElementById("country-cards-container");
const regionFilter = document.getElementById("region-filter");
const nameFilter = document.getElementById("name-filter");
const populationFilter = document.getElementById("population-filter");
const showMoreButton = document.getElementById("show-more");
const PAGE_SIZE = 12;
const SHOW_MORE_STEP = 10;
let displayCount = PAGE_SIZE;
let filteredCountries = countriesData;

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Turns [{name: "Hindi", ...}, {name: "Tamil", ...}] into "Hindi, Tamil".
function getFormattedNames(items) {
  const names = [];
  for (const item of items) {
    names.push(item.name);
  }
  return names.join(", ");
}

function countryCardHandler(country) {
  const queryString =
    "?name=" + encodeURIComponent(country.name.official) +
    "&flag=" + encodeURIComponent(country.flags.svg) +
    "&population=" + country.population +
    "&region=" + encodeURIComponent(country.region) +
    "&subRegion=" + encodeURIComponent(country.subregion) +
    "&capital=" + encodeURIComponent(country.capital) +
    "&currencies=" + encodeURIComponent(getFormattedNames(country.currencies)) +
    "&languages=" + encodeURIComponent(getFormattedNames(country.languages));
  console.log("Opening details:", queryString);
  window.location.href = "detail.html" + queryString;
}

function createDetail(label, value) {
  const line = createElement("p");
  line.append(createElement("strong", "", `${label}:`), String(value));
  return line;
}

function createCard(country) {
  const card = createElement("div", "country-card");

  const flag = createElement("img", "flag");
  flag.src = country.flags.svg;
  flag.alt = `Flag of ${country.name.official}`;

  card.tabIndex = 0;
  card.addEventListener("click", () => countryCardHandler(country));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") countryCardHandler(country);
  });

  card.append(
    flag,
    createElement("h2", "", country.name.official),
    createDetail("Population", country.population),
    createDetail("Capital", country.capital),
    createDetail("Region", country.region)
  );
  return card;
}

function populateCountryCards(countries, displayCount) {
  countryCardsContainer.innerHTML = "";
  // Show the button only while some countries remain undisplayed.
  showMoreButton.hidden = displayCount >= countries.length;

  if (countries.length === 0) {
    countryCardsContainer.append(
      createElement("p", "empty", "No country found matching the search criteria.")
    );
    return;
  }

  countries
    .slice(0, displayCount)
    .forEach((country) => countryCardsContainer.append(createCard(country)));
}

function showError(element, message) {
  element.textContent = message;
}

function validateInput(nameValue, populationValue) {
  const nameError = document.getElementById("name-error");
  const populationError = document.getElementById("population-error");
  showError(nameError, "");
  showError(populationError, "");
  let valid = true;

  const regex = new RegExp(/^[a-zA-Z -]*$/);
  if (!regex.test(nameValue)) {
    showError(nameError, "Enter valid Country Name.");
    valid = false;
  }
  if (populationValue > 1500000000) {
    showError(populationError, "Country's population cannot be greater than 1.5 billion.");
    valid = false;
  }
  return valid;
}

function filterData() {
  const nameValue = nameFilter.value.trim();
  const populationValue = Number(populationFilter.value) || 0;
  if (!validateInput(nameValue, populationValue)) return;

  const search = nameValue.toLowerCase();
  const region = regionFilter.value;
  filteredCountries = countriesData.filter(
    (country) =>
      country.name.official.toLowerCase().includes(search) &&
      (region === "all" || country.region === region) &&
      populationValue <= country.population
  );
  displayCount = PAGE_SIZE;
  populateCountryCards(filteredCountries, displayCount);
}

function showMoreHandler() {
  displayCount += SHOW_MORE_STEP;
  populateCountryCards(filteredCountries, displayCount);
}

document.addEventListener("DOMContentLoaded", () => {
  const regions = [...new Set(countriesData.map((c) => c.region))].sort();
  regions.forEach((name) => regionFilter.add(new Option(name, name)));
  nameFilter.addEventListener("input", filterData);
  regionFilter.addEventListener("change", filterData);
  populationFilter.addEventListener("input", filterData);
  showMoreButton.addEventListener("click", showMoreHandler);
  filterData();
});
