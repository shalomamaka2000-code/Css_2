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

const stateSelect = document.getElementById("state");
const bulkDeliveryMessage = document.getElementById("bulkDeliveryMessage");
const deliveryFeeElement = document.getElementById("checkoutDeliveryFee");
const checkoutTotalElement = document.getElementById("checkoutTotal");

async function loadStates() {
    const stateSelect = document.getElementById("state");

    try {
        const response = await fetch(
            "https://countriesnow.space/api/v0.1/countries/states/q?country=Nigeria"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch states");
        }

        const result = await response.json();

        stateSelect.innerHTML =
            '<option value="">Select your state</option>';

        result.data.states.forEach(state => {
            const option = document.createElement("option");

            const stateName = state.name.replace(" State", "");

            option.value = stateName;
            option.textContent = stateName;

            stateSelect.appendChild(option);
        });

    } catch (error) {
        console.error("Error loading states:", error);

        stateSelect.innerHTML =
            '<option value="">Unable to load states. Please try again.</option>';
    }
}

loadStates();
stateSelect.addEventListener("change", function () {
    const trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    const subtotal = trayItems.reduce(
        (total, meal) => total + (meal.price * meal.quantity),
        0
    );

    if (this.value === "Lagos") {
        bulkDeliveryMessage.classList.add("hidden");

        const deliveryFee = calculateDeliveryFee(
            deliveryDistance,
            subtotal
        );

        deliveryFeeElement.textContent =
            deliveryFee === 0
                ? "Free"
                : `₦${deliveryFee.toLocaleString("en-NG")}`;

        checkoutTotalElement.textContent =
            `₦${(subtotal + deliveryFee).toLocaleString("en-NG")}`;

    } else if (this.value === "Other") {
        bulkDeliveryMessage.classList.remove("hidden");

        deliveryFeeElement.textContent = "Unavailable";
        checkoutTotalElement.textContent = "Delivery unavailable";

    } else {
        bulkDeliveryMessage.classList.add("hidden");

        deliveryFeeElement.textContent = "Awaiting address";

        checkoutTotalElement.textContent =
            `₦${subtotal.toLocaleString("en-NG")}`;
    }
});

const checkoutMessage = document.getElementById("checkoutMessage");

function showCheckoutMessage(message, type) {
    checkoutMessage.textContent = message;

    checkoutMessage.classList.remove(
        "hidden",
        "bg-red-100",
        "text-red-700",
        "bg-green-100",
        "text-green-700"
    );

    if (type === "error") {
        checkoutMessage.classList.add(
            "bg-red-100",
            "text-red-700"
        );
    } else {
        checkoutMessage.classList.add(
            "bg-green-100",
            "text-green-700"
        );
    }
}

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const trayItems = JSON.parse(
        localStorage.getItem("trayItems")
    ) || [];

    if (trayItems.length === 0) {
       showCheckoutMessage("Your tray is empty. Please add items before checkout.", "error");
        return;
    }

    if (stateSelect.value !== "Lagos") {
       showCheckoutMessage("Regular delivery is currently available only within Lagos State.", "error");
        return;
    }

    showCheckoutMessage("Checkout details validated successfully!", "success");
});

const deliveryDistance = 12; // Temporary test distance in km
function calculateDeliveryFee(distance, subtotal) {
    // Free delivery for Lagos orders of ₦50,000 or more
    if (subtotal >= 50000) {
        return 0;
    }

    // First 5 km costs ₦1,500
    if (distance <= 5) {
        return 1500;
    }

    // Every additional 5 km adds ₦1,000
    const additionalBands = Math.ceil(distance / 5) - 1;

    return 1500 + (additionalBands * 1000);
}