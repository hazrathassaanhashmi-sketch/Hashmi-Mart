// HashmiMart Admin Dashboard

// Hide dashboard until admin authentication is verified
document.body.style.visibility = "hidden";

const ADMIN_UID = "b6144100-d740-4fa8-8b95-dd77d0f463a8";

// Verify Admin Login
async function verifyAdmin() {

    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user || data.user.id !== ADMIN_UID) {

        await supabaseClient.auth.signOut();

        window.location.replace("admin-login.html");

        return false;
    }

    document.body.style.visibility = "visible";

    return true;
}


// Start Dashboard Only After Admin Verification
async function startAdminDashboard() {

    const isAdmin = await verifyAdmin();

    if (!isAdmin) return;

    // Get Reviews
    let reviews = JSON.parse(localStorage.getItem("hashmiReviews")) || [];

    // Get Products
    let products = JSON.parse(localStorage.getItem("hashmiProducts")) || [];

    // Dashboard Elements
    const totalOrdersElement = document.getElementById("total-orders");
    const totalProductsElement = document.getElementById("total-products");
    const totalReviewsElement = document.getElementById("total-reviews");

    const ordersContainer = document.getElementById("admin-orders-container");
    const lowStockContainer = document.getElementById("low-stock-container");

    // Total Products
    totalProductsElement.textContent = products.length;

    // Total Reviews
    totalReviewsElement.textContent = reviews.length;


    // Safe HTML Text
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function(char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }


    // Fetch Orders From Supabase
    async function loadAdminOrders() {

        ordersContainer.innerHTML = "<p>Loading orders...</p>";

        try {

            const { data, error } = await supabaseClient
                .from("orders")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;

            totalOrdersElement.textContent = data.length;

            if (data.length === 0) {
                ordersContainer.innerHTML = "<p>No orders found.</p>";
                return;
            }

            let tableHTML = `
                <div style="overflow-x:auto;">
                <table border="1" cellpadding="10"
                cellspacing="0" width="100%">

                    <tr>
                        <th>Order ID</th>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Total Price</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Update Status</th>
                    </tr>
            `;

            data.forEach(function(order) {

                const status = order.order_status || "Order Placed";

                const date = order.created_at
                    ? new Date(order.created_at).toLocaleString("en-PK")
                    : "N/A";

                tableHTML += `
                    <tr>
                        <td>${escapeHTML(order.id)}</td>
                        <td>${escapeHTML(order.customer_name)}</td>
                        <td>${escapeHTML(order.customer_phone)}</td>
                        <td>${escapeHTML(order.product_name)}</td>
                        <td>${escapeHTML(order.quantity)}</td>
                        <td>Rs. ${Number(order.total_price || 0).toLocaleString("en-PK")}</td>
                        <td>${escapeHTML(order.delivery_address)}</td>
                        <td>${escapeHTML(order.city)}</td>
                        <td>${escapeHTML(date)}</td>
                        <td>${escapeHTML(status)}</td>

                        <td>
                            <select onchange="updateOrderStatus('${escapeHTML(order.id)}', this.value)">
                                <option value="Order Placed" ${status === "Order Placed" ? "selected" : ""}>Order Placed</option>
                                <option value="Confirmed" ${status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                                <option value="Delivered" ${status === "Delivered" ? "selected" : ""}>Delivered</option>
                                <option value="Cancelled" ${status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                            </select>
                        </td>
                    </tr>
                `;

            });

            tableHTML += "</table></div>";

            ordersContainer.innerHTML = tableHTML;

        }

        catch (error) {

            console.error("Orders Loading Error:", error);

            ordersContainer.innerHTML =
                "<p style='color:red;'>Orders could not be loaded. Check Console for errors.</p>";
        }
    }


    // Update Order Status
    async function updateOrderStatus(orderId, newStatus) {

        try {

            const { error } = await supabaseClient
                .from("orders")
                .update({ order_status: newStatus })
                .eq("id", orderId);

            if (error) throw error;

            alert("Order status updated successfully!");

            loadAdminOrders();

        }

        catch (error) {

            console.error("Status Update Error:", error);

            alert("Status update failed. Please check Console.");
        }
    }

    window.updateOrderStatus = updateOrderStatus;


    // Low Stock Alert System
    function showLowStockProducts() {

        const lowStockProducts = products.filter(function(product) {
            return Number(product.stock) <= 5;
        });

        if (lowStockProducts.length === 0) {

            lowStockContainer.innerHTML =
                "<p>All products are sufficiently stocked!</p>";

            return;
        }

        lowStockContainer.innerHTML = "";

        lowStockProducts.forEach(function(product) {

            if (Number(product.stock) === 0) {

                lowStockContainer.innerHTML += `
                    <p style="color:red;">
                        🔴 ${escapeHTML(product.name)} - Out of Stock!
                    </p>
                `;

            } else {

                lowStockContainer.innerHTML += `
                    <p style="color:orange;">
                        🟡 ${escapeHTML(product.name)} - Only
                        ${escapeHTML(product.stock)} left!
                    </p>
                `;
            }
        });
    }


    // Start Dashboard
    loadAdminOrders();
    showLowStockProducts();

}


// Run Dashboard
startAdminDashboard();
