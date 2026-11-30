import { searchBooks } from "./open-library.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const results = document.querySelector("#search-results");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const term = input.value.trim();
    if (term === "") {
        return;
    }
    const books = await searchBooks(term);
    console.log(books);
});