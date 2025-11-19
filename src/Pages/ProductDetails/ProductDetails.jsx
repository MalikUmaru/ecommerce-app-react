import React, { useContext } from "react";
import { ShopContext } from "../../Components/ShopContext/ShopContext";
import { productsData } from "../../assets/data";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { addToCart } = useContext(ShopContext);

  const { id } = useParams();

  const product = productsData.find((product) => {
    return product.id === parseInt(id);
  });

  return (
    <div>
      <div className="product-detail">
        <div className="details-left">
          <img src={product.image} alt="" />
        </div>
        <div className="details-right">
          <h3>{product.name}</h3>
          <p className="p-price">NGN {product.price}</p>
          <p className="p-desc">{product.description}</p>
          <button onClick={() => addToCart(product, id)}>Add To Cart</button>
        </div>
      
      </div>
    </div>
  );
};

export default ProductDetails;
