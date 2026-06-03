const events = [];
function addEvent(name, category, seats) {
    events.push({
        name: name,
        category: category,
        seats: seats
    });
}
function registerUser(eventName) {
    let event = events.find(function(e) {
        return e.name === eventName;
    });
    if (event && event.seats > 0) {
        event.seats--;
        console.log("Registered for " + event.name);
        console.log("Remaining Seats: " + event.seats);
    } else {
        console.log("No seats available or event not found");
    }
}
function filterEventsByCategory(callback) {
    return events.filter(callback);
}
function registrationTracker(category) {
    let totalRegistrations = 0;
    return function () {
        totalRegistrations++;
        console.log(
            "Total registrations for " +
            category +
            ": " +
            totalRegistrations
        );
    };
}
addEvent("Tech Fest", "Technology", 5);
addEvent("Music Night", "Entertainment", 3);
addEvent("Coding Workshop", "Technology", 2);
const techRegistration = registrationTracker("Technology");
registerUser("Tech Fest");
techRegistration();
registerUser("Coding Workshop");
techRegistration();
const technologyEvents = filterEventsByCategory(function(event) {
    return event.category === "Technology";
});
technologyEvents.forEach(function(event) {
    document.getElementById("output").innerHTML +=
        "<p>" +
        "Event: " + event.name + "<br>" +
        "Category: " + event.category + "<br>" +
        "Seats Left: " + event.seats +
        "</p><hr>";
});