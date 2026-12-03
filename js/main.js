import { searchBooks } from "./open-library.js";
import { getWikiSummary } from "./wiki.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const results = document.querySelector("#search-results");
const details = document.querySelector("#book-details");

let currentBooks = [];

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const term = input.value.trim();
    if (term === "") {
        return;
    }
    const books = await searchBooks(term);
    currentBooks = books;
    results.innerHTML = books.map((book, index) => `<li><button type="button" data-index="${index}">${book.title}</button></li>`).join("");
});

results.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const book = currentBooks[button.dataset.index];
    const summary = await getWikiSummary(book.title) || "No Wikipedia summary found for this book."; // Error handling

    details.innerHTML = `
    <h2>${book.title}</h2>
    <p>${book.author_name[0]}</p>
    <p>${book.first_publish_year}</p>
    <img src="https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg" alt="Cover of ${book.title}.">
    <h3>From Wikipedia</h3>
    <p class="wiki-summary"> ${summary}</p>
    `;
});