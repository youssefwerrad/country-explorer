function getParam(params, key) {
  const encodedValue = params.get(key);
  if (encodedValue === null) return "";
  try {
    return decodeURIComponent(encodedValue);
  } catch {
    return encodedValue; // value already decoded and contains a "%"
  }
}

function displayCountryDetails() {
  const params = new URLSearchParams(window.location.search);
  const name = getParam(params, "name");

  if (!name) {
    document.getElementById("country-detail").hidden = true;
    document.getElementById("detail-error").hidden = false;
    return;
  }

  const flag = document.getElementById("detail-flag");
  flag.src = getParam(params, "flag");
  flag.alt = `Flag of ${name}`;
  document.title = `${name} | Country Explorer`;

  document.getElementById("detail-name").textContent = name;
  document.getElementById("detail-population").textContent = getParam(params, "population");
  document.getElementById("detail-region").textContent = getParam(params, "region");
  document.getElementById("detail-subregion").textContent = getParam(params, "subRegion");
  document.getElementById("detail-capital").textContent = getParam(params, "capital");
  document.getElementById("detail-currencies").textContent = getParam(params, "currencies");
  document.getElementById("detail-languages").textContent = getParam(params, "languages");
}

function backButtonHandler() {
  window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {
  displayCountryDetails();
  document.getElementById("back-button").addEventListener("click", backButtonHandler);
});
