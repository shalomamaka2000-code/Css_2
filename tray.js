 const trayItemsContainer = document.getElementById("trayItems");

    function displayTrayItems() {
        const trayItems = JSON.parse(
            localStorage.getItem("trayItems")
        ) || [];

        if (trayItems.length === 0) {
            trayItemsContainer.innerHTML = `
                <p class="text-gray-500 text-center py-10">
                    Your tray is currently empty.
                </p>
            `;
            return;
        }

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

                    <p class="text-gray-500 text-sm">
                        Quantity: ${meal.quantity}
                    </p>
                </div>

                <p class="font-semibold">
                    ₦${(meal.price * meal.quantity).toLocaleString("en-NG")}
                </p>
            </div>
        `).join("");
    }

    displayTrayItems();