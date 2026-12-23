import { useEffect, useState } from "react";
import "./App.css";

function Ecommerce() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // Get products
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  // Add to cart
  function addToCart(product) {
    setCart([...cart, product]);
  }

  // Remove from cart
  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  // Search
  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Total
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="app">

      {/* Navbar */}
      <nav>
        <h2>🛍️ ShopZone</h2>

        <div className="cart">
          🛒 Cart
          <span>{cart.length}</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Discover Amazing Products ✨</h1>
        <p>Everything you need in one place</p>

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Products */}
      <h2 className="heading">Our Products</h2>

      <div className="products">

        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>

            <div className="image-box">
              <img
                src={product.thumbnail}
                alt={product.title}
              />
            </div>

            <h3>{product.title}</h3>

            <p className="category">
              {product.category}
            </p>

            <h2>${product.price}</h2>

            <button
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>

          </div>
        ))}

      </div>

      {/* Cart */}
      <section className="cart-section">

        <h2>🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <span>{item.title}</span>

                <span>${item.price}</span>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  ❌
                </button>

              </div>
            ))}

            <h2>Total: ${total.toFixed(2)}</h2>
          </>
        )}

      </section>

    </div>
  );
}

export default Ecommerce;