const eventsContainer = document.getElementById("eventsContainer");
const events = [
    {
        id: 1,
        name: "Music Concert",
        category: "Music",
        date: "2026-05-30"
    },
    {
        id: 2,
        name: "Tech Seminar",
        category: "Technology",
        date: "2026-06-02"
    },
    {
        id: 3,
        name: "Dance Show",
        category: "Dance",
        date: "2026-06-05"
    },
    {
        id: 4,
        name: "Music Festival",
        category: "Music",
        date: "2026-06-10"
    }
];
function displayEvents(eventList = []) {
    eventsContainer.innerHTML = "";
    eventList.forEach(event => {
        const { name, category, date } = event;
        const card = document.createElement("div");
        card.className = "eventCard";
        card.innerHTML = `
            <h3>${name}</h3>
            <p>Category: ${category}</p>
            <p>Date: ${date}</p>
        `;
        eventsContainer.appendChild(card);
    });
}
displayEvents(events);
function filterEvents() {
    const clonedEvents = [...events];
    const musicEvents = clonedEvents.filter(event => event.category === "Music");
    displayEvents(musicEvents);
}