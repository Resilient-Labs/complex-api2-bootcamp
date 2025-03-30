const getVerseBtn = document.querySelector('#getVerseBtn')

getVerseBtn.addEventListener('click', getVerse);

function getVerse(){
    let bibleBookName = document.querySelector('#bibleBookName').value;
    let bibleChapter = document.querySelector('#bibleChapter').value;
    let bibleVerse = document.querySelector('#bibleVerse').value;
    let showVersion = document.querySelector('#showVersion');
    let showVerse = document.querySelector('#showVerse');
    let showReading = document.querySelector('#showReading');

    let url = `https://bible-api.com/${bibleBookName}${bibleChapter}:${bibleVerse}`;
    //Bible API
    fetch(url)
        .then(res => {
            if(!res.ok){
                throw Error('We could not retrieve the response from the server')
            }
            return res.json();
        })
        .then(data => {
            console.log(data)
            //Feeding text into Web Speech API
            let textVoice = new SpeechSynthesisUtterance(data.text)

            showVersion.innerText = `Bible Version: ${data.translation_name}`;
            showVerse.innerText = `Verse: ${data.reference}`;
            showReading.innerText = `Reading: ${data.text}`;
            //calling on Web Speech API to respond with the reading of the bible verse
            window.speechSynthesis.speak(textVoice);
        })
        .catch(err => {
            console.log(err);
        })
}