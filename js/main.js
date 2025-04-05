let button = document.querySelector("button").addEventListener("click", fetchVideo)

function fetchVideo(){
    let search = document.querySelector("input").value
    let url = `https://countries-api-abhishek.vercel.app/countries/${search}`

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            let capital = data.data.capital
            document.querySelector("h2 span").innerText = capital
            let newUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exsentences=10&exlimit=1&titles=${capital}&explaintext=1&formatversion=2&format=json`

            let proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(newUrl)

            return fetch(proxyUrl)
            })
            .then(res => res.json())
            .then(data => {
            console.log(data)
            const parsedContents = JSON.parse(data.contents)
            document.querySelector("p").innerText = parsedContents.query.pages[0].extract

        })
    .catch(err => {
        console.log(`error ${err}`)
    })
}