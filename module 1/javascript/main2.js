const eventName = "Tech Fest 2026";
const eventDate = "10 June 2026";
let availableSeats = 50;
document.getElementById("eventInfo").innerHTML =
    `Event Name: ${eventName} <br> Event Date: ${eventDate}`;
document.getElementById("seatInfo").innerHTML =
    `Available Seats: ${availableSeats}`;
availableSeats--;
console.log("Seat booked successfully");
console.log(`Remaining Seats: ${availableSeats}`);