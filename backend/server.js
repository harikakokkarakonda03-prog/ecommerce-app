const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

require("./config/db");

const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const cartRoutes = require("./routes/cartRoutes");

app.use("/api/cart", cartRoutes);
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
    res.send("E-Commerce Backend Running 🚀");
});


app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
