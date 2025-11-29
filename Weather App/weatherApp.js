const weatherPage = {
    tag: "div",
    attrs: {},
    children: [
        { tag: "h1", attrs: { class: "title" }, children: ["🌦️ Weather Finder"] },
        {
            tag: "div", attrs: { class: "search-box" }, children: [
                { tag: "input", attrs: { id: "city-input", placeholder: "Enter city name..." } },
                { tag: "button", attrs: { id: "search-btn" }, children: ["Search"] }
            ]
        },
        {
            tag: "div", attrs: { id: "weather-result", class: "weather-card hidden" }, children: [
                { tag: "h2", attrs: { id: "city-name" } },
                { tag: "p", attrs: { id: "temp" } },
                { tag: "p", attrs: { id: "windspeed" } }
            ]
        },
        { tag: "div", attrs: { id: "toast-container" } }
    ]
};
