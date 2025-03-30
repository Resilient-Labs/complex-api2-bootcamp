class AuthorAgeGuesser {
    constructor() {
        this.currentYear = new Date().getFullYear();
        this.inputElement = document.querySelector("#input");
        document.querySelector("#button").addEventListener("click", this.queryAuthorAge.bind(this));

        this.nameElement = document.querySelector("#name");
        this.estimatedAgeElement = document.querySelector("#estimated-age");
        this.trueAgeElement = document.querySelector("#true-age");
    }

    queryAuthorAge() {
        fetch(`https://openlibrary.org/search/authors.json?q=${this.inputElement.value}&limit=1`)
        .then(res => res.json())
        .then(data => {
            const author = data.docs[0];
            const names = author.alternate_names !== undefined ? [author.name, ...author.alternate_names] : [author.name];

            const birthYear = author.birth_date?.slice(-4);            
            const trueAge = birthYear !== undefined ? this.currentYear - birthYear : "Not Available";

            this.queryAgeGuesser(names, 0, trueAge);
        })
        .catch(error => console.error(error));        
    }

    queryAgeGuesser(names, nameIndex, trueAge) {
        const searchAttempts = Math.min(names.length, 2); // this should be names.length, but I don't want to run out of api calls

        if (nameIndex >= searchAttempts) {
            console.log("Sorry! We couldn't find an estimate for that name.");
            
            this.nameElement.innerText = "";
            this.estimatedAgeElement.innerText = "";
            this.trueAgeElement.innerText = "";
            return;
        }

        fetch(`https://api.agify.io?name=${names[nameIndex]}`)
        .then(res => res.json())
        .then(data => {
            if (data.age !== null) {
                this.nameElement.innerText = `Name: ${names[nameIndex]}`;
                this.estimatedAgeElement.innerText = `Estimated Age: ${data.age}`;
                this.trueAgeElement.innerText = `True Age: ${trueAge}`;
            }
            else {
                // authors often use initials, which can cause the query to fail,
                // so sometimes you need to retry with their alternate names
                this.queryAgeGuesser(names, nameIndex + 1, trueAge);
            }

        })
        .catch(error => console.error(error));   
    }
}

const authorAgeGuesser = new AuthorAgeGuesser;