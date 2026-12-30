"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [myProducts, setMyProducts] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [visible, setVisible] = useState(12);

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
    { id: 1, name: "iPhone 13", price: 4500, location: "Osu, Accra", delivery: 30, image: "https://loremflickr.com/300/225/iphone?lock=1", category: "Phones", phone: "0240000000" },
    { id: 2, name: "Samsung Galaxy A54", price: 3200, location: "Circle, Accra", delivery: 25, image: "https://loremflickr.com/300/225/smartphone?lock=2", category: "Phones", phone: "0240000000" },
    { id: 3, name: "Tecno Spark 20", price: 1450, location: "Kumasi", delivery: 40, image: "https://loremflickr.com/300/225/mobile,phone?lock=3", category: "Phones", phone: "0240000000" },
    { id: 4, name: "Infinix Hot 40", price: 1650, location: "Tema", delivery: 30, image: "https://loremflickr.com/300/225/android,phone?lock=4", category: "Phones", phone: "0240000000" },
    { id: 5, name: "iPhone 11", price: 2800, location: "Spintex, Accra", delivery: 30, image: "https://loremflickr.com/300/225/iphone,apple?lock=5", category: "Phones", phone: "0240000000" },
    { id: 6, name: "Nike Sneakers", price: 650, location: "Makola, Accra", delivery: 20, image: "https://loremflickr.com/300/225/sneakers?lock=6", category: "Fashion", phone: "0240000000" },
    { id: 7, name: "Ladies Handbag", price: 280, location: "Kumasi", delivery: 45, image: "https://loremflickr.com/300/225/handbag?lock=7", category: "Fashion", phone: "0240000000" },
    { id: 8, name: "Men Polo Shirt", price: 150, location: "Osu, Accra", delivery: 20, image: "https://loremflickr.com/300/225/polo,shirt?lock=8", category: "Fashion", phone: "0240000000" },
    { id: 9, name: "Ankara Dress", price: 350, location: "Takoradi", delivery: 50, image: "https://loremflickr.com/300/225/african,dress?lock=9", category: "Fashion", phone: "0240000000" },
    { id: 10, name: "Jeans Trousers", price: 220, location: "Madina, Accra", delivery: 25, image: "https://loremflickr.com/300/225/jeans?lock=10", category: "Fashion", phone: "0240000000" },
    { id: 11, name: "Samsung TV 43 inch", price: 3200, location: "Spintex, Accra", delivery: 80, image: "https://loremflickr.com/300/225/television?lock=11", category: "Electronics", phone: "0240000000" },
    { id: 12, name: "HP Laptop", price: 5200, location: "Legon, Accra", delivery: 0, image: "https://loremflickr.com/300/225/laptop?lock=12", category: "Electronics", phone: "0240000000" },
    { id: 13, name: "Bluetooth Speaker", price: 450, location: "Circle, Accra", delivery: 20, image: "https://loremflickr.com/300/225/speaker?lock=13", category: "Electronics", phone: "0240000000" },
    { id: 14, name: "AirPods Pro", price: 850, location: "Osu, Accra", delivery: 20, image: "https://loremflickr.com/300/225/earbuds?lock=14", category: "Electronics", phone: "0240000000" },
    { id: 15, name: "Microwave Oven", price: 1400, location: "Tema", delivery: 60, image: "https://loremflickr.com/300/225/microwave?lock=15", category: "Electronics", phone: "0240000000" },
    { id: 16, name: "Sofa Set", price: 7800, location: "Tema", delivery: 200, image: "https://loremflickr.com/300/225/sofa?lock=16", category: "Home", phone: "0240000000" },
    { id: 17, name: "Double Bed Frame", price: 3500, location: "Kumasi", delivery: 150, image: "https://loremflickr.com/300/225/bedroom,bed?lock=17", category: "Home", phone: "0240000000" },
    { id: 18, name: "Dining Table Set", price: 4200, location: "East Legon, Accra", delivery: 180, image: "https://loremflickr.com/300/225/dining,table?lock=18", category: "Home", phone: "0240000000" },
    { id: 19, name: "Wardrobe 3 Door", price: 4800, location: "Spintex, Accra", delivery: 200, image: "https://loremflickr.com/300/225/wardrobe?lock=19", category: "Home", phone: "0240000000" },
    { id: 20, name: "Ceiling Fan", price: 650, location: "Madina, Accra", delivery: 40, image: "https://loremflickr.com/300/225/ceiling,fan?lock=20", category: "Home", phone: "0240000000" },
    { id: 21, name: "Toyota Corolla 2018", price: 185000, location: "Accra", delivery: 0, image: "https://loremflickr.com/300/225/toyota,corolla?lock=21", category: "Cars", phone: "0240000000" },
    { id: 22, name: "Honda Civic 2017", price: 165000, location: "Kumasi", delivery: 0, image: "https://loremflickr.com/300/225/honda,civic?lock=22", category: "Cars", phone: "0240000000" },
    { id: 23, name: "Hyundai Elantra 2019", price: 195000, location: "Tema", delivery: 0, image: "https://loremflickr.com/300/225/hyundai,car?lock=23", category: "Cars", phone: "0240000000" },
    { id: 24, name: "Kia Rio 2016", price: 120000, location: "Takoradi", delivery: 0, image: "https://loremflickr.com/300/225/kia,car?lock=24", category: "Cars", phone: "0240000000" },
    { id: 25, name: "Toyota RAV4 2020", price: 380000, location: "East Legon, Accra", delivery: 0, image: "https://loremflickr.com/300/225/suv,car?lock=25", category: "Cars", phone: "0240000000" },
    { id: 26, name: "Shea Butter Cream", price: 80, location: "Tamale", delivery: 35, image: "https://loremflickr.com/300/225/cosmetic,cream?lock=26", category: "Beauty", phone: "0240000000" },
    { id: 27, name: "Hair Wig 20 inch", price: 950, location: "Makola, Accra", delivery: 25, image: "https://loremflickr.com/300/225/wig,hair?lock=27", category: "Beauty", phone: "0240000000" },
    { id: 28, name: "Perfume 100ml", price: 320, location: "Osu, Accra", delivery: 20, image: "https://loremflickr.com/300/225/perfume?lock=28", category: "Beauty", phone: "0240000000" },
    { id: 29, name: "Makeup Kit", price: 280, location: "Kumasi", delivery: 40, image: "https://loremflickr.com/300/225/makeup?lock=29", category: "Beauty", phone: "0240000000" },
    { id: 30, name: "Beard Oil", price: 95, location: "Circle, Accra", delivery: 20, image: "https://loremflickr.com/300/225/beard?lock=30", category: "Beauty", phone: "0240000000" },
    { id: 31, name: "Bag of Rice 25kg", price: 720, location: "Makola, Accra", delivery: 50, image: "https://loremflickr.com/300/225/rice,bag?lock=31", category: "Food", phone: "0240000000" },
    { id: 32, name: "Palm Oil 5 Litres", price: 260, location: "Kumasi", delivery: 45, image: "https://loremflickr.com/300/225/palm,oil?lock=32", category: "Food", phone: "0240000000" },
    { id: 33, name: "Fresh Tilapia (5 pcs)", price: 180, location: "Tema", delivery: 30, image: "https://loremflickr.com/300/225/fish,market?lock=33", category: "Food", phone: "0240000000" },
    { id: 34, name: "Shito Jar Large", price: 75, location: "Osu, Accra", delivery: 20, image: "https://loremflickr.com/300/225/chili,sauce?lock=34", category: "Food", phone: "0240000000" },
    { id: 35, name: "Honey 1 Litre", price: 140, location: "Ho", delivery: 40, image: "https://loremflickr.com/300/225/honey,jar?lock=35", category: "Food", phone: "0240000000" },
    { id: 36, name: "Football Boots", price: 420, location: "Kumasi", delivery: 40, image: "https://loremflickr.com/300/225/football,boots?lock=36", category: "Sports", phone: "0240000000" },
    { id: 37, name: "Dumbbells 10kg Pair", price: 550, location: "Accra", delivery: 50, image: "https://loremflickr.com/300/225/dumbbells?lock=37", category: "Sports", phone: "0240000000" },
    { id: 38, name: "Yoga Mat", price: 160, location: "Legon, Accra", delivery: 25, image: "https://loremflickr.com/300/225/yoga,mat?lock=38", category: "Sports", phone: "0240000000" },
    { id: 39, name: "Bicycle Mountain", price: 2400, location: "Tema", delivery: 100, image: "https://loremflickr.com/300/225/mountain,bicycle?lock=39", category: "Sports", phone: "0240000000" },
    { id: 40, name: "Ghana Jersey", price: 250, location: "Makola, Accra", delivery: 20, image: "https://loremflickr.com/300/225/football,jersey?lock=40", category: "Sports", phone: "0240000000" },
    { id: 41, name: "Baby Diapers Pack", price: 185, location: "Madina, Accra", delivery: 25, image: "https://loremflickr.com/300/225/baby,diapers?lock=41", category: "Baby & Kids", phone: "0240000000" },
    { id: 42, name: "Kids Shoes", price: 180, location: "Kumasi", delivery: 35, image: "https://loremflickr.com/300/225/kids,shoes?lock=42", category: "Baby & Kids", phone: "0240000000" },
    { id: 43, name: "Baby Stroller", price: 1250, location: "Spintex, Accra", delivery: 70, image: "https://loremflickr.com/300/225/baby,stroller?lock=43", category: "Baby & Kids", phone: "0240000000" },
    { id: 44, name: "Children Toy Car", price: 220, location: "Tema", delivery: 30, image: "https://loremflickr.com/300/225/toy,car?lock=44", category: "Baby & Kids", phone: "0240000000" },
    { id: 45, name: "Kids School Bag", price: 190, location: "Accra", delivery: 25, image: "https://loremflickr.com/300/225/kids,backpack?lock=45", category: "Baby & Kids", phone: "0240000000" },
    { id: 46, name: "Cement Bag 50kg", price: 115, location: "Tema", delivery: 30, image: "https://loremflickr.com/300/225/cement,bags?lock=46", category: "Building", phone: "0240000000" },
    { id: 47, name: "Iron Rods Bundle", price: 1850, location: "Kumasi", delivery: 150, image: "https://loremflickr.com/300/225/steel,rods?lock=47", category: "Building", phone: "0240000000" },
    { id: 48, name: "Wall Paint 20 Litres", price: 680, location: "Spintex, Accra", delivery: 60, image: "https://loremflickr.com/300/225/paint,bucket?lock=48", category: "Building", phone: "0240000000" },
    { id: 49, name: "Floor Tiles Box", price: 320, location: "Accra", delivery: 70, image: "https://loremflickr.com/300/225/floor,tiles?lock=49", category: "Building", phone: "0240000000" },
    { id: 50, name: "Roofing Sheets Pack", price: 2400, location: "Takoradi", delivery: 180, image: "https://loremflickr.com/300/225/roof,sheets?lock=50", category: "Building", phone: "0240000000" },
    { id: 51, name: "Fertilizer Bag 50kg", price: 520, location: "Kumasi", delivery: 80, image: "https://loremflickr.com/300/225/fertilizer,farm?lock=51", category: "Agriculture", phone: "0240000000" },
    { id: 52, name: "Maize Seeds 10kg", price: 340, location: "Tamale", delivery: 70, image: "https://loremflickr.com/300/225/maize,corn?lock=52", category: "Agriculture", phone: "0240000000" },
    { id: 53, name: "Day Old Chicks (50)", price: 750, location: "Sunyani", delivery: 90, image: "https://loremflickr.com/300/225/baby,chicks?lock=53", category: "Agriculture", phone: "0240000000" },
    { id: 54, name: "Knapsack Sprayer", price: 420, location: "Ho", delivery: 55, image: "https://loremflickr.com/300/225/farm,sprayer?lock=54", category: "Agriculture", phone: "0240000000" },
    { id: 55, name: "Cocoa Seedlings (20)", price: 300, location: "Koforidua", delivery: 60, image: "https://loremflickr.com/300/225/cocoa,plant?lock=55", category: "Agriculture", phone: "0240000000" },
    { id: 56, name: "A4 Exercise Books (12 pack)", price: 85, location: "Legon, Accra", delivery: 15, image: "https://loremflickr.com/300/225/notebooks?lock=56", category: "Education", phone: "0240000000" },
    { id: 57, name: "Blue Pens (50 pack)", price: 60, location: "Makola, Accra", delivery: 15, image: "https://loremflickr.com/300/225/blue,pens?lock=57", category: "Education", phone: "0240000000" },
    { id: 58, name: "HB Pencils (24 pack)", price: 35, location: "Kumasi", delivery: 20, image: "https://loremflickr.com/300/225/pencils?lock=58", category: "Education", phone: "0240000000" },
    { id: 59, name: "Scientific Calculator", price: 180, location: "KNUST, Kumasi", delivery: 25, image: "https://loremflickr.com/300/225/calculator?lock=59", category: "Education", phone: "0240000000" },
    { id: 60, name: "School Backpack", price: 220, location: "Tema", delivery: 30, image: "https://loremflickr.com/300/225/school,backpack?lock=60", category: "Education", phone: "0240000000" },
    { id: 61, name: "Plumber Service", price: 200, location: "Accra", delivery: 0, image: "https://loremflickr.com/300/225/plumber?lock=61", category: "Services", phone: "0240000000" },
    { id: 62, name: "Electrician Service", price: 250, location: "Kumasi", delivery: 0, image: "https://loremflickr.com/300/225/electrician?lock=62", category: "Services", phone: "0240000000" },
    { id: 63, name: "House Cleaning", price: 350, location: "East Legon, Accra", delivery: 0, image: "https://loremflickr.com/300/225/house,cleaning?lock=63", category: "Services", phone: "0240000000" },
    { id: 64, name: "Car Mechanic", price: 300, location: "Tema", delivery: 0, image: "https://loremflickr.com/300/225/car,mechanic?lock=64", category: "Services", phone: "0240000000" },
    { id: 65, name: "Hair Braiding", price: 180, location: "Madina, Accra", delivery: 0, image: "https://loremflickr.com/300/225/hair,braiding?lock=65", category: "Services", phone: "0240000000" },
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
        <input value={search} onChange={(e) => { setSearch(e.target.value); setVisible(12); }} placeholder="Search products..." className="mt-3 w-full p-3 rounded text-black bg-white" />
      </header>

      <div className="p-4 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button key={cat} onClick={() => { setCategory(cat); setVisible(12); }} className={category === cat ? "bg-green-700 text-white px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow"}>{cat}</button>
        ))}
      </div>

      <section className="px-4 pb-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.slice(0, visible).map((product) => (
          <div key={product.id} className="bg-white rounded-xl p-4 shadow">
            <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="w-full h-40 object-cover rounded bg-gray-200" />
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

      {visible < filteredProducts.length && (
        <div className="text-center pb-8">
          <button onClick={() => setVisible(visible + 12)} className="bg-green-700 text-white font-bold px-6 py-3 rounded-full">Show More Products</button>
        </div>
      )}
      {filteredProducts.length === 0 && <p className="text-center text-gray-500 pb-8">No product found</p>}
    </main>
  );
}