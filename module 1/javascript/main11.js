const form = document.getElementById("registrationForm");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const eventError = document.getElementById("eventError");
const successMessage = document.getElementById("successMessage");
form.addEventListener("submit", function(event){
    event.preventDefault();
    nameError.textContent = "";
    emailError.textContent = "";
    eventError.textContent = "";
    successMessage.textContent = "";
    const username = form.elements["username"].value.trim();
    const email = form.elements["email"].value.trim();
    const selectedEvent = form.elements["event"].value;
    let isValid = true;
    if(username === ""){
        nameError.textContent = "Name is required";
        isValid = false;
    }
    if(email === ""){
        emailError.textContent = "Email is required";
        isValid = false;
    }
    if(selectedEvent === ""){
        eventError.textContent = "Please select an event";
        isValid = false;
    }
    if(isValid){
        successMessage.textContent =
        "Registration Successful!";
    }
});