// Import API helpers and local storage
import { searchBooks } from "./open-library.js";
import { getWikiSummary } from "./wiki.js";
import { getReadingList, saveReadingList } from "./saved-info.js";

// Grabs the page elements
const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const results = document.querySelector("#search-results");
const details = document.querySelector("#book-details");
const hero = document.querySelector(".hero");

// Pulls current results of each function
let currentBooks = [];
let currentFeatured;
let currentBook;

// Waits for main 'search bar' event
// Lists results as buttons
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const term = input.value.trim();
    if (term === "") {
        return;
    }
    const books = await searchBooks(term);
    currentBooks = books;

    // Error handling-esk: If the user searches for a title that doesn't exist
    // Interface lets them know that nothing exists and prompts another search
    if (books.length === 0) {
        results.innerHTML = "<p>Nothing's been written...yet ;) Try another title.</p>";
        return;
    }

    results.innerHTML = books.map((book, index) => `<li><button type="button" data-index="${index}">${book.title}</button></li>`).join("");
});

// Pull searched book info
// Display selected book details 
results.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const book = currentBooks[button.dataset.index];
    currentBook = book;
    const summary = await getWikiSummary(book.title) || "No Wikipedia summary found for this book."; // Error handling
    const coverUrl = book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : "./images/no-cover.webp";
    details.innerHTML = `
    <h2>${book.title}</h2>
    <p>${book.author_name?.[0] || "Unknown author"}</p>
    <p>${book.first_publish_year}</p>
    <img src="${coverUrl}" alt="Cover of ${book.title}.">
    <h3>From Wikipedia</h3>
    <p class="wiki-summary"> ${summary}</p>
    <button type="button" id="save-button">Add to Reading List</button>
    `;
});

// Pull Featured books from json
// Display detail about each featured book
async function loadFeatured() {
    try {
        const response = await fetch(`./json/featured-books.json`);
        if (!response.ok) {
            throw new Error(`Json error! Status: ${response.status}`); // Error handling
        }
        const featuredBooks = await response.json();
        const monthIndex = new Date().getMonth();
        const featuredBook = featuredBooks[monthIndex % featuredBooks.length];
        currentFeatured = featuredBook; // Load featured book
        hero.innerHTML = `
        <h2>Featured Book of the Month</h2>
        <p>${featuredBook.title}</p>
        <p>${featuredBook.author}</p>
        <p>${featuredBook.year}</p>
        <ul class="theme-tags">${featuredBook.themes.map((theme) => `<li>${theme}</li>`).join("")}</ul>
        <img src="https://covers.openlibrary.org/b/id/${featuredBook.coverId}-M.jpg" alt="Cover of ${featuredBook.title}.">
        <p>${featuredBook.whyItMatters}</p>
        <button type="button">Learn more</button>
        `;
    }
    catch { // Error handling
        hero.innerHTML = "<p>The featured book couldn't load right now.</p>";
    }
};

// Pulls the month and hard coded Featured Book JSON
// Displays the featured book's more detailed Wikipedia page
loadFeatured();

// Shows the Wikipedia summery in a 'Learn more' button
hero.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const summary = await getWikiSummary(currentFeatured.title) || "No Wikipedia summary found for this book.";
    details.innerHTML = `
    <h2>${currentFeatured.title}</h2>
    <h3>From Wikipedia</h3>
    <p class="wiki-summary">${summary}</p>
    `;
});

// Waits for the Saved button to be clicked
// Saves the book to local storage
details.addEventListener("click", (event) => {
    const button = event.target.closest("#save-button");
    if (!button) {
        return;
    }
    const list = getReadingList();
    list.push({ title: currentBook.title, author: currentBook.author_name?.[0] || "Unknown author", coverId: currentBook.cover_i });
    saveReadingList(list);
    button.textContent = "Saved!";
});