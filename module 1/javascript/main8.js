const events = [
    {
        name: "Music Night",
        category: "Music",
        seats: 5
    },
    {
        name: "Coding Workshop",
        category: "Workshop",
        seats: 3
    },
    {
        name: "Dance Show",
        category: "Music",
        seats: 4
    }
];
const container = document.getElementById("eventContainer");
function displayEvents(eventList) {
    container.innerHTML = "";
    eventList.forEach(function(event) {
        const card = document.createElement("div");
        card.classList.add("card");
        const title = document.createElement("h3");
        title.textContent = event.name;
        const category = document.createElement("p");
        category.textContent =
            "Category: " + event.category;
        const seats = document.createElement("p");
        seats.textContent =
            "Available Seats: " + event.seats;
        const button = document.createElement("button");
        button.textContent = "Register";
        button.onclick = function() {
            if (event.seats > 0) {
                event.seats--;
                seats.textContent =
                    "Available Seats: " + event.seats;
            } else {
                alert("No seats available");
            }
        };
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(seats);
        card.appendChild(button);
        container.appendChild(card);
    });
}
displayEvents(events);
document.getElementById("categoryFilter").onchange =
function() {
    const selectedCategory = this.value;
    if (selectedCategory === "All") {
        displayEvents(events);
    } else {
        const filteredEvents = events.filter(function(event) {
            return event.category === selectedCategory;
        });
        displayEvents(filteredEvents);
    }
};
document.getElementById("searchBox").onkeydown =
function() {
    const searchText =
        this.value.toLowerCase();
    const searchedEvents = events.filter(function(event) {
        return event.name
            .toLowerCase()
            .includes(searchText);
    });
    displayEvents(searchedEvents);
};