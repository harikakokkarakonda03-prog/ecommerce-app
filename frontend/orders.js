const userId = localStorage.getItem("userId");

async function loadOrders() {

    const res = await fetch(
        `http://localhost:5000/api/orders/${userId}`
    );

    const data = await res.json();

    const container =
        document.getElementById("orders");

    container.innerHTML = "";

    if (data.length === 0) {

        container.innerHTML =
            "<h3>No Orders Found</h3>";

        return;
    }

    data.forEach(order => {

        container.innerHTML += `
            <div>

                <h3>
                    Order #${order.id}
                </h3>

                <p>
                    Total:
                    ₹${order.total_amount}
                </p>

                <p>
                    Date:
                    ${order.created_at}
                </p>

                <hr>

            </div>
        `;
    });
}

loadOrders();