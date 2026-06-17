const pool = require("../config/db");

// ================= ADD TO CART =================

exports.addToCart = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    if (!user_id || !product_id) {
      return res.status(400).json({
        success: false,
        message: "user_id and product_id are required",
      });
    }

    const [cartItem] = await pool.query(
      `SELECT * FROM cart
       WHERE user_id = ?
       AND product_id = ?`,
      [user_id, product_id]
    );

    if (cartItem.length > 0) {
      await pool.query(
        `UPDATE cart
         SET quantity = quantity + ?
         WHERE user_id = ?
         AND product_id = ?`,
        [quantity || 1, user_id, product_id]
      );

      return res.status(200).json({
        success: true,
        message: "Cart quantity updated",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO cart
      (user_id, product_id, quantity)
      VALUES (?, ?, ?)`,
      [user_id, product_id, quantity || 1]
    );

    res.status(201).json({
      success: true,
      message: "Product added to cart",
      cart_id: result.insertId,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET CART =================

exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const [cartItems] = await pool.query(
      `
      SELECT
        c.id AS cart_id,
        c.user_id,
        c.product_id,
        c.quantity,

        p.title,
        p.description,
        p.price,
        p.discount_price,
        p.image1,
        p.image2,
        p.image3,
        p.brand,
        p.stock,
        p.rating

      FROM cart c
      INNER JOIN products p
      ON c.product_id = p.id

      WHERE c.user_id = ?
      ORDER BY c.id DESC
      `,
      [userId]
    );

    res.status(200).json({
      success: true,
      total_items: cartItems.length,
      data: cartItems,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE QUANTITY =================

exports.updateCartQuantity = async (req, res) => {
  try {
    const { cart_id, quantity } = req.body;

    if (!cart_id || !quantity) {
      return res.status(400).json({
        success: false,
        message: "cart_id and quantity required",
      });
    }

    await pool.query(
      `UPDATE cart
       SET quantity = ?
       WHERE id = ?`,
      [quantity, cart_id]
    );

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE CART ITEM =================

exports.deleteCartItem = async (req, res) => {
  try {
    const { cart_id } = req.params;

    await pool.query(
      `DELETE FROM cart WHERE id = ?`,
      [cart_id]
    );

    res.status(200).json({
      success: true,
      message: "Item removed from cart",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};