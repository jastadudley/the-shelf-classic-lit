import { getReadingList, saveReadingList } from "./saved-info.js";
const shelf = document.querySelector("#reading-list");

// Gets the reading list element
// Builds the to-read from local storage (title, cover, author & remove button)
function showReadingList() {
    const list = getReadingList();
    shelf.innerHTML = list.map((book, index) => {
        const coverUrl = book.coverId ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg` : "./images/no-cover.webp"; // Error handling; Pulls customer "No cover" image from local 'images'
        return `
        <li>
        <img src="${coverUrl}" alt="Cover of ${book.title}.">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <button type="button" data-index="${index}">Remove</button>
        </li>`;
    }).join("");
}

// Locates book when 'Remove' button is selected
// Splices, saves, and redraws local list
shelf.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const list = getReadingList();
    list.splice(button.dataset.index, 1);
    saveReadingList(list);
    showReadingList();
});

// Builds list as soon as the page loads
showReadingList();