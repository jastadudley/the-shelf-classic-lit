//gets intro section of a book's wikipedia page.
//returns 'undefined' if the book has no page.
export async function getWikiSummary(title){
    try{ //error handling
        const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(title)}&format=json&formatversion=2&origin=*`);
        if (!response.ok) {
            throw new Error(`WIKI error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data.query.pages[0].extract;
    } catch (error) {//error handling
        consol.error("There was a problem fetching the summary:", error);
    }
}
