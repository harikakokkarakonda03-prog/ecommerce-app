const userId =
    localStorage.getItem("userId");

// LOAD CART ITEMS
async function loadCart() {

    const res = await fetch(
        `http://localhost:5000/api/cart/${userId}`
    );

    const data = await res.json();

    const container =
        document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;

    // EMPTY CART
    if (data.length === 0) {

        container.innerHTML =
            "<h3>Cart is empty</h3>";

        document.getElementById("total")
            .innerText = "";

        return;
    }

    // SHOW CART ITEMS
    data.forEach(item => {

        total +=
            item.price * item.quantity;

        container.innerHTML += `
            <div>

                <h3>
                    ${item.name}
                </h3>

                <p>
                    Price:
                    ₹${item.price}
                </p>

                <p>
                    Quantity:
                    ${item.quantity}
                </p>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

                <hr>

            </div>
        `;
    });

    document.getElementById("total")
        .innerText =
        "Total: ₹" + total;
}

// REMOVE ITEM
async function removeItem(id) {

    await fetch(
        `http://localhost:5000/api/cart/${id}`,
        {
            method: "DELETE"
        }
    );

    alert("Item removed");

    loadCart();
}

// PLACE ORDER
async function placeOrder() {

    const res = await fetch(
        "http://localhost:5000/api/orders/place",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                user_id: userId
            })
        }
    );

    const data = await res.text();

    alert(data);

    // REDIRECT TO ORDERS PAGE
    window.location.href =
        "orders.html";
}

// LOAD PAGE
loadCart();