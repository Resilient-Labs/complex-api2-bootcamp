document.querySelector('button').addEventListener('click', getCountry)

function getCountry() {
    const apiKey = "fe8c7773dc5a58164463c2ef6228cc27"
    const exploreCountry = document.querySelector('input').value
    const url = `https://api.countrylayer.com/v2/name/{${exploreCountry}}?access_key=${apiKey}&fulltext=true`

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            //name, capital, region, altSpellings, callingCodes, alpha3Code
            document.querySelector(".name").innerText = data[0].name;
            document.querySelector(".capital").innerText = data[0].capital;
            document.querySelector(".region").innerText = data[0].region;
            document.querySelector(".alt").innerText = data[0].altSpellings.join(', ');
            document.querySelector(".call").innerText = data[0].callingCodes.join('+');
            document.querySelector(".code").innerText = data[0].alpha3Code;

            const language = document.querySelector('input').value
            const urlLang = `https://restcountries.com/v3.1/name/${language}`
            fetch(urlLang)
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                    document.querySelector(".currencies").innerText = Object.values(data[0].currencies).map(c=>c.name+' '+c.symbol).join(', ');
                    document.querySelector(".languages").innerText = Object.values(data[0].languages).join(', ');
                    document.querySelector(".timezones").innerText = data[0].timezones;
                    document.querySelector(".flag").innerText = data[0].flag;
                    document.querySelector(".coatOfArms").src = data[0].coatOfArms.png;
                    document.querySelector(".googleMaps").href = data[0].maps.googleMaps;
                })

                .catch(err => {
                    console.log(`error ${err}`)
                });
        })
}