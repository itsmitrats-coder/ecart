import React, { useState } from "react";
import "./Cart.css";

export default function Cart({ cart, increaseQty, decreaseQty, removeFromCart }) {
  const [paymentStep, setPaymentStep] = useState(false);
  const [upiStep, setUpiStep] = useState(false);
  const [upiPin, setUpiPin] = useState("");

  let total = 0;
  if (cart.length >= 1) total += cart[0].price * cart[0].quantity;
  if (cart.length >= 2) total += cart[1].price * cart[1].quantity;
  if (cart.length >= 3) total += cart[2].price * cart[2].quantity;

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "100px" }}>🛒 Your cart is empty</h2>;
  }

  return (
    <div className="cart-container">
      {!paymentStep ? (
        <>
          <h2>Your Cart</h2>

          {cart.length >= 1 && (
            <div className="cart-item">
              <img src={cart[0].image} alt={cart[0].name} />
              <div>
                <h3>{cart[0].name}</h3>
                <p>₹{cart[0].price}</p>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(cart[0].name)}>-</button>
                  <span>{cart[0].quantity}</span>
                  <button onClick={() => increaseQty(cart[0].name)}>+</button>
                </div>
                <button onClick={() => removeFromCart(cart[0].name)} className="remove-btn">Remove</button>
              </div>
            </div>
          )}

          {cart.length >= 2 && (
            <div className="cart-item">
              <img src={cart[1].image} alt={cart[1].name} />
              <div>
                <h3>{cart[1].name}</h3>
                <p>₹{cart[1].price}</p>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(cart[1].name)}>-</button>
                  <span>{cart[1].quantity}</span>
                  <button onClick={() => increaseQty(cart[1].name)}>+</button>
                </div>
                <button onClick={() => removeFromCart(cart[1].name)} className="remove-btn">Remove</button>
              </div>
            </div>
          )}

          {cart.length >= 3 && (
            <div className="cart-item">
              <img src={cart[2].image} alt={cart[2].name} />
              <div>
                <h3>{cart[2].name}</h3>
                <p>₹{cart[2].price}</p>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(cart[2].name)}>-</button>
                  <span>{cart[2].quantity}</span>
                  <button onClick={() => increaseQty(cart[2].name)}>+</button>
                </div>
                <button onClick={() => removeFromCart(cart[2].name)} className="remove-btn">Remove</button>
              </div>
            </div>
          )}

          <h3>Total: ₹{total}</h3>

          <div className="cart-actions">
            <button onClick={() => setPaymentStep(true)}>Checkout</button>
          </div>
        </>
      ) : !upiStep ? (
        <>
          <h3>Select Payment Method</h3>
          <button onClick={() => alert("Order Confirmed! Payment by Cash.")}>Cash on Delivery</button>
          <button onClick={() => setUpiStep(true)}>Pay via UPI</button>
        </>
      ) : (
        <>
          <h3>Enter UPI PIN</h3>
          <input
            type="password"
            value={upiPin}
            onChange={(e) => setUpiPin(e.target.value)}
            placeholder="Enter PIN"
          />
          <button
            onClick={() => {
              if (upiPin.length === 4) alert("✅ Order Confirmed via UPI!");
              else alert("Please enter a 4-digit PIN.");
            }}
          >
            Confirm Payment
          </button>
        </>
      )}
    </div>
  );
}
