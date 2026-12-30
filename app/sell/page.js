"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function SellPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [delivery, setDelivery] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Phones");
  const [subcategory, setSubcategory] = useState("iPhone");
  const [emoji, setEmoji] = useState("🛍️");
  const [image, setImage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const subcategories = {
    Phones: ["iPhone", "Samsung", "Tecno", "Infinix", "Nokia", "Itel", "Xiaomi", "Other"],
    Fashion: ["Shoes", "Bags", "Men", "Women", "Jeans", "Watches", "Other"],
    Electronics: ["TV", "Laptop", "Audio", "Kitchen", "Fridge", "AC", "Other"],
    Home: ["Sofa", "Beds", "Tables", "Wardrobes", "Fans", "Decor", "Other"],
    Cars: ["Toyota", "Honda", "Hyundai", "Kia", "Nissan", "SUV", "Other"],
    Beauty: ["Skincare", "Hair", "Perfume", "Makeup", "Men", "Other"],
    Food: ["Rice & Grains", "Oil", "Fish & Meat", "Spices", "Honey", "Drinks", "Other"],
    Sports: ["Football", "Gym", "Yoga", "Bicycle", "Jerseys", "Other"],
    "Baby & Kids": ["Diapers", "Shoes", "Strollers", "Toys", "Bags", "Clothes", "Other"],
    Building: ["Cement", "Iron Rods", "Paint", "Tiles", "Roofing", "Blocks", "Other"],
    Agriculture: ["Fertilizer", "Seeds", "Poultry", "Tools", "Seedlings", "Livestock", "Other"],
    Education: ["Books", "Pens", "Pencils", "Calculator", "Bags", "Other"],
    Services: ["Plumber", "Electrician", "Cleaning", "Mechanic", "Hair", "Catering", "Other"],
  };

  useEffect(() => {
    setLoggedIn(localStorage.getItem("kinskidLoggedIn") === "yes");
  }, []);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      location,
      delivery: Number(delivery || 0),
      phone,
      email,
      description,
      category,
      subcategory,
      emoji,
      image: image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=60&auto=format&fit=crop",
    };
    const saved = JSON.parse(localStorage.getItem("myProducts") || "[]");
    saved.unshift(newProduct);
    localStorage.setItem("myProducts", JSON.stringify(saved));
    alert("Product posted successfully!");
    window.location.href = "/";
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-gray-100 text-black p-6 text-center">
        <h1 className="text-3xl font-bold text-green-700">KINSKID'S Market</h1>
        <div className="bg-white rounded-2xl shadow p-6 mt-8 max-w-md mx-auto">
          <p className="text-5xl">🔒</p>
          <h2 className="text-2xl font-bold mt-3">Login Required</h2>
          <p className="text-gray-500 mt-2">You must login before you can sell a product.</p>
          <Link href="/login" className="mt-5 block bg-green-700 text-white font-bold py-3 rounded">Login</Link>
          <Link href="/register" className="mt-3 block bg-purple-600 text-white font-bold py-3 rounded">Register</Link>
          <Link href="/" className="mt-3 block bg-gray-200 font-bold py-3 rounded">Back Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-4">
      <h1 className="text-3xl font-bold text-green-700">Sell Product</h1>
      <p className="text-gray-500">Post your product on KINSKID'S Market</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 mt-4 space-y-3 max-w-xl mx-auto">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" className="w-full border p-3 rounded" required />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price GH₵" className="w-full border p-3 rounded" required />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location e.g. Osu, Accra" className="w-full border p-3 rounded" required />
        <input type="number" value={delivery} onChange={(e) => setDelivery(e.target.value)} placeholder="Delivery fee GH₵ (0 = Free)" className="w-full border p-3 rounded" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp number" className="w-full border p-3 rounded" required />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full border p-3 rounded" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Product description" className="w-full border p-3 rounded" rows="3" />

        <label className="block font-bold text-sm">Category</label>
        <select value={category} onChange={(e) => { setCategory(e.target.value); setSubcategory(subcategories[e.target.value][0]); }} className="w-full border p-3 rounded bg-white">
          <option>Phones</option>
          <option>Fashion</option>
          <option>Electronics</option>
          <option>Home</option>
          <option>Cars</option>
          <option>Beauty</option>
          <option>Food</option>
          <option>Sports</option>
          <option>Baby & Kids</option>
          <option>Building</option>
          <option>Agriculture</option>
          <option>Education</option>
          <option>Services</option>
        </select>

        <label className="block font-bold text-sm">Subcategory</label>
        <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="w-full border p-3 rounded bg-yellow-50">
          {(subcategories[category] || ["Other"]).map((sub) => (
            <option key={sub} value={sub}>{sub}</option>
          ))}
        </select>

        <label className="block font-bold text-sm">Product Image</label>
        <input type="file" accept="image/*" onChange={handleImage} className="w-full border p-3 rounded" />
        {image && <img src={image} alt="Preview" className="w-full h-48 object-cover rounded" />}

        <label className="block font-bold text-sm">Emoji</label>
        <select value={emoji} onChange={(e) => setEmoji(e.target.value)} className="w-full border p-3 rounded bg-white">
          <option value="🛍️">🛍️ General</option>
          <option value="📱">📱 Phone</option>
          <option value="👟">👟 Fashion</option>
          <option value="📺">📺 Electronics</option>
          <option value="🚗">🚗 Car</option>
          <option value="📚">📚 Education</option>
          <option value="🍚">🍚 Food</option>
          <option value="💄">💄 Beauty</option>
        </select>

        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Post Product</button>
      </form>
    </main>
  );
}