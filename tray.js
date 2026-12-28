const trayItemsContainer = document.getElementById("trayItems");
const checkoutButton = document.getElementById("checkoutButton");

function displayTrayItems() {
    const trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];
    checkoutButton.disabled = trayItems.length === 0;
    checkoutButton.classList.toggle(
    "opacity-50",
    checkoutButton.disabled
);

checkoutButton.classList.toggle(
    "cursor-not-allowed",
    checkoutButton.disabled
);

    if (trayItems.length === 0) {
        trayItemsContainer.innerHTML = `
            <p class="text-gray-500 text-center py-10">
                Your tray is currently empty.
            </p>
        `;
    } else {
        trayItemsContainer.innerHTML = trayItems.map(meal => `
            <div class="flex items-center gap-4 border-b border-gray-200 pb-5">
                <img
                    src="${meal.image}"
                    alt="${meal.name}"
                    class="w-20 h-20 object-cover rounded-lg"
                >

                <div class="flex-1">
                    <h3 class="font-semibold text-gray-900">
                        ${meal.name}
                    </h3>

                    <p class="text-orange-600 font-medium">
                        ₦${meal.price.toLocaleString("en-NG")}
                    </p>

                    <div class="flex items-center gap-3 mt-3">
                        <button
                            onclick="decreaseQuantity('${meal.id}')"
                            class="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 text-xl font-semibold hover:bg-orange-100 hover:border-orange-500 hover:text-orange-600 transition-colors">
                            −
                        </button>

                        <span class="font-semibold text-gray-800 min-w-5 text-center">
                            ${meal.quantity}
                        </span>

                        <button
                            onclick="increaseQuantity('${meal.id}')"
                            class="w-9 h-9 flex items-center justify-center rounded-full bg-orange-600 text-white text-xl font-semibold hover:bg-orange-700 transition-colors">
                            +
                        </button>
                    </div>

                    <button
                        onclick="removeMeal('${meal.id}')"
                        class="text-red-500 text-sm hover:text-red-700 mt-2">
                        Remove
                    </button>
                </div>

                <p class="font-semibold">
                    ₦${(meal.price * meal.quantity).toLocaleString("en-NG")}
                </p>
            </div>
        `).join("");
    }

    // Update the order summary whenever the tray changes
    calculateOrderSummary();
}

function removeMeal(mealId) {
    let trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    trayItems = trayItems.filter(
        meal => meal.id !== mealId
    );

    localStorage.setItem(
        "trayItems",
        JSON.stringify(trayItems)
    );

    displayTrayItems();
}

function increaseQuantity(mealId) {
    updateQuantity(mealId, 1);
}

function decreaseQuantity(mealId) {
    updateQuantity(mealId, -1);
}

function updateQuantity(mealId, change) {
    let trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    const meal = trayItems.find(
        item => item.id === mealId
    );

    if (meal) {
        meal.quantity = Math.max(1, meal.quantity + change);
    }

    localStorage.setItem(
        "trayItems",
        JSON.stringify(trayItems)
    );

    displayTrayItems();
}

function calculateOrderSummary() {
    const trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    const subtotal = trayItems.reduce(
        (total, meal) => total + (meal.price * meal.quantity),
        0
    );

    document.getElementById("subtotal").textContent =
        `₦${subtotal.toLocaleString("en-NG")}`;

    // Delivery eligibility will be confirmed at checkout
    document.getElementById("deliveryFee").textContent =
        "Awaiting address";

    document.getElementById("deliveryMessage").textContent =
        "Enter your delivery address at checkout to calculate delivery.";

    document.getElementById("total").textContent =
        `₦${subtotal.toLocaleString("en-NG")}`;
}

checkoutButton.addEventListener("click", function () {
    const trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    if (trayItems.length === 0) {
        return;
    }

    window.location.href = "checkout.html";
});
displayTrayItems();
