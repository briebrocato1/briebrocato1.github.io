const demoForm = document.getElementById("demo-form");
const formStatus = document.getElementById("form-status");

if (demoForm && formStatus) {
    demoForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent =
            "Success! You completed the demonstration form. " +
            "No information was submitted or stored.";

        demoForm.reset();
    });
}