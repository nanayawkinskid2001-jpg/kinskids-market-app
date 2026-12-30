"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [myProducts, setMyProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myProducts") || "[]");
       if (saved) setMyProducts(saved);
  }, []);

  function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;
    const updated = myProducts.filter((p) => p.id !== id);
    setMyProducts(updated);
    localStorage.setItem("myProducts", JSON.stringify(updated));
    setSelected(null);
  }

  const categories = ["All", "Phones", "Fashion", "Electronics", "Home", "Cars", "Beauty", "Food", "Sports", "Baby & Kids", "Building", "Agriculture", "Education", "Services"];

  const sampleProducts = [
    { id: 1, name: "iPhone 13", description: "128GB, battery health 89%, no crack, comes with charger and case.", price: 4500, location: "Osu, Accra", delivery: 30, emoji: "📱", category: "Phones", phone: "0240000000", email: "seller@example.com" },
    { id: 2, name: "Nike Sneakers", description: "Size 42, original, worn only twice.", price: 650, location: "Makola, Accra", delivery: 20, emoji: "👟", category: "Fashion", phone: "0240000000", email: "seller@example.com" },
    { id: 3, name: "Samsung TV 43 inch", description: "Smart TV, 4K, Netflix and YouTube working.", price: 3200, location: "Spintex, Accra", delivery: 80, emoji: "📺", category: "Electronics", phone: "0240000000", email: "seller@example.com" },
    { id: 4, name: "Ladies Handbag", description: "Quality leather handbag, black colour.", price: 280, location: "Kumasi", delivery: 45, emoji: "👜", category: "Fashion", phone: "0240000000", email: "seller@example.com" },
    { id: 5, name: "HP Laptop", description: "Core i5, 8GB RAM, 256GB SSD, good for school and office.", price: 5200, location: "Legon, Accra", delivery: 0, emoji: "💻", category: "Electronics", phone: "0240000000", email: "seller@example.com" },
    { id: 6, name: "Sofa Set", description: "5 seater sofa, very comfortable, neat.", price: 7800, location: "Tema", delivery: 200, emoji: "🛋️", category: "Home", phone: "0240000000", email: "seller@example.com" },
    { id: 7, name: "A4 Exercise Books (12 pack)", description: "12 pieces, 80 leaves each, good for school.", price: 85, location: "Legon, Accra", delivery: 15, emoji: "📚", category: "Education", phone: "0240000000", email: "seller@example.com" },
    { id: 8, name: "Blue Pens (50 pack)", description: "50 blue pens in one pack.", price: 60, location: "Makola, Accra", delivery: 15, emoji: "🖊️", category: "Education", phone: "0240000000", email: "seller@example.com" },
    { id: 9, name: "HB Pencils (24 pack)", description: "24 HB pencils with eraser.", price: 35, location: "Kumasi", delivery: 20, emoji: "✏️", category: "Education", phone: "0240000000", email: "seller@example.com" },
    { id: 10, name: "Scientific Calculator", description: "Casio fx-991, good for SHS and university.", price: 180, location: "KNUST, Kumasi", delivery: 25, emoji: "🧮", category: "Education", phone: "0240000000", email: "seller@example.com" },
    { id: 11, name: "School Backpack", description: "Strong backpack, many pockets, waterproof.", price: 220, location: "Tema", delivery: 30, emoji: "🎒", category: "Education", phone: "0240000000", email: "seller@example.com" },
  ];

  const products = [...myProducts, ...sampleProducts];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  function cleanPhone(product) {
    return (product.phone || "0240000000").replace(/\D/g, "");
  }

  function whatsappLink(product) {
    let phone = cleanPhone(product);
    if (phone.startsWith("0")) phone = "233" + phone.slice(1);
    const message = `Hi, I saw your ${product.name} for GH₵${product.price} on KINSKID'S Market. Is it available?`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function smsLink(product) {
    const message = `Hi, I saw your ${product.name} for GH₵${product.price} on KINSKID'S Market. Is it available?`;
    return `sms:${cleanPhone(product)}?&body=${encodeURIComponent(message)}`;
  }

  function emailLink(product) {
    const subject = `I want to buy your ${product.name}`;
    const body = `Hi, I saw your ${product.name} for GH₵${product.price} on KINSKID'S Market. Is it available?`;
    return `mailto:${product.email || "seller@example.com"}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black">
      <header className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white text-green-700 font-bold text-2xl w-11 h-11 rounded-full flex items-center justify-center">K</div>
            <h1 className="text-2xl font-bold">KINSKID'S Market</h1>
          </div>
          <Link href="/sell" className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-full">
            + Sell
          </Link>
        </div>
        <nav className="flex flex-wrap gap-2 mt-3">
  <Link href="/" className="bg-white text-green-700 px-4 py-2 rounded-full font-bold">Home</Link>
  <Link href="/sell" className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold">Sell</Link>
  <Link href="/login" className="bg-white text-green-700 px-4 py-2 rounded-full font-bold">Login</Link>
  <Link href="/register" className="bg-white text-green-700 px-4 py-2 rounded-full font-bold">Register</Link>
</nav>
        <p className="text-sm mt-1">Buy and sell anything in Ghana</p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="mt-3 w-full p-3 rounded text-black bg-white"
        />
      </header>

      <div className="p-4 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={
              category === cat
                ? "bg-green-700 text-white px-4 py-2 rounded-full"
                : "bg-white text-black px-4 py-2 rounded-full shadow"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="px-4 pb-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl p-4 shadow">
            <div onClick={() => setSelected(product)} className="cursor-pointer">
              {product.image ? (
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded" />
              ) : (
                <div className="text-6xl text-center py-6">{product.emoji}</div>
              )}
              <h2 className="font-bold mt-2">{product.name}</h2>
              <p className="text-green-700 font-bold">GH₵ {product.price}</p>
              <p className="text-sm text-gray-500">{product.location}</p>
              <p className="text-sm text-gray-500">
                Delivery: {product.delivery === 0 ? "Free" : `GH₵ ${product.delivery}`}
              </p>
            </div>

            <button onClick={() => setSelected(product)} className="mt-3 w-full bg-yellow-400 text-black font-bold py-2 rounded text-sm">
              View Details
            </button>

            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <a href={`tel:${cleanPhone(product)}`} className="text-center bg-blue-600 text-white py-2 rounded">📞 Call</a>
              <a href={whatsappLink(product)} target="_blank" className="text-center bg-green-700 text-white py-2 rounded">💬 WhatsApp</a>
              <a href={smsLink(product)} className="text-center bg-purple-600 text-white py-2 rounded">✉️ Text SMS</a>
              <a href={emailLink(product)} className="text-center bg-gray-700 text-white py-2 rounded">📧 Email</a>
            </div>

            {myProducts.some((p) => p.id === product.id) && (
              <button onClick={() => deleteProduct(product.id)} className="mt-2 w-full bg-red-600 text-white py-2 rounded text-sm">
                🗑️ Delete My Product
              </button>
            )}
          </div>
        ))}
      </section>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 pb-8">No product found</p>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-5 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelected(null)} className="float-right text-2xl font-bold">×</button>
            {selected.image ? (
              <img src={selected.image} alt={selected.name} className="w-full h-64 object-cover rounded-xl" />
            ) : (
              <div className="text-8xl text-center py-6">{selected.emoji}</div>
            )}
            <h2 className="text-2xl font-bold mt-3">{selected.name}</h2>
            <p className="text-gray-500">{selected.category} • {selected.location}</p>

            {selected.description && (
              <div className="mt-3">
                <p className="font-bold">Description</p>
                <p className="text-gray-700 whitespace-pre-wrap">{selected.description}</p>
              </div>
            )}

            <div className="mt-4 bg-gray-100 rounded-xl p-4 space-y-1">
              <p>Price: <b>GH₵ {selected.price}</b></p>
              <p>Delivery: <b>{selected.delivery === 0 ? "Free" : `GH₵ ${selected.delivery}`}</b></p>
              <p className="text-lg text-green-700">Total: <b>GH₵ {selected.price + selected.delivery}</b></p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={`tel:${cleanPhone(selected)}`} className="text-center bg-blue-600 text-white py-3 rounded">📞 Call</a>
              <a href={whatsappLink(selected)} target="_blank" className="text-center bg-green-700 text-white py-3 rounded">💬 WhatsApp</a>
              <a href={smsLink(selected)} className="text-center bg-purple-600 text-white py-3 rounded">✉️ Text SMS</a>
              <a href={emailLink(selected)} className="text-center bg-gray-700 text-white py-3 rounded">📧 Email</a>
            </div>

            <button onClick={() => setSelected(null)} className="mt-3 w-full border py-3 rounded">
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}