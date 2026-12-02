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
// Checkout System - WhatsApp Orders

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const city = document.getElementById("customer-city").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const orderNumber = "HM" + Date.now();

    const itemsText = cart.map(function(item) {
        return "- " + item.name + " — Rs. " +
            item.price.toLocaleString("en-PK");
    }).join("\n");

    const message =
        "HashmiMart Order\n\n" +
        "Order Number: " + orderNumber + "\n\n" +
        "Products:\n" + itemsText + "\n\n" +
        "Total: Rs. " + total.toLocaleString("en-PK") + "\n" +
        "Payment: Cash on Delivery\n\n" +
        "Customer Name: " + name + "\n" +
        "Customer Phone: " + phone + "\n" +
        "City: " + city + "\n" +
        "Delivery Address: " + address;

    // Apna WhatsApp number yahan add karein:
    // Pakistan number ka format: 92 ke baad number, bina + ya spaces
    const yourWhatsAppNumber = "923434819104";

    const whatsappURL =
        "https://wa.me/" + yourWhatsAppNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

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
