import React from "react";

const ProductCard = ({
  product: { name, price, image, description },
  onDelete,
}) => {
  return (
    <div className="product">
      <div className="product-preview">
        <img src={image} alt={name} width="350" height="350" />
      </div>
      <div className="product-detail">
        <h1>{name}</h1>
        <h2>{price}</h2>
        <p>{description}</p>
      </div>

      <button className="delete-button" onClick={onDelete}>
        x
      </button>
    </div>
  );
};

export default ProductCard;
