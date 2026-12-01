// HashmiMart Admin Dashboard

// Get Orders
let orders = JSON.parse(localStorage.getItem("hashmiOrders")) || [];

// Get Reviews
let reviews = JSON.parse(localStorage.getItem("hashmiReviews")) || [];

// Total Orders
document.getElementById("total-orders").textContent = orders.length;

// Total Products
let products = JSON.parse(localStorage.getItem("hashmiProducts")) || [];
document.getElementById("total-products").textContent = products.length;

// Total Reviews
document.getElementById("total-reviews").textContent = reviews.length;
// Display All Customer Orders

const ordersContainer = document.getElementById("admin-orders-container");

function showAdminOrders() {

    if (orders.length === 0) {
        ordersContainer.innerHTML = "<p>No orders found.</p>";
        return;
    }

    let tableHTML = `
        <table border="1" cellpadding="12" cellspacing="0" width="100%">

            <tr>
                <th>Order Number</th>
                <th>Products</th>
                <th>Total Price</th>
                <th>Date</th>
                <th>Status</th>
            </tr>
    `;

    orders.forEach(function(order) {

        tableHTML += `
            <tr>
                <td>${order.orderNumber}</td>

                <td>
                    ${order.items.map(item => item.name).join(", ")}
                </td>

                <td>Rs. ${order.total.toLocaleString("en-PK")}</td>

                <td>${order.date}</td>

                <td>${order.status}</td>
            </tr>
        `;

    });

    tableHTML += "</table>";

    ordersContainer.innerHTML = tableHTML;

}

showAdminOrders();
// Low Stock Alert System

const lowStockContainer = document.getElementById("low-stock-container");

function showLowStockProducts() {

    const lowStockProducts = products.filter(function(product) {
        return product.stock <= 5;
    });

    if (lowStockProducts.length === 0) {
        lowStockContainer.innerHTML = "<p>All products are sufficiently stocked!</p>";
        return;
    }

    lowStockContainer.innerHTML = "";

    lowStockProducts.forEach(function(product) {

        if (product.stock === 0) {

            lowStockContainer.innerHTML += `
                <p style="color:red;">
                    🔴 ${product.name} - Out of Stock!
                </p>
            `;

        } else {

            lowStockContainer.innerHTML += `
                <p style="color:orange;">
                    🟡 ${product.name} - Only ${product.stock} left!
                </p>
            `;

        }

    });

}

showLowStockProducts();