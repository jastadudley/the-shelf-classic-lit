// Uses local storage to save and fetch a reading list
// Saves noew books to local storage in a JSON string
export function getReadingList() {
    return JSON.parse(localStorage.getItem("readingList")) || []; // Error handling; empty list if nothing previously saved
}

export function saveReadingList(list) {
    localStorage.setItem("readingList", JSON.stringify(list));
}