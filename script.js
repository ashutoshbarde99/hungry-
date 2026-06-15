// --- Global Catalog Inventory ---
const MOCK_PRODUCTS = [
    { id: 1, name: "Wireless Bluetooth Headphones Over-Ear", price: 89.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Minimalist Leather Strap Quartz Watch", price: 129.50, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Smart Fitness Watch with Heart Rate Monitor", price: 49.99, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Premium Ergonomic Aluminum Laptop Stand", price: 34.95, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Mechanical Gaming Keyboard (RGB Backlit)", price: 74.99, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=400&q=80" },
    { id: 6, name: "Portable Ultra-Bass Wireless Speaker", price: 59.00, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80" }
];

// --- Initialization Router ---
document.addEventListener("DOMContentLoaded", () => {
    syncBadgeIndicator();

    if (document.getElementById("product-grid")) {
        renderCatalogLayout();
    }

    if (document.getElementById("cart-items-container")) {
        renderActiveCart();
    }
});

// --- Navbar Logic ---
function syncBadgeIndicator() {
    const activeCart = JSON.parse(localStorage.getItem("hungry_cart")) || [];
    const countBadge = document.getElementById("cart-count");

    if (countBadge) {
        const structuralSum = activeCart.reduce((acc, obj) => acc + obj.quantity, 0);
        countBadge.innerText = structuralSum;
    }

    const authenticatedUser = localStorage.getItem("amazon_user");
    const accountTriggerNode = document.getElementById("user-greeting");

    if (accountTriggerNode && authenticatedUser) {
        accountTriggerNode.innerText =
            `Hello, ${authenticatedUser.split("@")[0]}`;
    }
}

// --- Home Catalog Logic ---
function renderCatalogLayout() {
    const targetCatalogFrame = document.getElementById("product-grid");

    targetCatalogFrame.innerHTML = MOCK_PRODUCTS.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div>
                <div class="product-title">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
            <button class="add-to-cart-btn"
                onclick="commitCartAddition(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function commitCartAddition(productId) {

    let internalCartArray =
        JSON.parse(localStorage.getItem("hungry_cart")) || [];

    const sourceObject =
        MOCK_PRODUCTS.find(p => p.id === productId);

    const preExistingMatch =
        internalCartArray.find(item => item.id === productId);

    if (preExistingMatch) {
        preExistingMatch.quantity += 1;
    } else {
        internalCartArray.push({
            ...sourceObject,
            quantity: 1
        });
    }

    localStorage.setItem(
        "hungry_cart",
        JSON.stringify(internalCartArray)
    );

    syncBadgeIndicator();
}

// --- Location Feature ---
function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position) {

            document.getElementById("locationText").innerText =
                "📍 Location Found";

            console.log(
                position.coords.latitude,
                position.coords.longitude
            );

        });

    } else {

        alert("Location not supported");

    }
}