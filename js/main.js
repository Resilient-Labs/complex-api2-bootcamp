// https://www.omdbapi.com/
// https://developer.themoviedb.org/docs/getting-started
let getInfo = document.querySelector('button').addEventListener('click', getMovieDirector)
function getMovieDirector() {
    let getMovieName = document.querySelector('input')
    let movieName = getMovieName.value
    fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=4811e98c`)
        .then(res => res.json())
        .then(data => {
            let directorName = data.Director
            fetch(`https://api.themoviedb.org/3/search/person?query=${directorName}&api_key=ab199c807daf37d7e9f0c0cc8071f96e`)
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                    document.querySelector('h4').innerText = `${'The Director of ' + movieName + ' also directed: ' + data.results[0].known_for[1].title}`
                })
                .catch(err => {
                    console.log(`error ${err}`)
                })
        })
}
