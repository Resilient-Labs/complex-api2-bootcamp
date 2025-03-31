document.querySelector('button').addEventListener('click', getCountryData);

function getCountryData() {
    const countryName = document.getElementById('country').value;

    const restCountriesUrl = `https://restcountries.com/v3.1/name/${countryName}`;

    fetch(restCountriesUrl)
        .then(response => response.json())
        .then(data => {
            // Extract currency code from the REST Countries API response
            const country = data[0];
            console.log(country);

            const currencyCode = Object.keys(country.currencies)[0]; // Get the first currency code
            const currencyName = country.currencies[currencyCode].name;

            console.log(`Currency Code: ${currencyCode}, Currency Name: ${currencyName}`);

            // Display basic country info
            const countryInfo = document.querySelector('#countryUl');
            countryInfo.innerHTML = `
                <li>Country: ${country.name.common}</li>
                <li>Currency: ${currencyName} (${currencyCode})</li>
                <li>Region: ${country.region}</li>
                <li>Population: ${country.population.toLocaleString()}</li>
            `;

            // Call the Exchange Rate API with the currency code
            getExchangeRate(currencyCode);
        })
        .catch(err => {
            console.error(`Error fetching country data: ${err}`);
        });
}

function getExchangeRate(currencyCode) {
    const exchangeRateApiKey = 'af01377e51c0ab6ed3045b88'; // Replace with your actual API key
    const exchangeRateUrl = `https://v6.exchangerate-api.com/v6/${exchangeRateApiKey}/latest/${currencyCode}`;

    fetch(exchangeRateUrl)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            // Extract USD exchange rate
            const usdRate = data.conversion_rates.USD;

            // Display exchange rate
            const exchangeInfo = document.querySelector('#exchangeUl');
            exchangeInfo.innerHTML = '';

            const exchangeRateLi = document.createElement('li');
            exchangeRateLi.innerText = `Exchange Rate (1 ${currencyCode} to USD): ${usdRate}`;
            exchangeInfo.appendChild(exchangeRateLi);
        })
        .catch(err => {
            console.error(`Error fetching exchange rate: ${err}`);
        });
}