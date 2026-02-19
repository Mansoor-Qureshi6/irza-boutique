import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import ProductCard from "../components/products/ProductCard";

function Home() {
  const { cartItems } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Welcome to Our Boutique</h1>
      <p>Explore our latest fashion collection</p>
{/* 🌸 Hero Section */}
<div className="hero-section">
  <div className="hero-content">
    <h1>Irza Boutique</h1>
    <p>Elegance in Every Stitch</p>
    <button
      className="button"
      onClick={() =>
        window.scrollTo({ top: 600, behavior: "smooth" })
      }
    >
      Shop Now
    </button>
  </div>
</div>
{/* 💖 About Section */}
<div className="about-section">
  <h2>About Irza Boutique</h2>
  <p>
    At Irza Boutique, we create timeless fashion pieces designed with
    elegance and passion. Our collections celebrate confidence,
    beauty, and modern femininity. Every outfit is crafted to make
    you feel special.
  </p>
</div>

      {/* 🔎 Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "15px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}

export default Home;
