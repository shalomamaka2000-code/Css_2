 const passwordInput = document.getElementById("password");
        const togglePassword = document.getElementById("togglePassword");
        const signIn = document.getElementById("signIn")

        togglePassword.addEventListener("click", function () {
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                togglePassword.textContent = "Hide";
            } else {
                passwordInput.type = "password";
                togglePassword.textContent = "Show";
            }
        });
        signIn.addEventListener("click", function () {
            window.location.href = "index.html";
        });