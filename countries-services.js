// Import the native fetch API (Node 18+ includes it by default)
const apiURL =
  "https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,languages,region,subregion,population&fullText=True";

// FetchCountries function
function fetchCountries() {
  return new Promise((resolve, reject) => {
    fetch(apiURL)
      .then((response) => {
        if (!response.ok) {
          reject(`Error: ${response.statusText}`);
        }
        return response.json();
      })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
}

// Export so it can be used in controller.js
module.exports = { fetchCountries };
