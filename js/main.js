document.querySelector('button').addEventListener('click', getData)

async function getData() {
    const firstName = document.querySelector('#first').value
    const lastName = document.querySelector('#second').value
    const url = `https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${firstName}_${lastName}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        const playerName = result.player[0].strPlayer
        const playerCountry = result.player[0].strNationality

        document.querySelector('#name').innerHTML = `<div>Player Name:${playerName}</div>`
        document.querySelector('#country').innerHTML = `<div>Player Country:${playerCountry}</div>`

        console.log(result.player[0].strPlayer)
        const newsUrl = `https://corsproxy.io/?url=https://newsapi.org/v2/everything?q=${playerCountry}&apiKey=609223d4416e4d3487d443dca85a200c`
        fetch(newsUrl)
            .then(res => res.json()) // parse response as JSON
            .then(data => {
                //get a random number out of the amount of articles available
                const random = Math.ceil(Math.random() * (data.articles.length - 1))



                document.querySelector('#news').innerHTML += `<div>${data.articles[random].title}</div>`
                document.querySelector('#news').innerHTML += `<a href=${data.articles[random].url}>${data.articles[0].url}</a>`
                document.querySelector('#news').innerHTML += `<img src=${data.articles[random].urlToImage}>`

            })
            .catch(err => {
                console.log(`error ${err}`)
            });

    } catch (error) {
        console.error(error.message);
    }
}

