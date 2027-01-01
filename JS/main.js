import { searchBooks } from "./api.js";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchSection = document.getElementById("searchSection");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");
const trendingSection = document.getElementById("trendingSection");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) return;

    searchSection.hidden = false;
    trendingSection.hidden = true;
    searchStatus.innerHTML = `
        <div class="loading-container">
            <div class="spinner"></div>
            <p>Searching books...</p>
        </div>
    `;

    searchResults.innerHTML = "";

    try {
        const books = await searchBooks(query);

        searchStatus.innerHTML = "";

        if (books.length === 0) {
            searchStatus.innerHTML = `
                <div class="empty-state">
                    <h3>No Books Found</h3>
                    <p>Try another title or author.</p>
                </div>
            `;
            return;
        }

        books.forEach(book => {
            const card = document.createElement("article");
            card.className = "api-book-card";

            const cover = document.createElement("img");

            cover.src = book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://placehold.co/180x240?text=No+Cover";

            cover.alt = `${book.title || "Book"} cover`;

            const title = document.createElement("h3");
            title.textContent = book.title || "Unknown Title";

            const author = document.createElement("p");
            author.textContent =
                book.author_name?.join(", ") || "Unknown Author";

            const year = document.createElement("p");
            year.textContent =
                book.first_publish_year || "Year unavailable";

            const detailsLink = document.createElement("a");

const workId = book.key.split("/").pop();

detailsLink.href = `book.html?id=${encodeURIComponent(workId)}`;

detailsLink.append(cover, title, author, year);

card.appendChild(detailsLink);

searchResults.appendChild(card);
            
        });

    } catch (error) {
        console.error("Search Error:", error);

        searchStatus.innerHTML = `
            <div class="error-state">
                <h3>Something went wrong!</h3>
                <p>Unable to load books. Please try again.</p>
            </div>
        `;
    }
});
searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        trendingSection.hidden = false;
        searchSection.hidden = true;
        searchResults.innerHTML = "";
        searchStatus.innerHTML = "";
    }
});