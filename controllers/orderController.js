const Order   = require("../models/Order");
const Product = require("../models/Product");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;
    if (!products?.length) return res.status(400).json({ message: "No products provided" });

    const resolved = [];
    for (const item of products) {
      if (!item.quantity || item.quantity < 1)
        return res.status(400).json({ message: "Quantity must be at least 1" });
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.product}` });
      if (product.stock < item.quantity)
        return res.status(400).json({ message: `Not enough stock for "${product.name}". Available: ${product.stock}` });
      resolved.push({ product, quantity: item.quantity });
    }

    let totalPrice = 0;
    for (const { product, quantity } of resolved) {
      totalPrice += product.price * quantity;
      product.stock -= quantity;
      await product.save();
    }

    const order = await Order.create({ user: req.user.id, products, totalPrice });
    res.status(201).json({ message: "Order created", order });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// My orders
exports.getMyOrders = async (req, res) => {
  try {
    res.json(await Order.find({ user: req.user.id }).populate("products.product"));
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// All orders (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    res.json(await Order.find().populate("user", "-password").populate("products.product"));
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// Update status (Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["pending", "shipped", "delivered", "cancelled"];
    if (!allowed.includes(status)) 
      return res.status(400).json({ message: "Invalid status" });
      const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })
      .populate("user", "-password").populate("products.product");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order updated", order });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
