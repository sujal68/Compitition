const bookmarkPage = {
    tag: "div",
    attrs: {},
    children: [

        // Title
        {
            tag: "h1",
            attrs: { class: "title" },
            children: ["🔖 Bookmark Organizer"]
        },

        // Form Container
        {
            tag: "div",
            attrs: { class: "form-container" },
            children: [
                {
                    tag: "input",
                    attrs: {
                        type: "text",
                        id: "title-input",
                        placeholder: "Website Title"
                    }
                },
                {
                    tag: "input",
                    attrs: {
                        type: "text",
                        id: "url-input",
                        placeholder: "Website URL"
                    }
                },
                {
                    tag: "input",
                    attrs: {
                        type: "text",
                        id: "category-input",
                        placeholder: "Category (e.g., Study, Fun)"
                    }
                },
                {
                    tag: "button",
                    attrs: { id: "add-btn" },
                    children: ["Add Bookmark"]
                }
            ]
        },

        // Sub Title
        {
            tag: "h2",
            attrs: { class: "sub-title" },
            children: ["Your Bookmarks"]
        },

        // Bookmark List
        {
            tag: "div",
            attrs: { id: "bookmarks-list", class: "bookmarks" },
            children: []
        }
    ]
};
