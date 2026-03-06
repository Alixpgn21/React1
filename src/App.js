import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const ProductsPage = ({ cart, updateQuantity }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div style={styles.grid}>
      {products.map((p) => {
        const cartItem = cart.find((item) => item.id === p.id);
        return (
          <div key={p.id} style={styles.card}>
            <img src={p.image} alt={p.title} style={styles.img} />
            <h4 style={styles.title}>{p.title.substring(0, 25)}...</h4>
            <p>
              <strong>{p.price.toFixed(2)} €</strong>
            </p>

            {cartItem ? (
              <div style={styles.counterGroup}>
                <button
                  style={styles.countBtn}
                  onClick={() => updateQuantity(p, -1)}
                >
                  -
                </button>
                <span style={{ fontWeight: "bold", minWidth: "20px" }}>
                  {cartItem.quantity}
                </span>
                <button
                  style={styles.countBtn}
                  onClick={() => updateQuantity(p, 1)}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                style={styles.addButton}
                onClick={() => updateQuantity(p, 1)}
              >
                Ajouter au panier
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

const CartPage = ({ cart, updateQuantity }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={styles.container}>
      <h2>Mon Panier</h2>
      {cart.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={styles.cartItem}>
            <img src={item.image} width="40" alt="" />
            <span style={{ flex: 1, marginLeft: "10px" }}>
              {item.title.substring(0, 20)}...
            </span>
            <div style={styles.counterGroup}>
              <button
                style={styles.countBtn}
                onClick={() => updateQuantity(item, -1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                style={styles.countBtn}
                onClick={() => updateQuantity(item, 1)}
              >
                +
              </button>
            </div>
            <span
              style={{
                minWidth: "80px",
                textAlign: "right",
                fontWeight: "bold",
              }}
            >
              {(item.price * item.quantity).toFixed(2)} €
            </span>
          </div>
        ))
      )}
      <div style={styles.totalSection}>
        <h3>Total : {total.toFixed(2)} €</h3>
      </div>
    </div>
  );
};

export default function App() {
  const [cart, setCart] = useState([]);

  const updateQuantity = (product, change) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        const newQuantity = existingItem.quantity + change;
        if (newQuantity <= 0) {
          return prevCart.filter((item) => item.id !== product.id);
        }
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <Router>
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>
          Boutique
        </Link>
        <Link to="/cart" style={styles.link}>
          🛒 Panier ({cart.reduce((a, b) => a + b.quantity, 0)})
        </Link>
      </nav>
      <Routes>
        <Route
          path="/"
          element={<ProductsPage cart={cart} updateQuantity={updateQuantity} />}
        />
        <Route
          path="/cart"
          element={<CartPage cart={cart} updateQuantity={updateQuantity} />}
        />
      </Routes>
    </Router>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "orange",
    display: "flex",
    justifyContent: "center",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "500",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
    background: "#fff",
  },
  img: { height: "100px", objectFit: "contain", marginBottom: "10px" },
  title: { fontSize: "0.85rem", height: "40px", overflow: "hidden" },
  addButton: {
    background: "blue",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
  },
  counterGroup: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  countBtn: {
    background: "#ebedef",
    border: "1px solid #ccc",
    width: "30px",
    height: "30px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  container: {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #eee",
    borderRadius: "10px",
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "15px 0",
    borderBottom: "1px solid #eee",
  },
  totalSection: {
    marginTop: "20px",
    textAlign: "right",
    borderTop: "2px solid #2c3e50",
  },
};
