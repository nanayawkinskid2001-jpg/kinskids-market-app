"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SUPABASE_URL = "https://mjkczgjwyreavhxzowim.supabase.co";
const SUPABASE_KEY = "sb_publishable_7sNxsxXCy_j5CP-tgtQCzQ_3EWdDLEo";

const ghanaLocations = {
  "Greater Accra": ["Ablekuma Central", "Ablekuma North", "Ablekuma West", "Accra Metropolitan", "Ada East", "Ada West", "Adentan", "Ashaiman", "Ayawaso Central", "Ayawaso East", "Ayawaso North", "Ayawaso West", "Ga Central", "Ga East", "Ga North", "Ga South", "Ga West", "Korle Klottey", "Kpone Katamanso", "Krowor", "La Dade Kotopon", "La Nkwantanang Madina", "Ledzokuku", "Ningo Prampram", "Okaikwei North", "Shai Osudoku", "Tema Metropolitan", "Tema West", "Weija Gbawe"],
  "Ashanti": ["Adansi Asokwa", "Adansi North", "Adansi South", "Afigya Kwabre North", "Afigya Kwabre South", "Ahafo Ano North", "Ahafo Ano South East", "Ahafo Ano South West", "Akrofuom", "Amansie Central", "Amansie South", "Amansie West", "Asante Akim Central", "Asante Akim North", "Asante Akim South", "Asokore Mampong", "Asokwa", "Atwima Kwanwoma", "Atwima Mponua", "Atwima Nwabiagya", "Atwima Nwabiagya North", "Bekwai", "Bosome Freho", "Bosomtwe", "Ejisu", "Ejura Sekyedumase", "Juaben", "Kwabre East", "Kwadaso", "Kumasi Metropolitan", "Mampong", "Obuasi East", "Obuasi Municipal", "Offinso Municipal", "Offinso North", "Oforikrom", "Old Tafo", "Sekyere Afram Plains", "Sekyere Central", "Sekyere East", "Sekyere Kumawu", "Sekyere South", "Suame"],
  "Eastern": ["Abuakwa North", "Abuakwa South", "Achiase", "Akuapem North", "Akuapem South", "Akyemansa", "Asene Manso Akroso", "Asuogyaman", "Atiwa East", "Atiwa West", "Ayensuano", "Birim Central", "Birim North", "Birim South", "Denkyembour", "Fanteakwa North", "Fanteakwa South", "Kwaebibirem", "Kwahu Afram Plains North", "Kwahu Afram Plains South", "Kwahu East", "Kwahu South", "Kwahu West", "Lower Manya Krobo", "New Juaben North", "New Juaben South", "Nsawam Adoagyiri", "Okere", "Suhum", "Upper Manya Krobo", "Upper West Akim", "West Akim", "Yilo Krobo"],
  "Central": ["Abura Asebu Kwamankese", "Agona East", "Agona West", "Ajumako Enyan Essiam", "Asikuma Odoben Brakwa", "Assin Central", "Assin North", "Assin South", "Awutu Senya East", "Awutu Senya West", "Cape Coast Metropolitan", "Effutu", "Ekumfi", "Gomoa Central", "Gomoa East", "Gomoa West", "Komenda Edina Eguafo Abirem", "Mfantseman", "Twifo Atti Morkwa", "Twifo Hemang Lower Denkyira", "Upper Denkyira East", "Upper Denkyira West"],
  "Western": ["Ahanta West", "Amenfi Central", "Amenfi East", "Amenfi West", "Effia Kwesimintsim", "Ellembelle", "Jomoro", "Mpohor", "Nzema East", "Prestea Huni Valley", "Sekondi Takoradi Metropolitan", "Shama", "Tarkwa Nsuaem", "Wassa East"],
  "Western North": ["Aowin", "Bia East", "Bia West", "Bibiani Anhwiaso Bekwai", "Bodi", "Juaboso", "Sefwi Akontombra", "Sefwi Wiawso", "Suaman"],
  "Volta": ["Adaklu", "Afadzato South", "Agotime Ziope", "Akatsi North", "Akatsi South", "Anloga", "Central Tongu", "Ho Municipal", "Ho West", "Hohoe", "Keta", "Ketu North", "Ketu South", "Kpando", "North Dayi", "North Tongu", "South Dayi", "South Tongu"],
  "Oti": ["Biakoye", "Guan", "Jasikan", "Kadjebi", "Krachi East", "Krachi Nchumuru", "Krachi West", "Nkwanta North", "Nkwanta South"],
  "Bono": ["Banda", "Berekum East", "Berekum West", "Dormaa Central", "Dormaa East", "Dormaa West", "Jaman North", "Jaman South", "Sunyani Municipal", "Sunyani West", "Tain", "Wenchi"],
  "Bono East": ["Atebubu Amantin", "Kintampo North", "Kintampo South", "Nkoranza North", "Nkoranza South", "Pru East", "Pru West", "Sene East", "Sene West", "Techiman Municipal", "Techiman North"],
  "Ahafo": ["Asunafo North", "Asunafo South", "Asutifi North", "Asutifi South", "Tano North", "Tano South"],
  "Northern": ["Gushegu", "Karaga", "Kpandai", "Kumbungu", "Mion", "Nanumba North", "Nanumba South", "Nanton", "Saboba", "Sagnarigu", "Savelugu", "Tamale Metropolitan", "Tatale Sanguli", "Tolon", "Yendi", "Zabzugu"],
  "Savannah": ["Bole", "Central Gonja", "East Gonja", "North East Gonja", "North Gonja", "Sawla Tuna Kalba", "West Gonja"],
  "North East": ["Bunkpurugu Nyankpanduri", "Chereponi", "East Mamprusi", "Mamprugu Moagduri", "West Mamprusi", "Yunyoo Nasuan"],
  "Upper East": ["Bawku Municipal", "Bawku West", "Binduri", "Bolgatanga East", "Bolgatanga Municipal", "Bongo", "Builsa North", "Builsa South", "Garu", "Kassena Nankana East", "Kassena Nankana West", "Nabdam", "Pusiga", "Talensi", "Tempane"],
  "Upper West": ["Daffiama Bussie Issa", "Jirapa", "Lambussie Karni", "Lawra", "Nadowli Kaleo", "Nandom", "Sissala East", "Sissala West", "Wa East", "Wa Municipal", "Wa West"],
};

