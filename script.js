console.log("JS WORKING 🔥");
const button = document.querySelector(".search-btn");
const input = document.querySelector(".search-box input");

button.addEventListener("click", function () {
    let product = input.value.trim();

    if (product === "") {
        alert("Enter product name");
    } else {
        alert("Searching: " + product);
    }
});

// ENTER KEY SUPPORT
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") button.click();
});

// DARK MODE
function toggleMode() {
    document.body.classList.toggle("dark-mode");

    let btn = document.querySelector(".mode-btn");
    btn.innerText = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

// PRICE TRACKER (Dummy)
function trackPrice() {
    let product = document.getElementById("trackInput").value;

    if (product === "") {
        alert("Enter product name");
        return;
    }

    let history = document.getElementById("history");

    let price = Math.floor(Math.random() * 5000) + 500;

    let data = document.createElement("p");
    data.innerText = product + " current price: ₹" + price;

    history.appendChild(data);
}
// 🔥 PRODUCTS FETCH (END ME ADD KARNA)
fetch("http://localhost:3000/products")
.then(res => res.json())
.then(data => {

    let output = "";

    data.forEach(p => {
       output += `
    <div class="product-card">
                <img src="${p.image}" width="150">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
            </div>
        `;
    });

    document.getElementById("products-container").innerHTML = output;
});