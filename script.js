// ===============================
// FreshBite JavaScript
// ===============================


// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("freshBiteCart")) || [];




// ===============================
// SAVE CART
// ===============================

function saveCart() {
    localStorage.setItem("freshBiteCart", JSON.stringify(cart));
}


// ===============================
// UPDATE CART ICON
// ===============================

function updateCart() {

    const cartLink = document.querySelector(
        'a[href="shoppingcart.html"]'
    );

    if (cartLink) {

        if (cart.length > 0) {
            cartLink.innerHTML = "🛒 " + cart.length;
        } else {
            cartLink.innerHTML = "🛒";
        }

    }
}



// ===============================
// ADD TO CART
// ===============================

// ===============================
// ADD TO CART
// ===============================

const cartButtons = document.querySelectorAll(".dish button");

cartButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const dish = this.closest(".dish");

        // Dish Name
        const name = dish.querySelector(".dish-info h3").textContent;

        // Price
        const priceText = dish.querySelectorAll(".dish-info h3")[1].textContent;
        const price = parseInt(priceText.replace("₹", ""));

        // EXACT IMAGE FROM INDEX.HTML
        const image = dish.querySelector("img").getAttribute("src");

        // Add complete item to cart
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

        // Save cart
        saveCart();

        // Update cart number
        updateCart();

        // Button change
        this.textContent = "✓ Added";
        this.style.backgroundColor = "#28a745";

        alert(name + " added to cart! 🛒");

        setTimeout(() => {

            this.textContent = "🛒 Add to Cart →";
            this.style.backgroundColor = "";

        }, 1500);

    });

});
// ===============================
// LOGIN
// ===============================

const loginButton = document.querySelector(
    'a[href="login.html"]'
);

if (loginButton) {

    loginButton.addEventListener("click", function () {

        alert("Welcome to FreshBite! 🍔");

    });

}


// ===============================
// NAVIGATION LINKS
// ===============================

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", function () {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===============================
// CART CLICK
// ===============================

const cartLink = document.querySelector(
    'a[href="shoppingcart.html"]'
);

if (cartLink) {

    cartLink.addEventListener("click", function (event) {

        if (cart.length === 0) {

            event.preventDefault();

            alert("Your cart is empty! 🛒");

        }

    });

}


// ===============================
// PAGE LOAD
// ===============================

window.addEventListener("load", function () {

    updateCart();

    console.log(
        "FreshBite website loaded successfully!"
    );

});