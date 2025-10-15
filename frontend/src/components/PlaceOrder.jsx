import React, { useContext, useState } from "react";
import axios from "axios";
import { CartContext } from "../../src/context/CartContext";

function PlaceOrder() {
  const { cartItems, getTotal, clearCart } = useContext(CartContext);

  const [email, setEmail] = useState("");
  const [village, setVillage] = useState("");
  const [address, setAddress] = useState("");
  const [isPlacing, setIsPlacing] = useState(false);

  const shipping = JSON.parse(localStorage.getItem("shipping")) || {};
  const paymentMethod = localStorage.getItem("paymentMethod") || "Not Selected";

  const placeOrder = async () => {
    if (!email || !village || !address) {
      alert("❌ Please fill in all required fields (Email, Village, Address)");
      return;
    }

    const orderData = {
      email,
      village,
      address,
      paymentMethod,
      totalAmount: getTotal(),
      items: cartItems,
    };

    try {
      setIsPlacing(true);

      // 📨 Send order to your backend (replace with your actual API)
      const res = await axios.post(
        "http://localhost:5000/api/orders",
        orderData
      );

      if (res.status === 201 || res.status === 200) {
        alert(
          `✅ Order placed successfully!\n📩 A confirmation email has been sent to ${email}`
        );
        clearCart();
      } else {
        alert("⚠️ Something went wrong while placing your order.");
      }
    } catch (err) {
      console.error("Order error:", err);
      alert("❌ Failed to place order. Check your internet or server.");
    } finally {
      setIsPlacing(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">Place Your Order</h2>

      <div className="row">
        <div className="col-md-8">
          <h5>📝 Order Information</h5>

          <div className="mb-3">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Village *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Your Village Name"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Full Address *</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Complete delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            ></textarea>
          </div>

          <hr />
          <h5>💳 Payment Method</h5>
          <p>{paymentMethod}</p>

          <hr />
          <h5>🛍️ Items</h5>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between"
              >
                <span>
                  {item.title} × {item.qty || 1}
                </span>
                <strong>{item.price}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <h5>📦 Order Summary</h5>
            <p>
              Total Items: {cartItems.reduce((a, b) => a + (b.qty || 1), 0)}
            </p>
            <p>Total Price: ${getTotal().toFixed(2)}</p>
            <button
              className="btn btn-success w-100"
              onClick={placeOrder}
              disabled={isPlacing}
            >
              {isPlacing ? "⏳ Placing Order..." : "✅ Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;
