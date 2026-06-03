const loader = document.getElementById("loader");
const eventsContainer = document.getElementById("eventsContainer");
loader.style.display = "block";
fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
.then(function(response){
    return response.json();
})
.then(function(data){
    loader.style.display = "none";
    data.forEach(function(event){
        const card = document.createElement("div");
        card.className = "eventCard";
        card.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.body}</p>
        `;
        eventsContainer.appendChild(card);
    });
})
.catch(function(error){
    loader.style.display = "none";
    eventsContainer.innerHTML = "<h3>Failed to load events</h3>";
    console.log(error);
});