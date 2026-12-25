const registerForm = document.getElementById("registerForm");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const passwordError = document.getElementById("passwordError");

    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (password !== confirmPassword) {
            passwordError.classList.remove("hidden");
            confirmPasswordInput.classList.add("border-red-500");
            return;
        }

        passwordError.classList.add("hidden");
        confirmPasswordInput.classList.remove("border-red-500");

        alert("Registration form validated successfully!");
    });


function togglePasswordVisibility(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);

    button.addEventListener("click", function () {
        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }
    });
}

togglePasswordVisibility("password", "togglePassword");

togglePasswordVisibility("confirmPassword", "toggleConfirmPassword");
