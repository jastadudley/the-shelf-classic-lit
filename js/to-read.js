import { getReadingList, saveReadingList } from "./saved-info.js";
const shelf = document.querySelector("#reading-list");

function showReadingList() {
    const list = getReadingList();
    shelf.innerHTML = list.map((book, index) => {
        const coverUrl = book.coverId ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg` : "./images/no-cover.webp";
        return `
        <li>
        <img src="${coverUrl}" alt="Cover of ${book.title}.">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <button type="button" data-index="${index}">Remove</button>
        </li>`;
    }).join("");
}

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

showReadingList();