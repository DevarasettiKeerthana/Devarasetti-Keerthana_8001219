const events = [];
events.push({
    name: "Baking",
    category: "Workshop"
});
events.push({
    name: "Guitar Night",
    category: "Music"
});
events.push({
    name: "Dance Show",
    category: "Music"
});
events.push({
    name: "Painting",
    category: "Workshop"
});
const musicEvents = events.filter(function(event) {
    return event.category === "Music";
});
const formattedCards = events.map(function(event) {
    return event.category + " on " + event.name;
});
document.getElementById("output").innerHTML +=
    "<h3>Music Events</h3>";
musicEvents.forEach(function(event) {
    document.getElementById("output").innerHTML +=
        event.name + "<br>";
});
document.getElementById("output").innerHTML +=
    "<br><h3>Formatted Event Cards</h3>";
formattedCards.forEach(function(card) {
    document.getElementById("output").innerHTML +=
        card + "<br>";
});