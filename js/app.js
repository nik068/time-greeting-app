const greetingForm = document.getElementById("greetingForm");

const nameInput = document.getElementById("nameInput");

const greetingMessage = document.getElementById("greetingMessage");


greetingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    const currentHour = new Date().getHours();

    let greeting;

    if (currentHour >= 5 && currentHour < 12) {
        greeting = "Good Morning";
    }
    else if (currentHour >= 12 && currentHour < 17) {
        greeting = "Good Afternoon";
    }
    else if (currentHour >= 17 && currentHour < 21) {
        greeting = "Good Evening";
    }
    else {
        greeting = "Good Night";
    }

    greetingMessage.textContent = `${greeting}, ${name}!`;

});
