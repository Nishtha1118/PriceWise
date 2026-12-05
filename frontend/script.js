// Sample product data for PriceWise
const products = [{
        id: 1,
        name: "Nike Air Max Shoes",
        category: "Footwear",
        prices: {
            Amazon: 3499,
            Flipkart: 3199,
            Myntra: 2899,
            AJIO: 2699
        }
    },
    {
        id: 2,
        name: "Adidas Running Shoes",
        category: "Footwear",
        prices: {
            Amazon: 2999,
            Flipkart: 2799,
            Myntra: 2599,
            AJIO: 2699
        }
    },
    {
        id: 3,
        name: "Men's Casual Shirt",
        category: "Fashion",
        prices: {
            Amazon: 899,
            Flipkart: 799,
            Myntra: 699,
            AJIO: 749
        }
    },
    {
        id: 4,
        name: "Women's Summer Dress",
        category: "Fashion",
        prices: {
            Amazon: 1299,
            Flipkart: 1099,
            Myntra: 999,
            AJIO: 899
        }
    },
    {
        id: 5,
        name: "Wireless Headphones",
        category: "Electronics",
        prices: {
            Amazon: 1999,
            Flipkart: 1799,
            Myntra: 1899,
            AJIO: 1699
        }
    },
    {
        id: 6,
        name: "Skin Care Kit",
        category: "Beauty",
        prices: {
            Amazon: 799,
            Flipkart: 749,
            Myntra: 699,
            AJIO: 729
        }
    }
];

// Find the lowest price
function findLowestPrice(prices) {
    return Object.entries(prices).reduce((lowest, current) => {
        return current[1] < lowest[1] ? current : lowest;
    });
}

// Display products on the homepage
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
        const lowest = findLowestPrice(product.prices);

        const priceList = Object.entries(product.prices)
            .map(([store, price]) => `
                <p>${store}: ₹${price.toLocaleString("en-IN")}</p>
            `).join("");

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p class="product-category">${product.category}</p>

            <div class="price-list">
                ${priceList}
            </div>

            <div class="lowest-price">
                Lowest Price: ₹${lowest[1].toLocaleString("en-IN")}
                <p>Available at ${lowest[0]}</p>
            </div>

            <button onclick="compareProduct(${product.id})">
                Compare Prices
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
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
}

// Filter products by category
function filterCategory(category) {
    const filteredProducts = products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

    document.getElementById("deals").scrollIntoView({
        behavior: "smooth"
    });
}

// Compare prices
function compareProduct(productId) {
    const product = products.find(p => p.id === productId);

    const sortedPrices = Object.entries(product.prices)
        .sort((a, b) => a[1] - b[1]);

    const message = sortedPrices
        .map(([store, price]) => `${store}: ₹${price}`)
        .join("\n");

    alert(
        product.name + "\n\n" +
        "Price comparison:\n" + message
    );
}

// Search when Enter is pressed
document.getElementById("searchInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchProducts();
    }
});

// Display all products when page loads
displayProducts(products);