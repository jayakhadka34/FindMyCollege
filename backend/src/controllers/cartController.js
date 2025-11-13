import cartModel from "../models/cartModel.js";

// POST /api/cart/add
export const addToCart = async (req, res) => {
  try {
    const { courseId, title, price, imageUrl } = req.body;
    const userId = req.user.userId;

    if (!courseId || !title || !price) {
      return res
        .status(400)
        .json({ success: false, message: "Missing course info" });
    }

    let cart = await cartModel.findOne({ userId });

    if (!cart) {
      cart = new cartModel({ userId, items: [] });
    }

    const already = cart.items.find(
      (item) => item.courseId.toString() === courseId.toString()
    );

    if (already) {
      return res
        .status(400)
        .json({ success: false, message: "Course already in cart" });
    }

    cart.items.push({ courseId, title, price, imageUrl });
    await cart.save();

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Error adding to cart" });
  }
};

// GET /api/cart
export const getCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const cart = await cartModel.findOne({ userId });
    res.status(200).json({ success: true, cart: cart || { items: [] } });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Error fetching cart" });
  }
};

// DELETE /api/cart/item/:courseId
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { courseId } = req.params;

    const cart = await cartModel.findOne({ userId });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.courseId.toString() !== courseId.toString()
    );
    await cart.save();

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Error removing item" });
  }
};

// DELETE /api/cart/clear
export const clearCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const cart = await cartModel.findOne({ userId });

    if (!cart) {
      return res.status(200).json({ success: true, cart: { items: [] } });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Error clearing cart" });
  }
};
