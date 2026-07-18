import React, { useState } from "react";

const products = [
  { id: 1, name: "Wireless Headphones", price: 59, img: "https://picsum.photos/seed/headphones/300/300", color: "#E63976" },
  { id: 2, name: "Smart Watch", price: 89, img: "https://picsum.photos/seed/smartwatch/300/300", color: "#3AB0E6" },
  { id: 3, name: "Running Shoes", price: 45, img: "https://picsum.photos/seed/shoes/300/300", color: "#F2A93B" },
  { id: 4, name: "Backpack", price: 39, img: "https://picsum.photos/seed/backpack/300/300", color: "#5BC96B" },
  { id: 5, name: "Sunglasses", price: 25, img: "https://picsum.photos/seed/sunglasses/300/300", color: "#9B5DE5" },
  { id: 6, name: "Camera", price: 149, img: "https://picsum.photos/seed/camera/300/300", color: "#E63976" },
];

export default function ShopPage() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#2B2B2B] relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500&display=swap');
        .font-display { font-family: 'Poppins', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* header */}
      <header className="sticky top-0 z-30 bg-[#FFF8EE]/90 backdrop-blur-md border-b border-black/5 px-6 md:px-12 py-4 flex items-center justify-between">
        <span className="font-display font-bold text-xl">
          Shop<span style={{ color: "#E63976" }}>ify</span>
        </span>
        <nav className="hidden md:flex gap-8 font-body text-sm text-black/60">
          <span className="hover:text-black cursor-pointer">Home</span>
          <span className="hover:text-black cursor-pointer">Shop</span>
          <span className="hover:text-black cursor-pointer">About</span>
          <span className="hover:text-black cursor-pointer">Contact</span>
        </nav>
        <button
          onClick={() => setCartOpen(true)}
          className="relative font-body text-sm font-medium px-4 py-2 rounded-full text-white"
          style={{ backgroundColor: "#2B2B2B" }}
        >
          🛒 Cart
          {itemCount > 0 && (
            <span
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-[10px] flex items-center justify-center text-white"
              style={{ backgroundColor: "#E63976" }}
            >
              {itemCount}
            </span>
          )}
        </button>
      </header>

      {/* hero */}
      <section className="px-6 md:px-12 py-16 max-w-5xl mx-auto text-center">
        <p className="font-body text-sm tracking-widest text-[#9B5DE5] mb-3">NEW SEASON DROP</p>
        <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
          Everyday gear, <span style={{ color: "#E63976" }}>colorful</span> living.
        </h1>
        <p className="font-body text-black/60 max-w-xl mx-auto mb-8">
          Quality picks for tech, travel, and everyday carry — shipped fast, priced fair.
        </p>
        <button
          className="font-body font-medium px-6 py-3 rounded-full text-white"
          style={{ backgroundColor: "#3AB0E6" }}
          onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}
        >
          Shop Now →
        </button>
      </section>

      {/* products */}
      <section id="products" className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
        <h2 className="font-display font-semibold text-2xl mb-8">Featured Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow overflow-hidden group"
            >
              <div className="h-36 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display font-medium text-sm mb-1">{p.name}</h3>
                <p className="font-body font-semibold mb-3" style={{ color: p.color }}>
                  ${p.price}
                </p>
                <button
                  onClick={() => addToCart(p)}
                  className="w-full text-xs font-body font-medium py-2 rounded-full text-white transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: p.color }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 font-body text-xs text-black/40 border-t border-black/5 mt-10">
        © 2026 Shopify Demo — built for practice, not a real store.
      </footer>

      {/* cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-sm h-full bg-white shadow-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-lg">Your Cart</h3>
              <button onClick={() => setCartOpen(false)} className="text-black/40 hover:text-black text-xl">
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="font-body text-sm text-black/40 flex-1">Your cart is empty.</p>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.img} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="font-body text-sm font-medium">{item.name}</p>
                      <p className="font-body text-xs text-black/40">
                        {item.qty} × ${item.price}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-black/30 hover:text-[#E63976] text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-black/10 pt-4 mt-4">
              <div className="flex justify-between font-body font-semibold mb-4">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <button
                disabled={cart.length === 0}
                className="w-full font-body font-medium py-3 rounded-full text-white disabled:opacity-40"
                style={{ backgroundColor: "#2B2B2B" }}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}