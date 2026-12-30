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
    { id: 2, name: "Samsung Galaxy A54", price: 3200, location: "Circle, Accra", delivery: 25, emoji: "📱", category: "Phones", phone: "0240000000" },
    { id: 3, name: "Tecno Spark 20", price: 1450, location: "Kumasi", delivery: 40, emoji: "📱", category: "Phones", phone: "0240000000" },
    { id: 4, name: "Infinix Hot 40", price: 1650, location: "Tema", delivery: 30, emoji: "📱", category: "Phones", phone: "0240000000" },
    { id: 5, name: "iPhone 11", price: 2800, location: "Spintex, Accra", delivery: 30, emoji: "📱", category: "Phones", phone: "0240000000" },

    { id: 6, name: "Nike Sneakers", price: 650, location: "Makola, Accra", delivery: 20, emoji: "👟", category: "Fashion", phone: "0240000000" },
    { id: 7, name: "Ladies Handbag", price: 280, location: "Kumasi", delivery: 45, emoji: "👜", category: "Fashion", phone: "0240000000" },
    { id: 8, name: "Men Polo Shirt", price: 150, location: "Osu, Accra", delivery: 20, emoji: "👕", category: "Fashion", phone: "0240000000" },
    { id: 9, name: "Ankara Dress", price: 350, location: "Takoradi", delivery: 50, emoji: "👗", category: "Fashion", phone: "0240000000" },
    { id: 10, name: "Jeans Trousers", price: 220, location: "Madina, Accra", delivery: 25, emoji: "👖", category: "Fashion", phone: "0240000000" },

    { id: 11, name: "Samsung TV 43 inch", price: 3200, location: "Spintex, Accra", delivery: 80, emoji: "📺", category: "Electronics", phone: "0240000000" },
    { id: 12, name: "HP Laptop", price: 5200, location: "Legon, Accra", delivery: 0, emoji: "💻", category: "Electronics", phone: "0240000000" },
    { id: 13, name: "Bluetooth Speaker", price: 450, location: "Circle, Accra", delivery: 20, emoji: "🔊", category: "Electronics", phone: "0240000000" },
    { id: 14, name: "AirPods Pro", price: 850, location: "Osu, Accra", delivery: 20, emoji: "🎧", category: "Electronics", phone: "0240000000" },
    { id: 15, name: "Microwave Oven", price: 1400, location: "Tema", delivery: 60, emoji: "🍽️", category: "Electronics", phone: "0240000000" },

    { id: 16, name: "Sofa Set", price: 7800, location: "Tema", delivery: 200, emoji: "🛋️", category: "Home", phone: "0240000000" },
    { id: 17, name: "Double Bed Frame", price: 3500, location: "Kumasi", delivery: 150, emoji: "🛏️", category: "Home", phone: "0240000000" },
    { id: 18, name: "Dining Table Set", price: 4200, location: "East Legon, Accra", delivery: 180, emoji: "🪑", category: "Home", phone: "0240000000" },
    { id: 19, name: "Wardrobe 3 Door", price: 4800, location: "Spintex, Accra", delivery: 200, emoji: "🚪", category: "Home", phone: "0240000000" },
    { id: 20, name: "Ceiling Fan", price: 650, location: "Madina, Accra", delivery: 40, emoji: "🌀", category: "Home", phone: "0240000000" },

    { id: 21, name: "Toyota Corolla 2018", price: 185000, location: "Accra", delivery: 0, emoji: "🚗", category: "Cars", phone: "0240000000" },
    { id: 22, name: "Honda Civic 2017", price: 165000, location: "Kumasi", delivery: 0, emoji: "🚙", category: "Cars", phone: "0240000000" },
    { id: 23, name: "Hyundai Elantra 2019", price: 195000, location: "Tema", delivery: 0, emoji: "🚗", category: "Cars", phone: "0240000000" },
    { id: 24, name: "Kia Rio 2016", price: 120000, location: "Takoradi", delivery: 0, emoji: "🚘", category: "Cars", phone: "0240000000" },
    { id: 25, name: "Toyota RAV4 2020", price: 380000, location: "East Legon, Accra", delivery: 0, emoji: "🚙", category: "Cars", phone: "0240000000" },

    { id: 26, name: "Shea Butter Cream", price: 80, location: "Tamale", delivery: 35, emoji: "🧴", category: "Beauty", phone: "0240000000" },
    { id: 27, name: "Hair Wig 20 inch", price: 950, location: "Makola, Accra", delivery: 25, emoji: "💇‍♀️", category: "Beauty", phone: "0240000000" },
    { id: 28, name: "Perfume 100ml", price: 320, location: "Osu, Accra", delivery: 20, emoji: "🌸", category: "Beauty", phone: "0240000000" },
    { id: 29, name: "Makeup Kit", price: 280, location: "Kumasi", delivery: 40, emoji: "💄", category: "Beauty", phone: "0240000000" },
    { id: 30, name: "Beard Oil", price: 95, location: "Circle, Accra", delivery: 20, emoji: "🧔", category: "Beauty", phone: "0240000000" },

    { id: 31, name: "Bag of Rice 25kg", price: 720, location: "Makola, Accra", delivery: 50, emoji: "🍚", category: "Food", phone: "0240000000" },
    { id: 32, name: "Palm Oil 5 Litres", price: 260, location: "Kumasi", delivery: 45, emoji: "🫒", category: "Food", phone: "0240000000" },
    { id: 33, name: "Fresh Tilapia (5 pcs)", price: 180, location: "Tema", delivery: 30, emoji: "🐟", category: "Food", phone: "0240000000" },
    { id: 34, name: "Shito Jar Large", price: 75, location: "Osu, Accra", delivery: 20, emoji: "🌶️", category: "Food", phone: "0240000000" },
    { id: 35, name: "Honey 1 Litre", price: 140, location: "Ho", delivery: 40, emoji: "🍯", category: "Food", phone: "0240000000" },

    { id: 36, name: "Football Boots", price: 420, location: "Kumasi", delivery: 40, emoji: "⚽", category: "Sports", phone: "0240000000" },
    { id: 37, name: "Dumbbells 10kg Pair", price: 550, location: "Accra", delivery: 50, emoji: "🏋️", category: "Sports", phone: "0240000000" },
    { id: 38, name: "Yoga Mat", price: 160, location: "Legon, Accra", delivery: 25, emoji: "🧘", category: "Sports", phone: "0240000000" },
    { id: 39, name: "Bicycle Mountain", price: 2400, location: "Tema", delivery: 100, emoji: "🚲", category: "Sports", phone: "0240000000" },
    { id: 40, name: "Ghana Jersey", price: 250, location: "Makola, Accra", delivery: 20, emoji: "🇬🇭", category: "Sports", phone: "0240000000" },

    { id: 41, name: "Baby Diapers Pack", price: 185, location: "Madina, Accra", delivery: 25, emoji: "👶", category: "Baby & Kids", phone: "0240000000" },
    { id: 42, name: "Kids Shoes", price: 180, location: "Kumasi", delivery: 35, emoji: "👟", category: "Baby & Kids", phone: "0240000000" },
    { id: 43, name: "Baby Stroller", price: 1250, location: "Spintex, Accra", delivery: 70, emoji: "🍼", category: "Baby & Kids", phone: "0240000000" },
    { id: 44, name: "Children Toy Car", price: 220, location: "Tema", delivery: 30, emoji: "🧸", category: "Baby & Kids", phone: "0240000000" },
    { id: 45, name: "Kids School Bag", price: 190, location: "Accra", delivery: 25, emoji: "🎒", category: "Baby & Kids", phone: "0240000000" },

    { id: 46, name: "Cement Bag 50kg", price: 115, location: "Tema", delivery: 30, emoji: "🏗️", category: "Building", phone: "0240000000" },
    { id: 47, name: "Iron Rods Bundle", price: 1850, location: "Kumasi", delivery: 150, emoji: "🔩", category: "Building", phone: "0240000000" },
    { id: 48, name: "Wall Paint 20 Litres", price: 680, location: "Spintex, Accra", delivery: 60, emoji: "🎨", category: "Building", phone: "0240000000" },
    { id: 49, name: "Floor Tiles Box", price: 320, location: "Accra", delivery: 70, emoji: "🧱", category: "Building", phone: "0240000000" },
    { id: 50, name: "Roofing Sheets Pack", price: 2400, location: "Takoradi", delivery: 180, emoji: "🏠", category: "Building", phone: "0240000000" },

    { id: 51, name: "Fertilizer Bag 50kg", price: 520, location: "Kumasi", delivery: 80, emoji: "🌱", category: "Agriculture", phone: "0240000000" },
    { id: 52, name: "Maize Seeds 10kg", price: 340, location: "Tamale", delivery: 70, emoji: "🌽", category: "Agriculture", phone: "0240000000" },
    { id: 53, name: "Day Old Chicks (50)", price: 750, location: "Sunyani", delivery: 90, emoji: "🐣", category: "Agriculture", phone: "0240000000" },
    { id: 54, name: "Knapsack Sprayer", price: 420, location: "Ho", delivery: 55, emoji: "🚿", category: "Agriculture", phone: "0240000000" },
    { id: 55, name: "Cocoa Seedlings (20)", price: 300, location: "Koforidua", delivery: 60, emoji: "🌿", category: "Agriculture", phone: "0240000000" },

    { id: 56, name: "A4 Exercise Books (12 pack)", price: 85, location: "Legon, Accra", delivery: 15, emoji: "📚", category: "Education", phone: "0240000000" },
    { id: 57, name: "Blue Pens (50 pack)", price: 60, location: "Makola, Accra", delivery: 15, emoji: "🖊️", category: "Education", phone: "0240000000" },
    { id: 58, name: "HB Pencils (24 pack)", price: 35, location: "Kumasi", delivery: 20, emoji: "✏️", category: "Education", phone: "0240000000" },
    { id: 59, name: "Scientific Calculator", price: 180, location: "KNUST, Kumasi", delivery: 25, emoji: "🧮", category: "Education", phone: "0240000000" },
    { id: 60, name: "School Backpack", price: 220, location: "Tema", delivery: 30, emoji: "🎒", category: "Education", phone: "0240000000" },

    { id: 61, name: "Plumber Service", price: 200, location: "Accra", delivery: 0, emoji: "🔧", category: "Services", phone: "0240000000" },
    { id: 62, name: "Electrician Service", price: 250, location: "Kumasi", delivery: 0, emoji: "💡", category: "Services", phone: "0240000000" },
    { id: 63, name: "House Cleaning", price: 350, location: "East Legon, Accra", delivery: 0, emoji: "🧹", category: "Services", phone: "0240000000" },
    { id: 64, name: "Car Mechanic", price: 300, location: "Tema", delivery: 0, emoji: "🔩", category: "Services", phone: "0240000000" },
    { id: 65, name: "Hair Braiding", price: 180, location: "Madina, Accra", delivery: 0, emoji: "💇‍♀️", category: "Services", phone: "0240000000" },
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
          <button key={cat} onClick={() => setCategory(cat)} className={category === cat ? "bg-green-700 text-white px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow"}>{cat}</button>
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