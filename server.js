const express = require("express");

const app = express();

const cartRoutes = require("./routes/cartroutes");

app.use(express.json());

app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.send("Cart API Running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});