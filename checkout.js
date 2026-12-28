    const checkoutItems = document.getElementById("checkoutItems");

    function displayCheckoutItems() {
        const trayItems = JSON.parse(
            localStorage.getItem("trayItems")
        ) || [];

        const subtotal = trayItems.reduce(
    (total, meal) => total + (meal.price * meal.quantity),
    0
);

document.getElementById("checkoutSubtotal").textContent =
    `₦${subtotal.toLocaleString("en-NG")}`;

document.getElementById("checkoutTotal").textContent =
    `₦${subtotal.toLocaleString("en-NG")}`;
    
        if (trayItems.length === 0) {
            checkoutItems.innerHTML = `
                <p class="text-gray-500 text-sm">
                    Your tray is empty. 
                    <a href="index.html" class="text-orange-600 underline">
                        Browse our menu
                    </a>
                </p>
            `;
            return;
        }

        checkoutItems.innerHTML = trayItems.map(meal => `
            <div class="flex justify-between items-center gap-3">
                <div>
                    <p class="font-medium">${meal.name}</p>
                    <p class="text-sm text-gray-500">
                        ${meal.quantity} × ₦${meal.price.toLocaleString("en-NG")}
                    </p>
                </div>

                <p class="font-semibold">
                    ₦${(meal.price * meal.quantity).toLocaleString("en-NG")}
                </p>
            </div>
        `).join("");
    }

    displayCheckoutItems();