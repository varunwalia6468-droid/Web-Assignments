const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headphones",
    "Speaker",
    "Mobile",
    "Tablet",
    "Camera",
    "Printer"
];

const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");
const message = document.getElementById("message");

// Function to display products
function displayProducts(productArray) {

    productList.innerHTML = "";

    if (productArray.length === 0) {
        message.textContent = "No products found.";
        return;
    }

    message.textContent = "";

    productArray.forEach(product => {
        const li = document.createElement("li");
        li.textContent = product;
        productList.appendChild(li);
    });
}

// Display all products initially
displayProducts(products);

// Search functionality
searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);

});