const memoryPage = {
    tag: "div",
    attrs: { class: "container" },
    children: [
        {
            tag: "h1",
            attrs: { class: "title" },
            children: ["🧠 Memory Match Game"]
        },
        {
            tag: "p",
            attrs: { class: "stats" },
            children: [
                "Moves: ",
                {
                    tag: "span",
                    attrs: { id: "moves" },
                    children: ["0"]
                },
                " | Time: ",
                {
                    tag: "span",
                    attrs: { id: "time" },
                    children: ["0s"]
                }
            ]
        },
        {
            tag: "div",
            attrs: { id: "game-board", class: "game-board" },
            children: []
        },
        {
            tag: "button",
            attrs: { id: "restart-btn" },
            children: ["🔁 Restart Game"]
        }
    ]
};
