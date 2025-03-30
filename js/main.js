document.querySelector('button').addEventListener('click', petDog) //on button click run petDog function

function petDog(){
    const api1 = "https://dog.ceo/api/breeds/image/random"

    fetch(api1)
        .then (res => res.json()) //parse res as JSON
        .then (data => {
            // let api2 = "https://api.thedogapi.com/v1/breeds/search?q="
            console.log(data)
            let imageUrl = data.message
            let breed =imageUrl.split('/')[4];//Split breed name from link in array
            breed = breed.replace('-', '')//shoutout codewars convert hyphen to space for doggy name

            breed = breed.split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");//change api1 dog name to fit spacing and uppercase for Api2, since api2 only displays information in that format

            document.querySelector('img').src = imageUrl;
            document.querySelector('h2').innerText = "Breed: " + breed;
            
            return fetch("https://api.thedogapi.com/v1/breeds/search?q=" + breed)
        })

            .then (res => res.json())
            .then (breedData => {

                console.log(breedData)

                let info = breedData[0];

                document.querySelector('h3').innerText = "Personality: " + info.temperament
                document.querySelector('h4').innerText = "Lifespan: " + info.life_span;
            })
            .catch(err => {
            console.log(`error ${err}`);
            alert("Sorry Puppers got lost, try another Random Dog!") //erorr alert if dog from api1 is not found in api2
        });
    }

//not all dogs from the first API are present in the second API, keep randomizing til match found sadly