const addToTrayButtons = document.querySelectorAll(".add-to-tray");

addToTrayButtons.forEach(button => {
    button.addEventListener("click", function () {

        const meal = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image,
            quantity: 1
        };

        let trayItems = JSON.parse(
            localStorage.getItem("trayItems")
        ) || [];

        const existingMeal = trayItems.find(
            item => item.id === meal.id
        );

        if (existingMeal) {
            existingMeal.quantity++;
        } else {
            trayItems.push(meal);
        }

        localStorage.setItem(
            "trayItems",
            JSON.stringify(trayItems)
        );

        alert(`${meal.name} added to your tray!`);
    });
});