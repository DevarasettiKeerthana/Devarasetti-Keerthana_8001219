const events = [
    {
        name: "Music Night",
        seats: 5
    },
    {
        name: "Coding Workshop",
        seats: 3
    }
];
const container = document.querySelector("#eventContainer");
events.forEach(function(event) {
    const card = document.createElement("div");
    card.classList.add("card");
    const title = document.createElement("h3");
    title.textContent = event.name;
    const seatText = document.createElement("p");
    seatText.textContent = "Available Seats: " + event.seats;
    const registerBtn = document.createElement("button");
    registerBtn.textContent = "Register";
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    registerBtn.onclick = function() {
        if (event.seats > 0) {
            event.seats--;
            seatText.textContent =
                "Available Seats: " + event.seats;
        } else {
            alert("No seats available");
        }
    };
    cancelBtn.onclick = function() {
        event.seats++;
        seatText.textContent =
            "Available Seats: " + event.seats;
    };
    card.appendChild(title);
    card.appendChild(seatText);
    card.appendChild(registerBtn);
    card.appendChild(cancelBtn);
    container.appendChild(card);
});