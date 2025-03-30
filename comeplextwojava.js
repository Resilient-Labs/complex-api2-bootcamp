document.querySelector('button').addEventListener('click', getDogBreed); 

function getDogBreed() { 
    const breedUrl = "https://api.thedogapi.com/v1/breeds";

    fetch(breedUrl) 
        .then(response => response.json()) 
        .then(data => {
            const randomBreed = data[Math.floor(Math.random() * data.length)];
            document.getElementById("breedName").innerText = randomBreed.name;
            getDogImage(randomBreed.id); 
        })
        .catch(error => console.error(`Error: ${error}`)); 
}

function getDogImage(breedId) { 
    const imageUrl = `https://api.thedogapi.com/v1/images/search?breed_ids=${breedId}`;

    fetch(imageUrl)
        .then(response => response.json())
        .then(data => {
            if (data.length > 0) {
                document.getElementById("dogImage").src = data[0].url; 
            }
        })
        .catch(error => console.error(`Error: ${error}`)); 
}