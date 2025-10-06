//activate button, add event listener
document.querySelector('button').addEventListener('click', getNews)

function getNews() {
    //get user input, change back to document.getElementById('countryName').value.toLowerCase()
    const country = document.getElementById('countryName').value.toLowerCase()

    // Prep elements
    let flagImg = document.getElementById('flagImg')
    let countryTitle = document.getElementById('countryTitle')
    let capital = document.getElementById('capital')
    let confirmed = document.getElementById('confirmed')
    let deaths = document.getElementById('deaths')
    let lastUpdate = document.getElementById('lastUpdate')
    let noData = document.getElementById('noData')

    // clear previous results
    flagImg.src = ''
    countryTitle.innerText = ''
    capital.innerText = ''
    confirmed.innerText = ''
    deaths.innerText = ''
    lastUpdate.innerText = ''
    noData.innerText = ''

    //fetch Country data
    fetch(`https://restcountries.com/v3.1/name/${country}`)
        .then(res => res.json()) //parse response into a json
        .then(countryData => {

            //display country info
            flagImg.src = countryData[0].flags.png
            countryTitle.innerText = `Country: ${countryData[0].name.common}`
            capital.innerText = `Capital: ${countryData[0].capital}`

            // Get ISO code from country data
            const isoCode = countryData[0].cca3

            // Fetch COVID data using ISO code
            fetch(`https://covid-api.com/api/reports?iso=${isoCode}&per_page=1`)
                .then(res => res.json()) //parse response into a json
                .then(covidData => {
                    console.log(covidData)
                    //check if data exists
                    if (covidData.data && covidData.data.length > 0) {
                        confirmed.innerText = `Confirmed cases: ${covidData.data[0].confirmed}`
                        deaths.innerText = `Deaths: ${covidData.data[0].deaths}`
                        lastUpdate.innerText = `Last update: ${covidData.data[0].date}`
                    } else {
                        console.log(`No COVID data found for ${countryData[0].name.common}`)
                        noData.innerText = `No COVID data found for ${countryData[0].name.common}`
                    }
                })
                .catch(err => {
                    console.log(`COVID fetch error: ${err}`)
                    noData.innerText = `Error fetching COVID data.`
                })
        })
        .catch(err => {
            console.log(`error ${err}`)
            noData.innerText = `Error fetching country data.`
        })
}
