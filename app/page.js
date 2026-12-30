"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [myProducts, setMyProducts] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myProducts") || "[]");
    setMyProducts(saved);
    setLoggedIn(localStorage.getItem("kinskidLoggedIn") === "yes");
  }, []);

  function signOut() {
    localStorage.removeItem("kinskidLoggedIn");
    setLoggedIn(false);
    alert("Signed out successfully");
  }

  function deleteProduct(id) {
    const updated = myProducts.filter((p) => p.id !== id);
    setMyProducts(updated);
    localStorage.setItem("myProducts", JSON.stringify(updated));
  }

  const categories = ["All", "Phones", "Fashion", "Electronics", "Home", "Cars", "Beauty", "Food", "Sports", "Baby & Kids", "Building", "Agriculture", "Education", "Services"];

  const sampleProducts = [
    { id: 1, name: "iPhone 13", price: 4500, location: "Osu, Accra", delivery: 30, emoji: "📱", category: "Phones", phone: "0240000000" },
    { id: 2, name: "Nike Sneakers", price: 650, location: "Makola, Accra", delivery: 20, emoji: "👟", category: "Fashion", phone: "0240000000" },
    { id: 3, name: "Samsung TV 43 inch", price: 3200, location: "Spintex, Accra", delivery: 80, emoji: "📺", category: "Electronics", phone: "0240000000" },
    { id: 4, name: "Ladies Handbag", price: 280, location: "Kumasi", delivery: 45, emoji: "👜", category: "Fashion", phone: "0240000000" },
    { id: 5, name: "HP Laptop", price: 5200, location: "Legon, Accra", delivery: 0, emoji: "💻", category: "Electronics", phone: "0240000000" },
    { id: 6, name: "Sofa Set", price: 7800, location: "Tema", delivery: 200, emoji: "🛋️", category: "Home", phone: "0240000000" },
    { id: 7, name: "A4 Exercise Books (12 pack)", price: 85, location: "Legon, Accra", delivery: 15, emoji: "📚", category: "Education", phone: "0240000000" },
    { id: 8, name: "Blue Pens (50 pack)", price: 60, location: "Makola, Accra", delivery: 15, emoji: "🖊️", category: "Education", phone: "0240000000" },
    { id: 9, name: "HB Pencils (24 pack)", price: 35, location: "Kumasi", delivery: 20, emoji: "✏️", category: "Education", phone: "0240000000" },
    { id: 10, name: "Scientific Calculator", price: 180, location: "KNUST, Kumasi", delivery: 25, emoji: "🧮", category: "Education", phone: "0240000000" },
    { id: 11, name: "School Backpack", price: 220, location: "Tema", delivery: 30, emoji: "🎒", category: "Education", phone: "0240000000" },
  ];

  const products = [...myProducts, ...sampleProducts];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  function whatsappLink(product) {
    let phone = (product.phone || "0240000000").replace(/\D/g, "");
    if (phone.startsWith("0")) phone = "233" + phone.slice(1);
    const message = "Hi, I saw your " + product.name + " for GH₵" + product.price + " on KINSKID'S Market. Is it available?";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black">
      <header className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white text-green-700 font-bold text-2xl w-11 h-11 rounded-full flex items-center justify-center">K</div>
            <h1 className="text-2xl font-bold">KINSKID'S Market</h1>
          </div>
          <Link href="/sell" className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-full">+ Sell</Link>
        </div>

        <p className="text-sm mt-1">Buy and sell anything in Ghana</p>

        <nav className="flex gap-2 mt-3 font-bold text-sm flex-wrap">
          <Link href="/" className="bg-white text-green-700 px-4 py-2 rounded-full">Home</Link>
          <Link href="/sell" className="bg-yellow-400 text-black px-4 py-2 rounded-full">Sell</Link>
          {loggedIn ? (
            <button onClick={signOut} className="bg-red-600 text-white px-4 py-2 rounded-full">Sign Out</button>
          ) : (
            <>
              <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-full">Login</Link>
              <Link href="/register" className="bg-purple-600 text-white px-4 py-2 rounded-full">Register</Link>
            </>
          )}
        </nav>

        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="mt-3 w-full p-3 rounded text-black bg-white" />
      </header>

      <div className="p-4 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)} className={category === cat ? "bg-green-700 text-white px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow"}>
            {cat}
          </button>
        ))}
      </div>

      <section className="px-4 pb-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl p-4 shadow">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded" />
            ) : (
              <div className="text-6xl text-center py-6">{product.emoji}</div>
            )}
            <h2 className="font-bold mt-2">{product.name}</h2>
            <p className="text-green-700 font-bold">GH₵ {product.price}</p>
            <p className="text-sm text-gray-500">{product.location}</p>
            <p className="text-sm text-gray-500">Delivery: {product.delivery === 0 ? "Free" : "GH₵ " + product.delivery}</p>
            <a href={whatsappLink(product)} target="_blank" className="mt-3 block text-center w-full bg-green-700 text-white py-2 rounded">Chat Seller</a>
            {myProducts.some((p) => p.id === product.id) && (
              <button onClick={() => deleteProduct(product.id)} className="mt-2 w-full bg-red-600 text-white py-2 rounded">Delete</button>
            )}
          </div>
        ))}
      </section>

      {filteredProducts.length === 0 && <p className="text-center text-gray-500 pb-8">No product found</p>}
    </main>
  );
}