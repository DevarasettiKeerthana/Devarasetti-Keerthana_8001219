function Event(name, category, seats) {
    this.name = name;
    this.category = category;
    this.seats = seats;
}
Event.prototype.checkAvailability = function () {
    if (this.seats > 0) {
        return "Seats Available";
    } else {
        return "No Seats Available";
    }
};
const event1 = new Event("Tech Fest", "Technology", 5);
document.getElementById("output").innerHTML +=
    "<h3>Event Details</h3>";
document.getElementById("output").innerHTML +=
    "Availability: " + event1.checkAvailability() + "<br><br>";
Object.entries(event1).forEach(function(entry) {
    document.getElementById("output").innerHTML +=
        entry[0] + " : " + entry[1] + "<br>";
});