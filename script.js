let cart = JSON.parse(localStorage.getItem("hashmiCart")) || [];

const buttons = document.querySelectorAll(".product-card button");

buttons.forEach((button) => {

    button.addEventListener("click", function () {

        const productCard = button.parentElement;

        const productName = productCard.querySelector("h3").innerText;

        const productPrice = Number(
            productCard.querySelector(".price").innerText.replace(/[^0-9]/g, "")
        );

        cart.push({
            name: productName,
            price: productPrice
        });

        updateCart();

        alert(productName + " added to your cart!");
    });

});

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>Rs. ${item.price.toLocaleString("en-PK")}</span>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cartCount.innerText = cart.length;

    cartTotal.innerText = total.toLocaleString("en-PK");
    localStorage.setItem("hashmiCart", JSON.stringify(cart));

}

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}

document.getElementById("clear-cart").addEventListener("click", function () {

    cart = [];

    updateCart();

});
// Checkout System

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const city = document.getElementById("customer-city").value;
    const address = document.getElementById("customer-address").value;

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // Save order summary
    let orders = JSON.parse(localStorage.getItem("hashmiOrders")) || [];

    const newOrder = {
        orderNumber: "HM" + Date.now(),
        items: [...cart],
        total: total,
        date: new Date().toLocaleDateString(),
        status: "Order Placed"
    };

    orders.push(newOrder);

    localStorage.setItem("hashmiOrders", JSON.stringify(orders));

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your order has been placed.\n" +
        "Mobile: " + phone + "\n" +
        "City: " + city + "\n" +
        "Address: " + address + "\n" +
        "Total: Rs. " + total.toLocaleString("en-PK") + "\n" +
        "Payment: Cash on Delivery"
    );

    cart = [];
    updateCart();
    

    document.getElementById("checkout-form").reset();

});// Display Admin Products on Homepage

const adminProductsContainer = document.getElementById("admin-products-container");

function showAdminProducts() {

    if (!adminProductsContainer) return;

    const adminProducts = JSON.parse(localStorage.getItem("hashmiProducts")) || [];

    adminProductsContainer.innerHTML = "";

    adminProducts.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "Rs. " + product.price.toLocaleString("en-PK");

        const stock = document.createElement("p");
        stock.textContent = product.stock > 0
            ? "In Stock: " + product.stock
            : "Out of Stock";

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.disabled = product.stock <= 0;

        button.addEventListener("click", function() {

    cart.push({
        name: product.name,
        price: Number(product.price)
    });

    updateCart();

    alert(product.name + " added to your cart!");

});

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(stock);
        card.appendChild(button);

        adminProductsContainer.appendChild(card);

    });
}

showAdminProducts();
// HashmiMart Product Search

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");

function searchProducts() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const productCards = document.querySelectorAll(
        ".product-container .product-card"
    );

    let found = false;

    productCards.forEach(function(card) {

        const productName = card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    if (!found && searchValue !== "") {
        alert("Product not found!");
    }

}

searchButton.addEventListener("click", searchProducts);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchProducts();
    }

});