// CART CONTROLLER

import userModel from "../models/userModel.js";


// ADD ITEM TO CART
export const addToCart = async (req, res) => {
  try {
    const { userId, itemId } = req.body;

    if (!itemId) {
      return res.json({ success: false, message: "itemId is required" });
    }

    // Get user
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Initialize cartData if missing
    let cartData = user.cartData || {};

    // Add or increment item
    cartData[itemId] = (cartData[itemId] || 0) + 1;

    // Save
    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added to cart" });
  } catch (error) {
    console.log("AddToCart error:", error);
    res.json({ success: false, message: "Server Error" });
  }
};



// REMOVE ITEM FROM CART
export const removeFromCart = async (req, res) => {
  try {
    const { userId, itemId } = req.body;

    if (!itemId) {
      return res.json({ success: false, message: "itemId is required" });
    }

    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    let cartData = user.cartData || {};

    if (cartData[itemId]) {
      cartData[itemId] -= 1;

      // Remove item completely if 0
      if (cartData[itemId] <= 0) {
        delete cartData[itemId];
      }
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Item removed" });
  } catch (error) {
    console.log("removeFromCart error:", error);
    res.json({ success: false, message: "Server Error" });
  }
};



// GET USER CART
export const getCart = async (req, res) => {
  try {
    const userId = req.body.userId;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      cartData: user.cartData || {}
    });

  } catch (error) {
    console.log("getCart error:", error);
    res.json({ success: false, message: "Server Error" });
  }
};

