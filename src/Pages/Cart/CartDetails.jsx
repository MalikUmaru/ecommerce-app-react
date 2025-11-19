import React, { useContext } from "react";
import { ShopContext } from "../../Components/ShopContext/ShopContext";
import { FaMinus, FaPlus, FaRemoveFormat, FaTrash } from "react-icons/fa";

const CartDetails = ({ item }) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } =
    useContext(ShopContext);

  const { id, name, image, price, amount } = item;

  return (
    <div>
      <div className="cart_item">
        <div className="cart-product-detail">
          <img src={image} alt="" />
          <div className="product-info">
            <h3>{name}</h3>
            <FaTrash onClick={() => removeFromCart(id)} />
          </div>
        </div>
        <div className="quantity">
          <button onClick={() => decreaseQuantity(id)}>
            <FaMinus/>
          </button>
          <span>{amount}</span>
          <button onClick={() => increaseQuantity(id)}>
            <FaPlus />
          </button>
        </div>
        <div className="price">NGN {price}</div>
        <div className="total">MGN {price * amount}</div>
      </div>
    </div>
  );
};

export default CartDetails;
