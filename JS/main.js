import { searchBooks } from "./api.js";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchSection = document.getElementById("searchSection");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) return;

    searchSection.hidden = false;
    searchStatus.textContent = "Loading books...";
    searchResults.innerHTML = "";

    try {
        const books = await searchBooks(query);

        searchStatus.textContent = "";

        if (books.length === 0) {
            searchStatus.textContent = "No books found!";
            return;
        }

        books.forEach(book => {
            const card = document.createElement("article");

            const cover = document.createElement("img");
            cover.src = book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://placehold.co/180x240?text=No+Cover";

            cover.alt = "Book cover";

            const title = document.createElement("h3");
            title.textContent = book.title || "Unknown Title";

            const author = document.createElement("p");
            author.textContent = book.author_name?.join(", ") || "Unknown Author";

            const year = document.createElement("p");
            year.textContent = book.first_publish_year || "Year unavailable";

            card.append(cover, title, author, year);
            searchResults.appendChild(card);
        });

    } catch (error) {
        searchStatus.textContent = "Error loading books. Please try again.";
        console.error(error);
    }
});