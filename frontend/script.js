// PriceWise - Product data from MySQL
let products = [];

// Load products from FastAPI
async function loadProducts() {
    const container = document.getElementById("productContainer");

    try {
        const response = await fetch("http://127.0.0.1:8000/products");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const data = await response.json();
        products = data.products || [];

        displayProducts(products);

    } catch (error) {
        console.error("Error loading products:", error);

        container.innerHTML =
            "<p>Unable to load products. Please check the backend server.</p>";
    }
}

// Display products
function displayProducts(productList) {
    const container = document.getElementById("productContainer");
    const noResults = document.getElementById("noResults");

    container.innerHTML = "";

    if (productList.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    productList.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>

            <p class="product-category">
                ${product.category || "General"}
            </p>

            <p>${product.description || "No description available."}</p>

            <div class="price-list">
                <p>Retailer prices will be available soon.</p>
            </div>

            <div class="lowest-price">
                Price comparison coming soon!
            </div>

            <button onclick="compareProduct(${product.id})">
                View Product
            </button>
        `;

        container.appendChild(card);
    });
}

// Search products
function searchProducts() {
    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const filteredProducts = products.filter(product =>
        (product.name || "").toLowerCase().includes(searchText) ||
        (product.category || "").toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);

    document.getElementById("deals").scrollIntoView({
        behavior: "smooth"
    });
}

// Filter products by category
function filterCategory(category) {
    const filteredProducts = products.filter(product =>
        (product.category || "").toLowerCase() === category.toLowerCase()
    );

    displayProducts(filteredProducts);

    document.getElementById("deals").scrollIntoView({
        behavior: "smooth"
    });
}

// View product details
function compareProduct(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) {
        alert("Product not found!");
        return;
    }

    alert(
        "Product: " + product.name +
        "\nCategory: " + product.category +
        "\nDescription: " + product.description +
        "\n\nRetailer price comparison will be added soon!"
    );
}

// Search when Enter is pressed
document.getElementById("searchInput").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    }
);

// Load products when page opens
loadProducts();