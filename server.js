require("dotenv").config();
const express   = require("express");
const path      = require("path");
const { exec }  = require("child_process");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
connectDB();

app.use("/api/users",      require("./routes/userRoutes"));
app.use("/api/products",   require("./routes/productRoutes"));
app.use("/api/orders",     require("./routes/orderRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.use((err, req, res, next) => res.status(err.statusCode || 500).json({ error: err.message }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
  exec(process.platform === "win32" ? `start http://localhost:${PORT}` : `open http://localhost:${PORT}`);
});
