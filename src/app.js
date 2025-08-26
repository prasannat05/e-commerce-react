import React, { useState } from "react";

const productsData = [
  { id: 1, title: "Wireless Headphones", price: 59.99, image: "https://via.placeholder.com/250x200?text=Headphones" },
  { id: 2, title: "Smart Watch", price: 149.99, image: "https://via.placeholder.com/250x200?text=Smart+Watch" },
  { id: 3, title: "Bluetooth Speaker", price: 99.99, image: "https://via.placeholder.com/250x200?text=Speaker" },
  { id: 4, title: "Running Shoes", price: 89.99, image: "https://via.placeholder.com/250x200?text=Shoes" },
  { id: 5, title: "Fitness Tracker", price: 129.99, image: "https://via.placeholder.com/250x200?text=Tracker" },
  { id: 6, title: "VR Headset", price: 299.99, image: "https://via.placeholder.com/250x200?text=VR+Headset" },
];

export default function EcommerceApp() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#232f3e",
        color: "white",
        padding: "1rem 2rem",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ fontSize: "1.8rem", fontWeight: "700" }}>ShopReal</div>
        <input
          type="text"
          placeholder="Search products..."
          style={{
            flexGrow: 1,
            margin: "0 1rem",
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            border: "none",
            outline: "none",
            fontSize: "1rem",
          }}
        />
        <div
          style={{ position: "relative", cursor: "pointer", fontSize: "1.6rem" }}
          onClick={() => setCartOpen(true)}
          aria-label="Open cart"
        >
          🛒
          {totalQuantity > 0 && (
            <span style={{
              position: "absolute",
              top: -8,
              right: -10,
              backgroundColor: "#ff9900",
              borderRadius: "50%",
              padding: "2px 7px",
              fontSize: "0.8rem",
              color: "black",
              fontWeight: "700",
            }}>
              {totalQuantity}
            </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: 1200, margin: "2rem auto", padding: "0 1rem" }}>
        <section style={{
          textAlign: "center",
          padding: "2rem 0",
          background: "linear-gradient(90deg, #4a90e2, #50e3c2)",
          color: "white",
          borderRadius: 10,
          marginBottom: 30,
        }}>
          <h1 style={{ fontSize: "2.8rem", marginBottom: 10 }}>Welcome to ShopReal</h1>
          <p style={{ fontSize: "1.2rem", fontWeight: 300 }}>
            Your one-stop shop for the latest tech and more.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: "2rem", marginBottom: 20, color: "#232f3e" }}>
            Best Selling Products
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
            gap: 20,
          }}>
            {productsData.map(product => (
              <div key={product.id} style={{
                border: "1px solid #ddd",
                borderRadius: 6,
                background: "white",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease",
                cursor: "pointer",
                overflow: "hidden",
              }}>
                <div style={{
                  width: "100%",
                  paddingTop: "75%",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      background: "#fefefe",
                    }}
                  />
                </div>
                <div style={{ padding: "1rem", flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <h3 style={{
                    fontSize: "1rem",
                    margin: "0 0 0.5rem 0",
                    color: "#111",
                    height: "2.8rem",
                    overflow: "hidden",
                  }}>{product.title}</h3>
                  <p style={{
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    marginBottom: "1rem",
                    color: "#b12704",
                  }}>${product.price.toFixed(2)}</p>
                  <button
                    onClick={() => addToCart(product)}
                    style={{
                      backgroundColor: "#ffd814",
                      border: "none",
                      padding: "0.5rem",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontWeight: 700,
                      transition: "background-color 0.2s ease",
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = "#f7ca00"}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = "#ffd814"}
                    aria-label={`Add ${product.title} to cart`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 150,
          }}
          aria-modal="true"
          role="dialog"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              width: 400,
              maxWidth: "100%",
              height: "100vh",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              overflowY: "auto",
            }}
          >
            <h2>Your Shopping Cart</h2>
            {cartItems.length === 0 && <p>Cart is empty</p>}
            <ul style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              flexGrow: 1,
              overflowY: "auto",
            }}>
              {cartItems.map(item => (
                <li key={item.id} style={{ display: "flex", marginBottom: 15 }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: 80,
                      height: 80,
                      objectFit: "contain",
                      border: "1px solid #ddd",
                      borderRadius: 4,
                    }}
                  />
                  <div style={{ marginLeft: 15, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <h4 style={{ margin: "0 0 5px 0" }}>{item.title}</h4>
                    <p style={{ margin: "0 0 5px 0" }}>${item.price.toFixed(2)}</p>
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 5 }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          cursor: "pointer",
                          width: 28,
                          height: 28,
                          border: "1px solid #ccc",
                          background: "#eee",
                          fontWeight: "700",
                        }}
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        readOnly
                        value={item.quantity}
                        style={{
                          width: 40,
                          textAlign: "center",
                          border: "none",
                          fontSize: "1rem",
                          margin: "0 5px",
                          background: "#fafafa",
                        }}
                        aria-label={`Quantity of ${item.title}`}
                      />
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          cursor: "pointer",
                          width: 28,
                          height: 28,
                          border: "1px solid #ccc",
                          background: "#eee",
                          fontWeight: "700",
                        }}
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#cc0000",
                        cursor: "pointer",
                        fontSize: "0.9rem",
                        padding: 0,
                        width: "fit-content",
                      }}
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div style={{
              marginTop: "auto",
              paddingTop: 15,
              borderTop: "1px solid #ddd",
              textAlign: "right",
            }}>
              <h3>Total: ${totalPrice.toFixed(2)}</h3>
              <button
                disabled={!cartItems.length}
                style={{
                  width: "100%",
                  backgroundColor: "#ff9900",
                  border: "none",
                  padding: "1rem 0",
                  borderRadius: 6,
                  fontWeight: "bold",
                  cursor: cartItems.length ? "pointer" : "not-allowed",
                  marginTop: 8,
                }}
                aria-disabled={!cartItems.length}
              >
                Proceed to Checkout
              </button>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                background: "#eee",
                border: "none",
                fontSize: "1.2rem",
                cursor: "pointer",
                borderRadius: "50%",
                width: 32,
                height: 32,
              }}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
