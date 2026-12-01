// HashmiMart Product Management

let products = JSON.parse(localStorage.getItem("hashmiProducts")) || [];

const productForm = document.getElementById("product-form");
const productsContainer = document.getElementById("products-container");

// Display Products

// Display Products

function showProducts() {

    productsContainer.innerHTML = "";

    if (products.length === 0) {
        productsContainer.innerHTML = "<p>No products added yet.</p>";
        return;
    }

    products.forEach(function(product, index) {

        productsContainer.innerHTML += `
            <div class="managed-product">

                ${product.image ? `
                    <img src="${product.image}" 
                    alt="${product.name}" 
                    style="width:150px; height:150px; object-fit:contain;">
                ` : ""}

                <h3>${product.name}</h3>

                <p>${product.description || ""}</p>

                <p>Price: Rs. ${product.price.toLocaleString("en-PK")}</p>

                <p>Stock: ${product.stock}</p>

                <button onclick="editProduct(${index})">
                    Edit Product
                </button>

                <br><br>

                <input 
                    type="file" 
                    id="product-image-edit-${index}" 
                    accept="image/*" 
                    style="display:none;"
                    onchange="changeProductImage(event, ${index})"
                >

                <button onclick="document.getElementById('product-image-edit-${index}').click()">
                    Change Product Image
                </button>

                <br><br>

                <button onclick="deleteProduct(${index})">
                    Delete Product
                </button>

            </div>
        `;

    });

}
// Change Product Image

function changeProductImage(event, index) {

    const imageFile = event.target.files[0];

    if (!imageFile) {
        return;
    }

    if (imageFile.size > 5 * 1024 * 1024) {
        alert("Please select an image smaller than 5 MB.");
        event.target.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        products[index].image = reader.result;

        localStorage.setItem(
            "hashmiProducts",
            JSON.stringify(products)
        );

        showProducts();

        alert("Product image changed successfully!");

    };

    reader.readAsDataURL(imageFile);

}

// Add Product with Image

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("product-name").value.trim();
    const description = document.getElementById("product-description").value.trim();
    const price = Number(document.getElementById("product-price").value);
    const stock = Number(document.getElementById("product-stock").value);
    const imageFile = document.getElementById("product-image").files[0];

    if (!name || price <= 0 || stock < 0 || !imageFile) {
        alert("Please enter all product details and select an image.");
        return;
    }

    if (imageFile.size > 5 * 1024 * 1024) {
        alert("Please select an image smaller than 5 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        products.push({
            name: name,
            description: description,
            price: price,
            stock: stock,
            image: reader.result
        });

        localStorage.setItem("hashmiProducts", JSON.stringify(products));

        productForm.reset();
        showProducts();

        alert("Product added successfully!");
    };

    reader.readAsDataURL(imageFile);

});

    

// Delete Product

function deleteProduct(index) {

    if (confirm("Are you sure you want to delete this product?")) {

        products.splice(index, 1);

        localStorage.setItem("hashmiProducts", JSON.stringify(products));

        showProducts();

        alert("Product deleted successfully!");

    }

}

// Show Saved Products

showProducts();
// Edit Product

// Edit Product

function editProduct(index) {

    let newName = prompt("Enter New Product Name:", products[index].name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    let newDescription = prompt("Enter New Product Description:", products[index].description);

    if (newDescription === null) {
        return;
    }

    let newPrice = prompt("Enter New Product Price:", products[index].price);

    if (newPrice === null || newPrice.trim() === "") {
        return;
    }

    let newStock = prompt("Enter New Product Stock:", products[index].stock);

    if (newStock === null || newStock.trim() === "") {
        return;
    }

    newPrice = Number(newPrice);
    newStock = Number(newStock);

    if (!Number.isFinite(newPrice) || newPrice <= 0 ||
        !Number.isInteger(newStock) || newStock < 0) {

        alert("Please enter a valid price and stock.");
        return;
    }

    const imageInput = document.createElement("input");

    imageInput.type = "file";
    imageInput.accept = "image/*";

    imageInput.onchange = function() {

        const imageFile = imageInput.files[0];

        if (imageFile && imageFile.size > 5 * 1024 * 1024) {
            alert("Please select an image smaller than 5 MB.");
            return;
        }

        function saveProduct(newImage) {

            products[index].name = newName.trim();
            products[index].description = newDescription.trim();
            products[index].price = newPrice;
            products[index].stock = newStock;

            if (newImage) {
                products[index].image = newImage;
            }

            localStorage.setItem("hashmiProducts", JSON.stringify(products));

            showProducts();

            alert("Product updated successfully!");
        }

        if (imageFile) {

            const reader = new FileReader();

            reader.onload = function() {
                saveProduct(reader.result);
            };

            reader.readAsDataURL(imageFile);

        } else {

            saveProduct(null);

        }

    };

    if (confirm("Do you want to change the product image?")) {

    imageInput.style.display = "none";

    document.body.appendChild(imageInput);

    imageInput.click();

} else {

        imageInput.onchange = null;

        products[index].name = newName.trim();
        products[index].description = newDescription.trim();
        products[index].price = newPrice;
        products[index].stock = newStock;

        localStorage.setItem("hashmiProducts", JSON.stringify(products));

        showProducts();

        alert("Product updated successfully!");

    }

}