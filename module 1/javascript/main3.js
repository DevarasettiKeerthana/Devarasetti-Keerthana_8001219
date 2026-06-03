const events = [
    {
        name: "Tech Fest",
        date: "2026-06-10",
        seats: 5
    },
    {
        name: "Music Show",
        date: "2025-01-15",
        seats: 10
    },
    {
        name: "Coding Workshop",
        date: "2026-08-20",
        seats: 0
    }
];
const today = new Date("2026-05-28");
events.forEach(event => {
    let eventDate = new Date(event.date);
    if (eventDate > today && event.seats > 0) {
        document.getElementById("eventList").innerHTML +=
            `<p>
                Event: ${event.name} <br>
                Date: ${event.date} <br>
                Seats Available: ${event.seats}
            </p><hr>`;
    } else {
        console.log(`${event.name} is hidden`);
    }
});
function registerUser(event) {
    try {
        if (event.seats <= 0) {
            throw "No seats available";
        }
        event.seats--;
        console.log(`Registration successful for ${event.name}`);
        console.log(`Remaining Seats: ${event.seats}`);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}
registerUser(events[0]);
registerUser(events[2]);