"use client";
import { useState } from "react";

const SUPABASE_URL = "https://mjkczgjwyreavhxzowim.supabase.co";
const SUPABASE_KEY = "sb_publishable_7sNxsxXCy_j5CP-tgtQCzQ_3EWdDLEo";
const categories = ["Electronics", "Fashion", "Home & Living", "Vehicles", "Phones & Tablets", "Beauty", "Sports", "Agriculture", "Services", "Other"];

const subcategories = {
  Electronics: ["TVs", "Laptops", "Fridges", "Air Conditioners", "Generators", "Other"],
  Fashion: ["Men's Clothing", "Women's Clothing", "Shoes", "Bags", "Watches", "Other"],
  "Home & Living": ["Furniture", "Kitchen", "Bedding", "Decor", "Other"],
  Vehicles: ["Cars", "Motorbikes", "Bicycles", "Parts", "Other"],
  "Phones & Tablets": ["Smartphones", "Tablets", "Accessories", "Other"],
  Beauty: ["Skincare", "Hair", "Makeup", "Perfume", "Other"],
  Sports: ["Fitness", "Football", "Bicycles", "Other"],
  Agriculture: ["Seeds", "Tools", "Livestock", "Other"],
  Services: ["Repairs", "Cleaning", "Transport", "Other"],
  Other: ["Other"],
};

const ghanaLocations = {
  "Greater Accra": { Accra: ["Osu", "Madina", "Kasoa", "Tema", "Ashaiman", "Spintex", "East Legon", "Achimota"] },
  Ashanti: { Kumasi: ["Asokwa", "Bantama", "Suame", "KNUST", "Ejisu", "Obuasi"] },
  Northern: { Tamale: ["Tamale Central", "Sagnarigu", "Yendi"] },
  Western: { "Sekondi-Takoradi": ["Takoradi", "Sekondi", "Effia"] },
  Central: { "Cape Coast": ["Cape Coast", "Elmina", "Winneba"] },
  Eastern: { Koforidua: ["Koforidua", "Nkawkaw", "Nsawam"] },
  Volta: { Ho: ["Ho", "Hohoe", "Keta"] },
  Bono: { Sunyani: ["Sunyani", "Berekum", "Techiman"] },
  "Upper West": { Wa: ["Wa", "Lawra"] },
  "Upper East": { Bolgatanga: ["Bolgatanga", "Navrongo", "Bawku"] },
};

export default function SellPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [region, setRegion] = useState("");
  const [district, setDistrict] = useState("");
  const [town, setTown] = useState("");
  const [delivery, setDelivery] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [subcategory, setSubcategory] = useState("TVs");
  const [emoji, setEmoji] = useState("📦");
  const [image, setImage] = useState("");
  const [posting, setPosting] = useState(false);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 800 / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        setImage(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !price || !region || !district || !town || !phone) {
      alert("Please fill in name, price, region, district, town, and phone.");
      return;
    }
    setPosting(true);
    const productToSave = {
      name: name,
      price: Number(price),
      region: region,
      district: district,
      town: town,
      location: town + ", " + district + ", " + region,
      delivery: delivery ? Number(delivery) : 0,
      phone: phone,
      description: description,
      category: category,
      subcategory: subcategory,
      image: image,
    };
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(productToSave),
      });
      const text = await res.text();
      if (!res.ok) {
        alert("Error " + res.status + ": " + text);
        setPosting(false);
        return;
      }
      alert("Product posted successfully!");
      window.location.href = "/";
    } catch (err) {
      alert("Network error: " + err.message);
      setPosting(false);
    }
  }

  const districts = region ? Object.keys(ghanaLocations[region]) : [];
  const towns = region && district ? ghanaLocations[region][district] : [];
  const input = { width: "100%", padding: "12px", marginBottom: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px", boxSizing: "border-box" };

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>Sell a Product</h1>
      <form onSubmit={handleSubmit}>
        <input style={input} placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={input} type="number" placeholder="Price (GH₵)" value={price} onChange={(e) => setPrice(e.target.value)} />
        <select style={input} value={category} onChange={(e) => { setCategory(e.target.value); setSubcategory(subcategories[e.target.value][0]); }}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select style={input} value={subcategory} onChange={(e) => setSubcategory(e.target.value)}>
          {subcategories[category].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select style={input} value={region} onChange={(e) => { setRegion(e.target.value); setDistrict(""); setTown(""); }}>
          <option value="">Select region</option>
          {Object.keys(ghanaLocations).map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <select style={input} value={district} onChange={(e) => { setDistrict(e.target.value); setTown(""); }}>
          <option value="">Select district</option>
          {districts.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select style={input} value={town} onChange={(e) => setTown(e.target.value)}>
          <option value="">Select town</option>
          {towns.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <input style={input} type="number" placeholder="Delivery fee (GH₵)" value={delivery} onChange={(e) => setDelivery(e.target.value)} />
        <input style={input} type="tel" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input style={input} type="text" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={input} placeholder="Emoji" value={emoji} onChange={(e) => setEmoji(e.target.value)} />
        <textarea style={input} placeholder="Description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        <input style={input} type="file" accept="image/*" onChange={handleImage} />
        {image && <img src={image} alt="Preview" style={{ width: "100%", borderRadius: "8px", marginBottom: "12px" }} />}
        <button type="submit" disabled={posting} style={{ width: "100%", padding: "14px", background: "#16a34a", color: "white", border: "none", borderRadius: "8px", fontSize: "16px" }}>
          {posting ? "Posting..." : "Post Product"}
        </button>
      </form>
    </main>
  );
}
