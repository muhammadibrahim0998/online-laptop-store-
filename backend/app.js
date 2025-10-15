const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/productRoutes");
dotenv.config();
const app = express();

// 🟢 Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// 🟢 Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);



app.post("/api/orders", async (req, res) => {
  const { email, village, address, items, totalAmount } = req.body;

  // ✅ Send confirmation email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourgmail@gmail.com",
      pass: "your-app-password",
    },
  });

  const message = {
    from: "yourgmail@gmail.com",
    to: email,
    subject: "Order Confirmation",
    text: `Thank you for your order!\nVillage: ${village}\nTotal: $${totalAmount}\nItems: ${items.length}`,
  };

  await transporter.sendMail(message);

  res.status(201).json({ message: "Order placed and email sent." });
});
// 🟢 DB Sync + Server Start
sequelize
  .sync()
  .then(() => {
    console.log("✅ Database connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error("❌ DB Error:", err));
