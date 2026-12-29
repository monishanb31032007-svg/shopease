function ProductCard({ image, name, price, onAddToCart }) {
  return (
    <div>
      <img
  src={image}
  alt={name}
  width="200"
  height="150"
/>

      <h3>{name}</h3>

      <p>Price: ₹{price}</p>

      <button onClick={onAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;