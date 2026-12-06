export function getReadingList() {
    return JSON.parse(localStorage.getItem("readingList")) || [];
}

export function saveReadingList(list) {
    localStorage.setItem("readingList", JSON.stringify(list));
}