export default function SellPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [region, setRegion] = useState("Greater Accra");
  const [district, setDistrict] = useState(ghanaLocations["Greater Accra"][0]);
  const [town, setTown] = useState("");
  const [delivery, setDelivery] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Phones");
  const [subcategory, setSubcategory] = useState("iPhone");
  const [emoji, setEmoji] = useState("🛍️");
  const [image, setImage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [posting, setPosting] = useState(false);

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

  async function handleSubmit(e) {
    e.preventDefault();
    setPosting(true);
    const newProduct = {
      name,
      price: Number(price),
      quantity: Math.max(1, Number(quantity || 1)),
      sold_out: false,
      region,
      district,
      town,
      location: town + ", " + district + ", " + region,
      delivery: Number(delivery || 0),
      phone,
      email,
      description,
      category,
      subcategory,
      image: image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=60&auto=format&fit=crop",
    };
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/products", {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: "Bearer " + SUPABASE_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(newProduct),
      });
      if (!res.ok) {
        const err = await res.text();
        alert("Supabase error: " + err);
        setPosting(false);
        return;
      }
    } catch (err) {
      alert("Network error: " + err.message);
      setPosting(false);
      return;
    }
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

        <label className="block font-bold text-sm">Quantity Available</label>
        <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Quantity e.g. 1, 5, 10" className="w-full border p-3 rounded" required />

        <label className="block font-bold text-sm">📍 Region</label>
        <select value={region} onChange={(e) => { setRegion(e.target.value); setDistrict(ghanaLocations[e.target.value][0]); }} className="w-full border p-3 rounded bg-green-50">
          {Object.keys(ghanaLocations).map((r) => <option key={r} value={r}>{r} Region</option>)}
        </select>

        <label className="block font-bold text-sm">📍 District</label>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full border p-3 rounded bg-green-50">
          {ghanaLocations[region].map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        <label className="block font-bold text-sm">📍 Town / Area</label>
        <input value={town} onChange={(e) => setTown(e.target.value)} placeholder="Town e.g. Madina, Osu, Spintex, Adum" className="w-full border p-3 rounded" required />

        <input type="number" value={delivery} onChange={(e) => setDelivery(e.target.value)} placeholder="Delivery fee GH₵ (0 = Free)" className="w-full border p-3 rounded" />

        <label className="block font-bold text-sm">📞 Phone / WhatsApp Number</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp number" className="w-full border p-3 rounded" required />

        <label className="block font-bold text-sm">📧 Email Address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address e.g. seller@gmail.com" className="w-full border p-3 rounded" required />

        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Product description" className="w-full border p-3 rounded" rows="3" />

        <label className="block font-bold text-sm">Category</label>
        <select value={category} onChange={(e) => { setCategory(e.target.value); setSubcategory(subcategories[e.target.value][0]); }} className="w-full border p-3 rounded bg-white">
          <option>Phones</option><option>Fashion</option><option>Electronics</option><option>Home</option><option>Cars</option><option>Beauty</option><option>Food</option><option>Sports</option><option>Baby & Kids</option><option>Building</option><option>Agriculture</option><option>Education</option><option>Services</option>
        </select>

        <label className="block font-bold text-sm">Subcategory</label>
        <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="w-full border p-3 rounded bg-yellow-50">
          {(subcategories[category] || ["Other"]).map((sub) => <option key={sub} value={sub}>{sub}</option>)}
        </select>

        <label className="block font-bold text-sm">Product Image</label>
        <input type="file" accept="image/*" onChange={handleImage} className="w-full border p-3 rounded" />
        {image && <img src={image} alt="Preview" className="w-full h-48 object-cover rounded" />}

        <label className="block font-bold text-sm">Emoji</label>
        <select value={emoji} onChange={(e) => setEmoji(e.target.value)} className="w-full border p-3 rounded bg-white">
          <option value="🛍️">🛍️ General</option><option value="📱">📱 Phone</option><option value="👟">👟 Fashion</option><option value="📺">📺 Electronics</option><option value="🚗">🚗 Car</option><option value="📚">📚 Education</option><option value="🍚">🍚 Food</option><option value="💄">💄 Beauty</option>
        </select>

        <button disabled={posting} className="w-full bg-green-700 text-white py-3 rounded font-bold">{posting ? "Posting..." : "Post Product"}</button>
      </form>
    </main>
  );
}