const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCartQuantity,
  deleteCartItem,
} = require("../controllers/cartcontroller");

router.post("/add", addToCart);

router.get("/:userId", getCart);

router.put("/update", updateCartQuantity);

router.delete("/delete/:cart_id", deleteCartItem);

module.exports = router;





