let findOut = document.querySelector('button').addEventListener('click', filmData)
function filmData(){
    let whichFilm = document.querySelector('input')
    let film = whichFilm.value 
    fetch('https://www.omdbapi.com/?t=${film}&apikey=23535c7f')
       .then(res => res.json())
       .then(data =>{
        let directorName = data.directorName
        fetch('https://api.themoviedb.org/3/search/person?query=${directorName}&api_key=078bf2110c6f30aad994aa5c4d03fcec')
         .then(res => res.json())
         .then(data = {
            console.log(data)
            document.querySelector('h1').innerText = '${"The Director of" + film + "also made:" + data.results[0].known_for[1].title}' 
         })
          .catch(err =>{
            console.log('error ${err}')
          })         
       })
}