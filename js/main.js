import { searchBooks } from "./open-library.js";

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