import React, { useContext } from "react";
import { ShopContext } from "../../Components/ShopContext/ShopContext";
import { FaTrash } from "react-icons/fa";
import CartDetails from "./CartDetails";
import "./Cart.css"


const Cart = () => {
  const { cart, total, clearCart, quantity } = useContext(ShopContext);
  return (
    <div>
      <div className="cart-container">
        <div className="cart-left">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <h2>Items: ({quantity})</h2>
            <FaTrash onClick={clearCart} className="delete-cart"/>
          </div>
          <div className="cart-header">
            <span>Product Description</span>
            <span>Quantity</span>
            <span>Price</span>
            <span>Total</span>
          </div>
          <div className="cart-detail">
            {cart.length > 0 ? (
              cart.map((item) => <CartDetails item={item} key={item} />)
            ) : (
              <p>Your Cart is Empty</p>
            )}
          </div>
        </div>

        <div className="cart-right">
          <h2>Cart Summary</h2>
          <div className="summary-item">
            <span>Items: </span>
            <span>{quantity}</span>
          </div>
          <div className="summary-item">
            <span>Subtotal</span>
            <span>NGN {total}</span>
          </div>
          <div className="summary-item">
            <span>Shipping Fee</span>
            <span>Free</span>
          </div>
          <div className="summary-item-total-cost">
            <span>Total Cost</span>
            <span>NGN {total}</span>
          </div>
          <button className="checkout">CHECKOUT</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
