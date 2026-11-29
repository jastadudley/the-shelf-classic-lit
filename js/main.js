import {searchBooks} from "./open-library.js";
const books = await searchBooks("dracula");
console.log(books);