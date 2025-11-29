// STEP 1: Select elements
const titleInput = document.getElementById("title-input");
const urlInput = document.getElementById("url-input");
const categoryInput = document.getElementById("category-input");
const addBtn = document.getElementById("add-btn");
const bookmarksList = document.getElementById("bookmarks-list");


// STEP 3: Load bookmarks
function loadBookmarks() {
    const data = localStorage.getItem("bookmarks");
    return data ? JSON.parse(data) : [];
}


// STEP 4: Save bookmarks
function saveBookmarks(list) {
    localStorage.setItem("bookmarks", JSON.stringify(list));
}


// STEP 5: Render bookmarks
function renderBookmarks() {
    const list = loadBookmarks();

    bookmarksList.innerHTML = "";

    list.forEach((bm, index) => {
        const item = document.createElement("div");
        item.className = "bookmark-item";

        item.innerHTML = `
            <div class="bookmark-info">
                <p class="bookmark-title">${bm.title}</p>
                <span class="bookmark-category">${bm.category}</span>
            </div>

            <div class="bookmark-actions">
                <button class="open-btn">Open</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        // Open URL
        item.querySelector(".open-btn").addEventListener("click", () => {
            window.open(bm.url, "_blank");
        });

        // Delete bookmark
        item.querySelector(".delete-btn").addEventListener("click", () => {
            list.splice(index, 1);
            saveBookmarks(list);
            renderBookmarks();
        });

        bookmarksList.appendChild(item);
    });
}


// STEP 6: Add Bookmark
addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const category = categoryInput.value.trim();

    if (!title || !url || !category) {
        alert("Please fill all fields!");
        return;
    }

    const newBookmark = { title, url, category };

    const list = loadBookmarks();
    list.push(newBookmark);
    saveBookmarks(list);

    titleInput.value = "";
    urlInput.value = "";
    categoryInput.value = "";

    renderBookmarks();
});


// STEP 7: Load existing bookmarks on start
renderBookmarks();
