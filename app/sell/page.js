"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SellPage() {
   const router = useRouter();
    useEffect(() => {
    if (localStorage.getItem("kinskidLoggedIn") !== "yes") {
      alert("Please login first before selling");
      router.push("/login");
    }
  }, []);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [delivery, setDelivery] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Phones");
  const [emoji, setEmoji] = useState("🛍️");
  const [image, setImage] = useState("");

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
      delivery: Number(delivery),
      phone,
      email,
      description,
      category,
      emoji,
      image,
    };

    const oldProducts = JSON.parse(localStorage.getItem("myProducts") || "[]");
    localStorage.setItem("myProducts", JSON.stringify([newProduct, ...oldProducts]));

    alert("Product posted successfully!");
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black p-4">
      <h1 className="text-2xl font-bold mb-4">Sell on KINSKID'S Market</h1>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow space-y-3 max-w-lg mx-auto">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name, e.g. iPhone 14" required className="w-full p-3 border rounded" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description, e.g. 128GB, battery 89%, no crack, comes with charger" rows={4} className="w-full p-3 border rounded" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price in GH₵" type="number" required className="w-full p-3 border rounded" />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location, e.g. Osu, Accra" required className="w-full p-3 border rounded" />
        <input value={delivery} onChange={(e) => setDelivery(e.target.value)} placeholder="Delivery fee, 0 for free" type="number" required className="w-full p-3 border rounded" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp number, e.g. 0241234567" required className="w-full p-3 border rounded" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email, e.g. you@gmail.com" type="email" className="w-full p-3 border rounded" />

        <div className="border rounded p-3">
          <p className="text-sm font-bold mb-2">Product photo</p>
          <input type="file" accept="image/*" onChange={handleImage} className="w-full" />
          {image && <img src={image} alt="Preview" className="mt-3 w-full h-48 object-cover rounded" />}
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-3 border rounded bg-white">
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

        <select value={emoji} onChange={(e) => setEmoji(e.target.value)} className="w-full p-3 border rounded bg-white">
          <option value="🛍️">🛍️ General</option>
          <option value="📱">📱 Phone</option>
          <option value="👟">👟 Fashion</option>
          <option value="📺">📺 Electronics</option>
          <option value="🚗">🚗 Car</option>
          <option value="📚">📚 Education</option>
          <option value="🍚">🍚 Food</option>
          <option value="💄">💄 Beauty</option>
        </select>

        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">
          Post Product
        </button>
      </form>
    </main>
  );
}