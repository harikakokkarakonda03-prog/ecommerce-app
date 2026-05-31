const role =
    localStorage.getItem("role");

window.onload = () => {

    if (role !== "admin") {

        document.getElementById(
            "adminPanel"
        ).style.display = "none";
    }


};
const API_URL = "http://localhost:5000/api/products";

// 🔵 GET PRODUCTS
async function loadProducts() {
    const res = await fetch(API_URL);
    const data = await res.json();

    const list = document.getElementById("productList");
    list.innerHTML = "";

    data.forEach(p => {
       list.innerHTML += `
    <div>
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <p>${p.description}</p>

        <button onclick="addToCart(${p.id})">
            Add to Cart
        </button>

        <hr>
    </div>
`;
    });
}

// 🟢 ADD PRODUCT
async function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("description").value;

    await fetch(API_URL + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price, description })
    });

    alert("Product Added!");

    loadProducts(); // refresh list
}

// load products on page open
loadProducts();
function addToCart(productId) {

    const userId = localStorage.getItem("userId");

    alert("User ID = " + userId);

    fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: userId,
            product_id: productId,
            quantity: 1
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(JSON.stringify(data));
    })
    .catch(err => {
        console.log(err);
        alert("Error adding to cart");
    });
}