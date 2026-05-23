const express = require("express");
const router  = express.Router();
const c       = require("../controllers/productController");
const auth    = require("../middleware/authMiddleware");
const admin   = require("../middleware/adminMiddleware");

router.post(  "/",    auth, admin, c.createProduct);
router.get(   "/",                 c.getProducts);
router.get(   "/:id",              c.getProduct);
router.put(   "/:id", auth, admin, c.updateProduct);
router.delete("/:id", auth, admin, c.deleteProduct);

module.exports = router;
