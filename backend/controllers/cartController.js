const db = require("../config/db");

// ADD TO CART
exports.addToCart = (req, res) => {

    console.log("BODY RECEIVED:", req.body);

    const { user_id, product_id, quantity } = req.body;

    db.query(
        "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
        [user_id, product_id, quantity || 1],
        (err) => {

            if (err) {

                console.log("MYSQL ERROR:", err);

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message: "Added to cart"
            });
        }
    );
};
// GET CART ITEMS
exports.getCart = (req, res) => {
    const userId = req.params.userId;

    db.query(
        `SELECT cart.id, products.name, products.price, cart.quantity
         FROM cart
         JOIN products ON cart.product_id = products.id
         WHERE cart.user_id = ?`,
        [userId],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
};

// REMOVE FROM CART
exports.removeFromCart = (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM cart WHERE id = ?",
        [id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Removed from cart");
        }
    );
};