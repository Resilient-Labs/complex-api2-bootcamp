
// document.querySelector("button").addEventListener("click", getBirdData);

// function getBirdData() {


//     let requestOptions = {
//         method: 'GET', 
//         redirect: 'follow'
//     };

//     const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=2023-03-01&endtime=2023-03-02&minmagnitude=5`;

//     fetch(url, requestOptions)
//         .then(response => response.json()) 
//         .then(data => {
//             console.log(data)
//             if(data.features.length > 0){
//                 let earthquake = data.features[0].properties
            

//             document.querySelector('.location').innerText = earthquake.place
//             document.querySelector('.magnitude').innerText = earthquake.mag
//             document.querySelector('description').src = earthquake.detail
//             document.querySelector('.picture').innerText = earthquake.url
//             }
           
//         })
// //         .catch(error => console.log('Error:', error)); 
// // }

//     }



document.querySelector("button").addEventListener("click", getEarthquakes);
document.querySelector('button').addEventListener("click", getVideo)

function getEarthquakes() {
    let requestOptions = {
        method: 'GET', 
        redirect: 'follow'
    };

    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=2023-03-01&endtime=2023-03-02&minmagnitude=5`;

    fetch(url, requestOptions)
        .then(response => response.json()) 
        .then(data => {
            console.log(data);

            const container = document.querySelector('.results');
            container.innerHTML = ""; 

            if (data.features.length > 0) {
                //shuffle earthquakes data 
                let shuffled = data.features.sort(() => 0.5 - Math.random());

                //show three earthquakes at a time
                let randomSelection = shuffled.slice(0, 3);

                randomSelection.forEach(feature => {
                    let earthquake = feature.properties;

                    let div = document.createElement('div');
                    div.classList.add('earthquake-item');

                    div.innerHTML = 
                    `<h3>Location: ${earthquake.place}</h3>
                    <p><strong>Magnitude:</strong> ${earthquake.mag}</p>
                    <p><strong>Details:</strong> <a href="${earthquake.url}" target="_blank">More Info</a></p>`
                    container.appendChild(div);
                });
            } else {
                container.innerHTML = "<p>No earthquakes found!</p>";
            }
        })
        .catch(error => console.error("Error fining data:", error));
}

function getVideo() {
    const url = `https://api.pexels.com/videos/videos/15650772`; 
    const apiKey = "YyQ8toEiaNuKDnd5JWR185Vd9Tgw5d3bt1ndn8f95M5MCn9UVVS90WAE"

    fetch(url, {
        headers: {
            Authorization: apiKey,
        },
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);

        if (data.video_files && data.video_files.length > 0) {
            const video = data.video_files[0]
            const videoElement = document.createElement("video")

            videoElement.src = video.link
            videoElement.controls = true // play/pause
            videoElement.width = 600

            const videoContainer = document.querySelector("#video") 
            videoContainer.innerHTML = ""
            videoContainer.appendChild(videoElement)
        } else {
            console.log("No video files found.")
        }

        document.querySelector('#video').src 
    })
    // .catch(error => console.error("Error fetching video:", error));
}
