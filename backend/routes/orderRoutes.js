const express = require("express");

const router = express.Router();

const orderController =
    require("../controllers/orderController");

// PLACE ORDER
router.post("/place", orderController.placeOrder);

// GET USER ORDERS
router.get("/:userId", orderController.getOrders);

module.exports = router;