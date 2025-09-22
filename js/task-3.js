const input = document.querySelector("#name-input");
const span = document.querySelector("#name-output");

input.addEventListener("input", changeName);

function changeName(event) {
    const trimmed = event.target.value.trim();
    if (trimmed === "") {
        span.textContent = "Anonymous";
    } else {
        span.textContent = trimmed;
    }
}