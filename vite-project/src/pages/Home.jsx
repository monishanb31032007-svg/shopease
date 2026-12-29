import { useState } from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Full Face Helmet",
    price: 2499,
    image: "/images/full-face-helmet.jpg"
  },
  {
    id: 2,
    name: "Open Face Helmet",
    price: 1799,
    image: "/images/open-face-helmet.jpg"
  },
  {
    id: 3,
    name: "Modular Helmet",
    price: 3499,
    image: "/images/modular-helmet.jpg"
  },
  {
    id: 4,
    name: "Off-Road Helmet",
    price: 2999,
    image: "/images/off-road-helmet.jpg"
  },
  {
    id: 5,
    name: "Dual Sport Helmet",
    price: 2799,
    image: "/images/dual-sport-helmet.jpg"
  },
  {
    id: 6,
    name: "Half Face Helmet",
    price: 1499,
    image: "/images/half-face-helmet.jpg"
  }
];

function Home() {

  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      <h1>Welcome to Helmet Hub</h1>

      <h2>Our Helmet Collection</h2>

      <p>Cart Items: {cartCount}</p>

      <div>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            onAddToCart={() =>
              setCartCount((prevCount) => prevCount + 1)
            }
          />
        ))}
      </div>

    </div>
  );
}

export default Home;