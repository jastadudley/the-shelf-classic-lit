export async function searchBooks(term){
    try{
        const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(term)}&limit=10`);
        if(!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data.docs;
    } catch (error) {
        console.error("There was a problem fetching the books:", error);
    }
}