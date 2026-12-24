const greetingForm = document.getElementById("greetingForm");
const nameInput = document.getElementById("nameInput");
const greetingMessage = document.getElementById("greetingMessage");

greetingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
        return;
    }

    const hour = new Date().getHours();

    let greeting;
    let timeClass;

    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning";
        timeClass = "morning";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon";
        timeClass = "afternoon";
    } else if (hour >= 17 && hour < 21) {
        greeting = "Good Evening";
        timeClass = "evening";
    } else {
        greeting = "Good Night";
        timeClass = "night";
    }

    greetingMessage.textContent = `${greeting}, ${name}!`;

    // Remove previous background class
    document.body.classList.remove(
        "morning",
        "afternoon",
        "evening",
        "night"
    );

    // Apply the new background class
    document.body.classList.add(timeClass);
});