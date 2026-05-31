const db = require("../config/db");

function getProducts(req, res) {
    db.query("SELECT * FROM products", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
}

function addProduct(req, res) {
    const { name, price, description } = req.body;

    db.query(
        "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
        [name, price, description],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Product added");
        }
    );
}
function updateProduct(req, res) {

    const id = req.params.id;

    const {
        name,
        price,
        description
    } = req.body;

    db.query(
        "UPDATE products SET name=?, price=?, description=? WHERE id=?",
        [name, price, description, id],
        (err) => {

            if (err)
                return res.status(500).send(err);

            res.send("Product Updated");
        }
    );
}
function deleteProduct(req, res) {

    const id = req.params.id;

    db.query(
        "DELETE FROM products WHERE id = ?",
        [id],
        (err) => {

            if (err)
                return res.status(500).send(err);

            res.send("Product Deleted");
        }
    );
}

module.exports = { getProducts, addProduct,updateProduct ,deleteProduct};