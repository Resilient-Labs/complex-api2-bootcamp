
// declare HTML elements
const bookAuthorInput = document.getElementById('bookAuthorInput')
const submitBookAuthorButton = document.getElementById('submitBookAuthor')
const resultsSection = document.getElementById('results')

// add an event listener for the submit color button
submitBookAuthorButton.addEventListener('click', handleBookAuthorSubmit);

// function for the submit button when click
function handleBookAuthorSubmit() {
  const bookQuery = bookAuthorInput.value.trim();

  if (bookQuery === '') {
    resultsSection.textContent = 'Please enter a book title or author';
    return;
  }

  // clear past results 
  resultsSection.textContent = ''


  // fetch book data from Google Books API
  fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(bookQuery)}`)
    .then(response => response.json())
    .then(data => {
      if (!data.items || data.items.length === 0) {
        resultsSection.textContent = 'No results found.';
        return;
      }


      //Part2
      // declare HTML elements
      const book = data.items[0].volumeInfo;
      const title = book.title || 'No title available';
      const authors = book.authors || ['Unknown Author'];
      const description = book.description || 'No description available';
      const thumbnail = book.imageLinks?.thumbnail || '';


      // fetch author info from Wikipedia
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(authors[0])}`)
        .then(response => response.json())
        .then(authorData => {
          const authorInfo = authorData.extract || 'No information available.';

          // Clear previous results
          resultsSection.textContent = '';

          // Create and append the book title
          const titleElement = document.createElement('h2');
          titleElement.textContent = title;
          resultsSection.appendChild(titleElement);

          // Create and append the author information
          const authorElement = document.createElement('p');
          authorElement.textContent = 'Author: ' + authors.join(', ');
          resultsSection.appendChild(authorElement);

          // make and append the book thumbnail if its there
          if (thumbnail) {
            const imageElement = document.createElement('img');
            imageElement.src = thumbnail;
            imageElement.alt = 'Book cover';
            resultsSection.appendChild(imageElement);
          }


          // Create and append the book description
          const descriptionElement = document.createElement('p');
          descriptionElement.textContent = description;
          resultsSection.appendChild(descriptionElement);

          // Create and append the "About the Author" heading
          const aboutAuthorHeading = document.createElement('h3');
          aboutAuthorHeading.textContent = 'About the Author';
          resultsSection.appendChild(aboutAuthorHeading);

          // Create and append the author information
          const authorInfoElement = document.createElement('p');
          authorInfoElement.textContent = authorInfo;
          resultsSection.appendChild(authorInfoElement);
        })
        .catch(error => {
          console.error('Error fetching author info:', error);
          resultsSection.textContent = 'An error occurred while fetching author information.';
        });
    })
    .catch(error => {
      console.error('Error fetching book data:', error);
      resultsSection.textContent = 'An error occurred while fetching book data.';
    });
}
