const db = require("../config/db");

// PLACE ORDER
exports.placeOrder = (req, res) => {

    const { user_id } = req.body;

    // GET USER CART
    db.query(
        `SELECT cart.*, products.price
         FROM cart
         JOIN products
         ON cart.product_id = products.id
         WHERE cart.user_id = ?`,
        [user_id],

        (err, cartItems) => {

            if (err) {
                return res.status(500).send(err);
            }

            if (cartItems.length === 0) {
                return res.send("Cart is empty");
            }

            // CALCULATE TOTAL
            let total = 0;

            cartItems.forEach(item => {
                total += item.price * item.quantity;
            });

            // CREATE ORDER
            db.query(
                "INSERT INTO orders (user_id, total) VALUES (?, ?)",
                [user_id, total],

                (err, orderResult) => {

                    if (err) {
                        return res.status(500).send(err);
                    }

                    const orderId = orderResult.insertId;

                    // INSERT ORDER ITEMS
                    cartItems.forEach(item => {

                        db.query(
                            `INSERT INTO order_items
                             (order_id, product_id, quantity, price)
                             VALUES (?, ?, ?, ?)`,
                            [
                                orderId,
                                item.product_id,
                                item.quantity,
                                item.price
                            ]
                        );
                    });

                    // CLEAR CART
                    db.query(
                        "DELETE FROM cart WHERE user_id = ?",
                        [user_id]
                    );

                    res.send("Order placed successfully");
                }
            );
        }
    );
};

// GET USER ORDERS
exports.getOrders = (req, res) => {

    const userId = req.params.userId;

    db.query(
        "SELECT * FROM orders WHERE user_id = ?",
        [userId],

        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.json(result);
        }
    );
};