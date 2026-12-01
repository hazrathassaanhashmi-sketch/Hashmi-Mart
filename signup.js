document.getElementById("signup-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Congratulations " + name + "! Your demo account is created.");

    window.location.href = "login.html";

});