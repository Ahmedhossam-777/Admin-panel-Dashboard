const express = require("express");
const router  = express.Router();
const c       = require("../controllers/orderController");
const auth    = require("../middleware/authMiddleware");
const admin   = require("../middleware/adminMiddleware");
const Order   = require("../models/Order");

router.post(  "/",    auth,        c.createOrder);
router.get(   "/my",  auth,        c.getMyOrders);
router.get(   "/",    auth, admin, c.getAllOrders);
router.put(   "/:id", auth, admin, c.updateOrderStatus);
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;