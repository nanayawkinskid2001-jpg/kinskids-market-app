"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
const SUPABASE_URL = "https://mjkczgjwyreavhxzowim.supabase.co";
const SUPABASE_KEY = "sb_publishable_7sNxsxXCy_j5CP-tgtQCzQ_3EWdDLEo";
const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" };
const img = (id) => "https://images.unsplash.com/photo-" + id + "?w=300&q=60&auto=format&fit=crop";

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

function productRegion(product) {
  if (product.region) return product.region;
  const loc = (product.location || "").toLowerCase();
  if (loc.includes("kumasi") || loc.includes("knust")) return "Ashanti";
  if (loc.includes("takoradi")) return "Western";
  if (loc.includes("tamale")) return "Northern";
  if (loc.includes("ho")) return "Volta";
  if (loc.includes("sunyani")) return "Bono";
  if (loc.includes("koforidua")) return "Eastern";
  return "Greater Accra";
}
function productDistrict(product) {
  if (product.district) return product.district;
  const loc = (product.location || "").toLowerCase();
  if (loc.includes("kumasi") || loc.includes("knust")) return "Kumasi Metropolitan";
  if (loc.includes("tema")) return "Tema Metropolitan";
  if (loc.includes("madina")) return "La Nkwantanang Madina";
  if (loc.includes("osu")) return "Korle Klottey";
  if (loc.includes("legon")) return "Ayawaso West";
  if (loc.includes("spintex")) return "Ledzokuku";
  if (loc.includes("takoradi")) return "Sekondi Takoradi Metropolitan";
  if (loc.includes("tamale")) return "Tamale Metropolitan";
  if (loc.includes("ho")) return "Ho Municipal";
  if (loc.includes("sunyani")) return "Sunyani Municipal";
  if (loc.includes("koforidua")) return "New Juaben South";
  return "Accra Metropolitan";
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [subcategory, setSubcategory] = useState("All");
  const [myProducts, setMyProducts] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [visible, setVisible] = useState(8);
  const [selected, setSelected] = useState(null);
  const [contact, setContact] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", price: "", location: "", delivery: "", phone: "", email: "", category: "Phones", subcategory: "iPhone", description: "" });
  const [sort, setSort] = useState("default");
  const [regionFilter, setRegionFilter] = useState("All Regions");
  const [districtFilter, setDistrictFilter] = useState("All Districts");
  const [maxPrice, setMaxPrice] = useState("");
  const [shopFilter, setShopFilter] = useState("all");

  useEffect(() => {
    fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`, { headers }).then(r => r.json()).then(data => { if (Array.isArray(data)) setMyProducts(data.map(p => ({ ...p, isMine: true, price: Number(p.price), delivery: Number(p.delivery || 0), quantity: Number(p.quantity ?? 1), sold_out: !!p.sold_out }))); }).catch(() => {});
    setLoggedIn(localStorage.getItem("kinskidLoggedIn") === "yes");
    setFavorites(JSON.parse(localStorage.getItem("kinskidFavorites") || "[]"));
  }, []);

  function isFavorite(id) { return favorites.map(String).includes(String(id)); }
  function toggleFavorite(id) {
    const updated = isFavorite(id) ? favorites.filter((f) => String(f) !== String(id)) : [...favorites, id];
    setFavorites(updated); localStorage.setItem("kinskidFavorites", JSON.stringify(updated));
  }
  async function updateProductInSupabase(id, changes) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: { ...headers, Prefer: "return=representation" }, body: JSON.stringify(changes) });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async function changeQuantity(product, amount) {
    const quantity = Math.max(0, Number(product.quantity ?? 1) + amount);
    const changes = { quantity, sold_out: quantity === 0 };
    setMyProducts(prev => prev.map(p => String(p.id) === String(product.id) ? { ...p, ...changes } : p));
    try { await updateProductInSupabase(product.id, changes); }
    catch (e) { alert("Quantity did not save. Check internet and try again."); }
  }
  async function toggleSoldOut(product) {
    const soldOut = product.sold_out || Number(product.quantity ?? 1) === 0;
    const changes = soldOut ? { sold_out: false, quantity: Math.max(1, Number(product.quantity ?? 1)) } : { sold_out: true, quantity: 0 };
    setMyProducts(prev => prev.map(p => String(p.id) === String(product.id) ? { ...p, ...changes } : p));
    try { await updateProductInSupabase(product.id, changes); }
    catch (e) { alert("Sold Out did not save. Check internet and try again."); }
  }
  function resetFilters() {
    setSearch(""); setCategory("All"); setSubcategory("All");
    setRegionFilter("All Regions"); setDistrictFilter("All Districts"); setMaxPrice(""); setSort("default");
  }
  function openFavorites() { setShowFavorites(true); setShowShop(false); resetFilters(); setVisible(100); window.scrollTo(0, 0); }
  function openHome() { setShowFavorites(false); setShowShop(false); resetFilters(); setVisible(8); window.scrollTo(0, 0); }
  function openShop() { setShowShop(true); setShowFavorites(false); setShopFilter("all"); resetFilters(); setVisible(100); window.scrollTo(0, 0); }
  function signOut() { localStorage.removeItem("kinskidLoggedIn"); setLoggedIn(false); alert("Signed out successfully"); }

  async function deleteProduct(id) {
    if (!confirm("Delete this product permanently?")) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: { ...headers, Prefer: "return=representation" } });
      if (!res.ok) throw new Error(await res.text());
      const deleted = await res.json();
      setMyProducts(prev => prev.filter((p) => String(p.id) !== String(id)));
      setSelected(null);
      alert(deleted.length ? "Product deleted permanently ✅" : "Product already deleted ✅");
    } catch (e) { alert("Delete failed. Check internet and try again."); }
  }
  function startEdit(product) {
    setEditing(product);
    setEditForm({ name: product.name || "", price: product.price || "", location: product.location || "", delivery: product.delivery || 0, phone: product.phone || "", email: product.email || "", category: product.category || "Phones", subcategory: product.subcategory || "Other", description: product.description || "" });
    setSelected(null);
  }
  async function saveEdit() {
    if (!editForm.name || !editForm.price) { alert("Name and price are required"); return; }
    const changes = { ...editForm, price: Number(editForm.price), delivery: Number(editForm.delivery || 0) };
    try {
      await updateProductInSupabase(editing.id, changes);
      setMyProducts(prev => prev.map((p) => String(p.id) === String(editing.id) ? { ...p, ...changes } : p));
      setEditing(null); alert("Product updated successfully ✅");
    } catch (e) { alert("Update failed. Check internet and try again."); }
  }

  const categories = ["All", "Phones", "Fashion", "Electronics", "Home", "Cars", "Beauty", "Food", "Sports", "Baby & Kids", "Building", "Agriculture", "Education", "Services"];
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

  const sampleProducts = [
    { id: 1, name: "iPhone 13", price: 4500, location: "Osu, Accra", delivery: 30, image: img("1592750475338-74cb14b21085"), category: "Phones", subcategory: "iPhone", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 2, name: "Samsung Galaxy A54", price: 3200, location: "Circle, Accra", delivery: 25, image: img("1610945415295-d9bbf067e59c"), category: "Phones", subcategory: "Samsung", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 3, name: "Tecno Spark 20", price: 1450, location: "Kumasi", delivery: 40, image: img("1511707171634-5f897ff02aa9"), category: "Phones", subcategory: "Tecno", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 4, name: "Infinix Hot 40", price: 1650, location: "Tema", delivery: 30, image: img("1601784551446-20c9e07cdbdb"), category: "Phones", subcategory: "Infinix", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 5, name: "iPhone 11", price: 2800, location: "Spintex, Accra", delivery: 30, image: img("1580910051074-3eb694886505"), category: "Phones", subcategory: "iPhone", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 6, name: "Nike Sneakers", price: 650, location: "Makola, Accra", delivery: 20, image: img("1542291026-7eec264c27ff"), category: "Fashion", subcategory: "Shoes", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 7, name: "Ladies Handbag", price: 280, location: "Kumasi", delivery: 45, image: img("1584917865442-de89df76afd3"), category: "Fashion", subcategory: "Bags", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 8, name: "Men Polo Shirt", price: 150, location: "Osu, Accra", delivery: 20, image: img("1521572163474-6864f9cf17ab"), category: "Fashion", subcategory: "Men", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 9, name: "Ankara Dress", price: 350, location: "Takoradi", delivery: 50, image: img("1595777457583-95e059d581b8"), category: "Fashion", subcategory: "Women", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 10, name: "Jeans Trousers", price: 220, location: "Madina, Accra", delivery: 25, image: img("1542272604-787c3835535d"), category: "Fashion", subcategory: "Jeans", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 11, name: "Samsung TV 43 inch", price: 3200, location: "Spintex, Accra", delivery: 80, image: img("1593359677879-a4bb92f829d1"), category: "Electronics", subcategory: "TV", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 12, name: "HP Laptop", price: 5200, location: "Legon, Accra", delivery: 0, image: img("1496181133206-80ce9b88a853"), category: "Electronics", subcategory: "Laptop", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 13, name: "Bluetooth Speaker", price: 450, location: "Circle, Accra", delivery: 20, image: img("1608043152269-423dbba4e7e1"), category: "Electronics", subcategory: "Audio", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 14, name: "AirPods Pro", price: 850, location: "Osu, Accra", delivery: 20, image: img("1590658268037-6bf12165a8df"), category: "Electronics", subcategory: "Audio", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 15, name: "Microwave Oven", price: 1400, location: "Tema", delivery: 60, image: img("1574269909862-7e1d70bb8078"), category: "Electronics", subcategory: "Kitchen", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 16, name: "Sofa Set", price: 7800, location: "Tema", delivery: 200, image: img("1555041469-a586c61ea9bc"), category: "Home", subcategory: "Sofa", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 17, name: "Double Bed Frame", price: 3500, location: "Kumasi", delivery: 150, image: img("1505693416388-ac5ce068fe85"), category: "Home", subcategory: "Beds", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 18, name: "Dining Table Set", price: 4200, location: "East Legon, Accra", delivery: 180, image: img("1617806118233-18e1de247200"), category: "Home", subcategory: "Tables", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 19, name: "Wardrobe 3 Door", price: 4800, location: "Spintex, Accra", delivery: 200, image: img("1595428774223-ef52624120d2"), category: "Home", subcategory: "Wardrobes", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 20, name: "Ceiling Fan", price: 650, location: "Madina, Accra", delivery: 40, image: img("1565151443833-29bf2ba5dd8d"), category: "Home", subcategory: "Fans", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 21, name: "Toyota Corolla 2018", price: 185000, location: "Accra", delivery: 0, image: img("1621007947382-bb3c3994e3fb"), category: "Cars", subcategory: "Toyota", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 22, name: "Honda Civic 2017", price: 165000, location: "Kumasi", delivery: 0, image: img("1606664515524-ed2f786a0bd6"), category: "Cars", subcategory: "Honda", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 23, name: "Hyundai Elantra 2019", price: 195000, location: "Tema", delivery: 0, image: img("1552519507-da3b142c6e3d"), category: "Cars", subcategory: "Hyundai", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 24, name: "Kia Rio 2016", price: 120000, location: "Takoradi", delivery: 0, image: img("1549317661-bd32c8ce0db2"), category: "Cars", subcategory: "Kia", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 25, name: "Toyota RAV4 2020", price: 380000, location: "East Legon, Accra", delivery: 0, image: img("1568605117036-5fe5e7bab0b7"), category: "Cars", subcategory: "SUV", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 26, name: "Shea Butter Cream", price: 80, location: "Tamale", delivery: 35, image: img("1620916566398-39f1143ab7be"), category: "Beauty", subcategory: "Skincare", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 27, name: "Hair Wig 20 inch", price: 950, location: "Makola, Accra", delivery: 25, image: img("1522337660859-02fbefca4702"), category: "Beauty", subcategory: "Hair", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 28, name: "Perfume 100ml", price: 320, location: "Osu, Accra", delivery: 20, image: img("1541643600914-78b084683601"), category: "Beauty", subcategory: "Perfume", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 29, name: "Makeup Kit", price: 280, location: "Kumasi", delivery: 40, image: img("1596462502278-27bfdc403348"), category: "Beauty", subcategory: "Makeup", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 30, name: "Beard Oil", price: 95, location: "Circle, Accra", delivery: 20, image: img("1621607512214-68297480165e"), category: "Beauty", subcategory: "Men", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 31, name: "Bag of Rice 25kg", price: 720, location: "Makola, Accra", delivery: 50, image: img("1586201375761-83865001e31c"), category: "Food", subcategory: "Rice & Grains", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 32, name: "Palm Oil 5 Litres", price: 260, location: "Kumasi", delivery: 45, image: img("1474979266404-7eaacbcd87c5"), category: "Food", subcategory: "Oil", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 33, name: "Fresh Tilapia (5 pcs)", price: 180, location: "Tema", delivery: 30, image: img("1535399831218-d5bd36d1a6b3"), category: "Food", subcategory: "Fish & Meat", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 34, name: "Shito Jar Large", price: 75, location: "Osu, Accra", delivery: 20, image: img("1583119912267-cc97c911e416"), category: "Food", subcategory: "Spices", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 35, name: "Honey 1 Litre", price: 140, location: "Ho", delivery: 40, image: img("1587049352846-4a222e784d38"), category: "Food", subcategory: "Honey", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 36, name: "Football Boots", price: 420, location: "Kumasi", delivery: 40, image: img("1511886929837-354d827aae26"), category: "Sports", subcategory: "Football", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 37, name: "Dumbbells 10kg Pair", price: 550, location: "Accra", delivery: 50, image: img("1571019613454-1cb2f99b2d8b"), category: "Sports", subcategory: "Gym", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 38, name: "Yoga Mat", price: 160, location: "Legon, Accra", delivery: 25, image: img("1601925260368-ae2f83cf8b7f"), category: "Sports", subcategory: "Yoga", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 39, name: "Bicycle Mountain", price: 2400, location: "Tema", delivery: 100, image: img("1485965120184-e220f721d03e"), category: "Sports", subcategory: "Bicycle", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 40, name: "Ghana Jersey", price: 250, location: "Makola, Accra", delivery: 20, image: img("1522778119026-d647f0596c20"), category: "Sports", subcategory: "Jerseys", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 41, name: "Baby Diapers Pack", price: 185, location: "Madina, Accra", delivery: 25, image: img("1519689680058-324335c77eba"), category: "Baby & Kids", subcategory: "Diapers", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 42, name: "Kids Shoes", price: 180, location: "Kumasi", delivery: 35, image: img("1514989940723-e8e51635b782"), category: "Baby & Kids", subcategory: "Shoes", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 43, name: "Baby Stroller", price: 1250, location: "Spintex, Accra", delivery: 70, image: img("1591088398332-8a7791972843"), category: "Baby & Kids", subcategory: "Strollers", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 44, name: "Children Toy Car", price: 220, location: "Tema", delivery: 30, image: img("1558060370-d644479cb6f7"), category: "Baby & Kids", subcategory: "Toys", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 45, name: "Kids School Bag", price: 190, location: "Accra", delivery: 25, image: img("1553062407-98eeb64c6a62"), category: "Baby & Kids", subcategory: "Bags", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 46, name: "Cement Bag 50kg", price: 115, location: "Tema", delivery: 30, image: img("1541888946425-d81bb19240f5"), category: "Building", subcategory: "Cement", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 47, name: "Iron Rods Bundle", price: 1850, location: "Kumasi", delivery: 150, image: img("1565008447742-97f6f38c985c"), category: "Building", subcategory: "Iron Rods", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 48, name: "Wall Paint 20 Litres", price: 680, location: "Spintex, Accra", delivery: 60, image: img("1562259949-e8e7689d7828"), category: "Building", subcategory: "Paint", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 49, name: "Floor Tiles Box", price: 320, location: "Accra", delivery: 70, image: img("1615971677499-5467cbab01c0"), category: "Building", subcategory: "Tiles", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 50, name: "Roofing Sheets Pack", price: 2400, location: "Takoradi", delivery: 180, image: img("1632759145351-1d592919f522"), category: "Building", subcategory: "Roofing", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 51, name: "Fertilizer Bag 50kg", price: 520, location: "Kumasi", delivery: 80, image: img("1625246333195-78d9c38ad449"), category: "Agriculture", subcategory: "Fertilizer", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 52, name: "Maize Seeds 10kg", price: 340, location: "Tamale", delivery: 70, image: img("1551754655-cd27e38d2076"), category: "Agriculture", subcategory: "Seeds", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 53, name: "Day Old Chicks (50)", price: 750, location: "Sunyani", delivery: 90, image: img("1548550023-2bdb3c5beed7"), category: "Agriculture", subcategory: "Poultry", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 54, name: "Knapsack Sprayer", price: 420, location: "Ho", delivery: 55, image: img("1416879595882-3373a0480b5b"), category: "Agriculture", subcategory: "Tools", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 55, name: "Cocoa Seedlings (20)", price: 300, location: "Koforidua", delivery: 60, image: img("1549007994-cb92caebd54b"), category: "Agriculture", subcategory: "Seedlings", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 56, name: "A4 Exercise Books (12 pack)", price: 85, location: "Legon, Accra", delivery: 15, image: img("1531346878377-a5be20888e57"), category: "Education", subcategory: "Books", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 57, name: "Blue Pens (50 pack)", price: 60, location: "Makola, Accra", delivery: 15, image: img("1586075010923-2dd4570fb338"), category: "Education", subcategory: "Pens", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 58, name: "HB Pencils (24 pack)", price: 35, location: "Kumasi", delivery: 20, image: img("1452860606245-08befc0ff44b"), category: "Education", subcategory: "Pencils", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 59, name: "Scientific Calculator", price: 180, location: "KNUST, Kumasi", delivery: 25, image: img("1564473185935-58113cba454a"), category: "Education", subcategory: "Calculator", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 60, name: "School Backpack", price: 220, location: "Tema", delivery: 30, image: img("1622560480605-d83c853bc5c3"), category: "Education", subcategory: "Bags", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 61, name: "Plumber Service", price: 200, location: "Accra", delivery: 0, image: img("1585704032915-c3400ca199e7"), category: "Services", subcategory: "Plumber", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 62, name: "Electrician Service", price: 250, location: "Kumasi", delivery: 0, image: img("1621905251189-08b45d6a269e"), category: "Services", subcategory: "Electrician", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 63, name: "House Cleaning", price: 350, location: "East Legon, Accra", delivery: 0, image: img("1581578731548-c64695cc6952"), category: "Services", subcategory: "Cleaning", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 64, name: "Car Mechanic", price: 300, location: "Tema", delivery: 0, image: img("1486262715619-67b85e0b08d3"), category: "Services", subcategory: "Mechanic", phone: "0240000000", email: "seller@kinskidmarket.com" },
    { id: 65, name: "Hair Braiding", price: 180, location: "Madina, Accra", delivery: 0, image: img("1560066984-138dadb4c035"), category: "Services", subcategory: "Hair", phone: "0240000000", email: "seller@kinskidmarket.com" },
  ];

  const products = [...myProducts, ...sampleProducts];
  const shopTotal = myProducts.reduce((sum, p) => sum + Number(p.price || 0) * Number(p.quantity ?? 1), 0);
  const soldOutCount = myProducts.filter((p) => p.sold_out || Number(p.quantity ?? 1) === 0).length;
  const availableCount = myProducts.length - soldOutCount;

  let filteredProducts = products.filter((product) => {
    if (showFavorites) return isFavorite(product.id) && (product.isMine || !myProducts.some(p => String(p.id) === String(product.id)));
    if (showShop) {
      if (!product.isMine) return false;
      const soldOut = product.sold_out || Number(product.quantity ?? 1) === 0;
      if (shopFilter === "soldout") return soldOut;
      if (shopFilter === "available") return !soldOut;
      return true;
    }
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || (product.location || "").toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    const matchesSub = subcategory === "All" || product.subcategory === subcategory;
    const matchesRegion = regionFilter === "All Regions" || productRegion(product) === regionFilter;
    const matchesDistrict = districtFilter === "All Districts" || productDistrict(product) === districtFilter;
    const matchesPrice = !maxPrice || Number(product.price) <= Number(maxPrice);
    return matchesSearch && matchesCategory && matchesSub && matchesRegion && matchesDistrict && matchesPrice;
  });
  if (sort === "low") filteredProducts = [...filteredProducts].sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === "high") filteredProducts = [...filteredProducts].sort((a, b) => Number(b.price) - Number(a.price));
  if (sort === "name") filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "free") filteredProducts = [...filteredProducts].sort((a, b) => Number(a.delivery || 0) - Number(b.delivery || 0));

  function contactMessage(product) {
    return "Hi, I saw your " + product.name + " for GH₵" + product.price + " on KINSKID'S Market. Is it available?";
  }
  function whatsappLink(product) {
    let phone = (product.phone || "0240000000").replace(/\D/g, "");
    if (phone.startsWith("0")) phone = "233" + phone.slice(1);
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(contactMessage(product));
  }
  function smsLink(product) {
    return "sms:" + (product.phone || "0240000000") + "?&body=" + encodeURIComponent(contactMessage(product));
  }
  function emailLink(product) {
    return "mailto:" + (product.email || "") + "?subject=" + encodeURIComponent("Interested in " + product.name + " on KINSKID'S Market") + "&body=" + encodeURIComponent(contactMessage(product));
  }
  async function shareProduct(product) {
    const text = product.name + " - GH₵" + product.price + " in " + product.location + " on KINSKID'S Market";
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: product.name, text: text, url: url }); } catch (e) {} }
    else window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank");
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black pb-20">
      <header className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="KINSKID logo" className="bg-white w-12 h-12 rounded-full object-contain p-1" />
            <h1 className="text-2xl font-bold">KINSKID'S Market</h1>
          </div>
          <Link href="/sell" className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-full">+ Sell</Link>
        </div>
        <p className="text-sm mt-1">Buy and sell anything in Ghana</p>
        <nav className="flex gap-2 mt-3 font-bold text-sm flex-wrap">
          <button onClick={openHome} className="bg-white text-green-700 px-4 py-2 rounded-full">Home</button>
          <Link href="/sell" className="bg-yellow-400 text-black px-4 py-2 rounded-full">Sell</Link>
          <button onClick={openFavorites} className="bg-white text-pink-600 px-4 py-2 rounded-full">❤️ Favorites</button>
          <button onClick={openShop} className="bg-white text-orange-600 px-4 py-2 rounded-full">🏪 My Shop</button>
          {loggedIn ? <button onClick={signOut} className="bg-red-600 text-white px-4 py-2 rounded-full">Sign Out</button> : <Link href="/login" className="bg-white text-blue-600 px-4 py-2 rounded-full">Login</Link>}
        </nav>
        <input value={search} onChange={(e) => { setSearch(e.target.value); setVisible(8); }} placeholder="🔍 Search products or location..." className="w-full mt-4 p-3 rounded-full text-black" />
      </header>

      {showShop && (
        <section className="m-4 bg-orange-500 text-white rounded-2xl p-5 shadow">
          <div className="flex items-center gap-3"><img src="/logo.png" alt="KINSKID logo" className="bg-white w-14 h-14 rounded-full object-contain p-1" /><div><h2 className="text-2xl font-bold">🏪 My Shop</h2><p className="text-sm">KINSKID'S Market Seller</p></div></div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <button onClick={() => setShopFilter("all")} className={shopFilter === "all" ? "bg-yellow-300 text-black rounded-xl p-3 ring-4 ring-white" : "bg-white text-black rounded-xl p-3"}><p className="text-2xl font-bold">{myProducts.length}</p><p className="text-xs text-gray-600 font-bold">Products</p></button>
            <button onClick={() => setShopFilter("available")} className={shopFilter === "available" ? "bg-yellow-300 text-black rounded-xl p-3 ring-4 ring-white" : "bg-white text-black rounded-xl p-3"}><p className="text-2xl font-bold">{availableCount}</p><p className="text-xs text-gray-600 font-bold">Available</p></button>
            <button onClick={() => setShopFilter("soldout")} className={shopFilter === "soldout" ? "bg-yellow-300 text-black rounded-xl p-3 ring-4 ring-white" : "bg-white text-black rounded-xl p-3"}><p className="text-2xl font-bold">{soldOutCount}</p><p className="text-xs text-gray-600 font-bold">Sold Out</p></button>
          </div>
          <div className="bg-white text-black rounded-xl p-3 mt-3 text-center"><p className="text-2xl font-bold">GH₵ {shopTotal}</p><p className="text-sm text-gray-500">Total Value</p></div>
          <Link href="/sell" className="mt-4 block text-center bg-yellow-400 text-black font-bold py-3 rounded-full">+ Add New Product</Link>
        </section>
      )}

      {!showFavorites && !showShop && (
        <>
          <div className="p-4 pb-2 flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button key={cat} onClick={() => { setCategory(cat); setSubcategory("All"); setVisible(8); }} className={category === cat ? "bg-green-700 text-white px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow"}>{cat}</button>
            ))}
          </div>
          {category !== "All" && subcategories[category] && (
            <div className="px-4 pb-4">
              <p className="text-sm font-bold text-gray-600 mb-2">{category} → choose type:</p>
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => { setSubcategory("All"); setVisible(8); }} className={subcategory === "All" ? "bg-yellow-400 text-black font-bold px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow border border-yellow-400"}>All {category}</button>
                {subcategories[category].map((sub) => (
                  <button key={sub} onClick={() => { setSubcategory(sub); setVisible(8); }} className={subcategory === sub ? "bg-yellow-400 text-black font-bold px-4 py-2 rounded-full" : "bg-white text-black px-4 py-2 rounded-full shadow border border-yellow-400"}>{sub}</button>
                ))}
              </div>
            </div>
          )}
          <section className="mx-4 mb-4 bg-white rounded-xl p-4 shadow">
            <h2 className="font-bold mb-3">📍 Location, Sort & Filter</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <select value={regionFilter} onChange={(e) => { setRegionFilter(e.target.value); setDistrictFilter("All Districts"); setVisible(8); }} className="border p-3 rounded bg-green-50 w-full">
                <option>All Regions</option>
                {Object.keys(ghanaLocations).map((r) => <option key={r} value={r}>{r} Region</option>)}
              </select>
              <select value={districtFilter} onChange={(e) => { setDistrictFilter(e.target.value); setVisible(8); }} className="border p-3 rounded bg-green-50 w-full" disabled={regionFilter === "All Regions"}>
                <option>All Districts</option>
                {regionFilter !== "All Regions" && ghanaLocations[regionFilter].map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={sort} onChange={(e) => { setSort(e.target.value); setVisible(8); }} className="border p-3 rounded bg-white w-full">
                <option value="default">Sort: Default</option><option value="low">Price: Cheapest First</option><option value="high">Price: Expensive First</option><option value="name">Name: A to Z</option><option value="free">Delivery: Free First</option>
              </select>
              <input type="number" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setVisible(8); }} placeholder="Max price GH₵ e.g. 500" className="border p-3 rounded w-full" />
            </div>
            <div className="flex justify-between items-center mt-3">
              <p className="text-sm text-gray-500">{filteredProducts.length} product(s) found{regionFilter !== "All Regions" ? " in " + regionFilter : ""}{districtFilter !== "All Districts" ? " → " + districtFilter : ""}</p>
              <button onClick={openHome} className="bg-red-600 text-white font-bold px-4 py-2 rounded-full text-sm">Clear Filters</button>
            </div>
          </section>
        </>
      )}

      {showFavorites && <h2 className="px-4 pt-4 font-bold text-xl">❤️ My Favorites ({filteredProducts.length})</h2>}
      {showShop && <h2 className="px-4 font-bold text-xl">{shopFilter === "soldout" ? "Sold Out Products" : shopFilter === "available" ? "Available Products" : "My Products"} ({filteredProducts.length})</h2>}

      <section className="px-4 py-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.slice(0, visible).map((product) => {
          const isMine = !!product.isMine;
          const quantity = Number(product.quantity ?? 1);
          const soldOut = isMine && (product.sold_out || quantity === 0);
          return (
          <div key={(isMine ? "mine-" : "sample-") + product.id} className="bg-white rounded-xl p-4 shadow relative">
            <button onClick={() => toggleFavorite(product.id)} className="absolute top-2 right-2 z-10 bg-white shadow w-10 h-10 rounded-full text-xl">{isFavorite(product.id) ? "❤️" : "🤍"}</button>
            {soldOut && <span className="absolute top-2 left-2 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">SOLD OUT</span>}
            <img onClick={() => setSelected(product)} src={product.image} alt={product.name} loading="lazy" decoding="async" className="w-full h-32 object-cover rounded bg-gray-200 cursor-pointer" />
            <h2 onClick={() => setSelected(product)} className="font-bold mt-2 cursor-pointer">{product.name}</h2>
            <p className="text-green-700 font-bold">GH₵ {product.price}</p>
            <p className="text-xs bg-yellow-100 inline-block px-2 py-1 rounded-full mt-1">{product.category}{product.subcategory ? " • " + product.subcategory : ""}</p>
            <p className="text-sm text-gray-500 mt-1">📍 {product.location}</p>
            <p className="text-xs text-gray-400">{productDistrict(product)}, {productRegion(product)} Region</p>
            <p className="text-sm text-gray-500">Delivery: {product.delivery === 0 ? "Free" : "GH₵ " + product.delivery}</p>
            {isMine && <p className="text-sm font-bold mt-1">Quantity available: {quantity}</p>}
            <button onClick={() => setSelected(product)} className="mt-3 w-full bg-yellow-400 text-black font-bold py-2 rounded">View Details</button>
            <button onClick={() => setContact(product)} className="mt-2 w-full bg-green-700 text-white font-bold py-2 rounded">📞 Contact Seller</button>
            {isMine && (
              <>
                <div className="flex items-center justify-between mt-3 bg-gray-100 rounded p-2">
                  <button onClick={() => changeQuantity(product, -1)} className="bg-white shadow w-9 h-9 rounded-full font-bold text-xl">-</button>
                  <span className="font-bold text-sm">Qty: {quantity}</span>
                  <button onClick={() => changeQuantity(product, 1)} className="bg-white shadow w-9 h-9 rounded-full font-bold text-xl">+</button>
                </div>
                <button onClick={() => toggleSoldOut(product)} className={soldOut ? "mt-2 w-full bg-green-600 text-white py-2 rounded font-bold" : "mt-2 w-full bg-gray-800 text-white py-2 rounded font-bold"}>{soldOut ? "✅ Mark Available" : "Mark Sold Out"}</button>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button onClick={() => startEdit(product)} className="bg-blue-600 text-white py-2 rounded font-bold">✏️ Edit</button>
                  <button onClick={() => deleteProduct(product.id)} className="bg-red-600 text-white py-2 rounded font-bold">🗑️ Delete</button>
                </div>
              </>
            )}
          </div>
          );
        })}
      </section>

      {visible < filteredProducts.length && <div className="text-center pb-8"><button onClick={() => setVisible(visible + 8)} className="bg-green-700 text-white font-bold px-6 py-3 rounded-full">Show More Products</button></div>}
      {filteredProducts.length === 0 && (
        <div className="text-center pb-8 px-4">
          <p className="text-gray-500">{showFavorites ? "No favorites yet. Press the heart on a product to add it here." : showShop && shopFilter === "soldout" ? "No sold out products yet." : "No product here yet. Be the first to sell in this area!"}</p>
          <button onClick={openHome} className="inline-block mt-3 bg-green-700 text-white font-bold px-6 py-3 rounded-full">Go Home</button>
        </div>
      )}

      {contact && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-[60] flex items-end md:items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5">
            <div className="flex justify-between items-start">
              <div><h2 className="text-xl font-bold">Contact Seller</h2><p className="text-sm text-gray-500">{contact.name} • GH₵ {contact.price}</p></div>
              <button onClick={() => setContact(null)} className="bg-red-600 text-white font-bold w-9 h-9 rounded-full">X</button>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-5 text-center font-bold">
              <a href={whatsappLink(contact)} target="_blank" className="bg-green-500 text-white rounded-2xl p-4"><span className="text-3xl block">💬</span>WhatsApp Chat</a>
              <a href={smsLink(contact)} className="bg-blue-500 text-white rounded-2xl p-4"><span className="text-3xl block">💌</span>Text Message</a>
              {contact.email ? (
                <a href={emailLink(contact)} className="bg-purple-600 text-white rounded-2xl p-4"><span className="text-3xl block">📧</span>Email</a>
              ) : (
                <button onClick={() => alert("This seller has not added an email yet.")} className="bg-gray-300 text-gray-600 rounded-2xl p-4"><span className="text-3xl block">📧</span>No Email</button>
              )}
              <a href={"tel:" + (contact.phone || "0240000000")} className="bg-orange-500 text-white rounded-2xl p-4"><span className="text-3xl block">📞</span>Call Seller</a>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">{contact.phone || ""}{contact.email ? " • " + contact.email : ""}</p>
            <button onClick={() => setContact(null)} className="mt-4 w-full bg-gray-200 font-bold py-3 rounded">Cancel</button>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-screen overflow-y-auto">
            <img src={selected.image} alt={selected.name} className="w-full h-64 object-cover rounded-t-2xl" />
            <div className="p-5">
              <div className="flex justify-between items-start"><h2 className="text-2xl font-bold">{selected.name}</h2><button onClick={() => setSelected(null)} className="bg-red-600 text-white font-bold w-9 h-9 rounded-full">X</button></div>
              <p className="text-green-700 text-2xl font-bold mt-2">GH₵ {selected.price}</p>
              <p className="mt-3"><b>Category:</b> {selected.category}{selected.subcategory ? " → " + selected.subcategory : ""}</p>
              <p><b>📍 Town:</b> {selected.town || selected.location}</p>
              <p><b>📍 District:</b> {productDistrict(selected)}</p>
              <p><b>📍 Region:</b> {productRegion(selected)} Region</p>
              <p><b>Delivery:</b> {selected.delivery === 0 ? "Free" : "GH₵ " + selected.delivery}</p>
              <p><b>Total with delivery:</b> GH₵ {Number(selected.price) + Number(selected.delivery || 0)}</p>
              <p className="mt-3 text-gray-600">{selected.description || "Quality " + selected.name + " available in " + selected.location + ". Chat or call the seller to confirm availability before payment. Meet in a safe public place."}</p>
              <button onClick={() => toggleFavorite(selected.id)} className="mt-4 w-full bg-pink-500 text-white font-bold py-3 rounded">{isFavorite(selected.id) ? "❤️ Saved to Favorites" : "🤍 Save to Favorites"}</button>
              <button onClick={() => shareProduct(selected)} className="mt-3 w-full bg-purple-600 text-white font-bold py-3 rounded">🔗 Share Product</button>
              <button onClick={() => setContact(selected)} className="mt-3 w-full bg-green-700 text-white font-bold py-3 rounded">📞 Contact Seller</button>
              {selected.isMine && <button onClick={() => startEdit(selected)} className="mt-3 w-full bg-blue-600 text-white font-bold py-3 rounded">✏️ Edit This Product</button>}
              {selected.isMine && <button onClick={() => deleteProduct(selected.id)} className="mt-3 w-full bg-red-600 text-white font-bold py-3 rounded">🗑️ Delete This Product</button>}
              <button onClick={() => setSelected(null)} className="mt-3 w-full bg-gray-200 font-bold py-3 rounded">Close</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-screen overflow-y-auto p-5">
            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">✏️ Edit Product</h2><button onClick={() => setEditing(null)} className="bg-red-600 text-white font-bold w-9 h-9 rounded-full">X</button></div>
            <label className="block mt-4 font-bold text-sm">Product Name</label>
            <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Price GH₵</label>
            <input type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Category</label>
            <select value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value, subcategory: subcategories[e.target.value][0] })} className="w-full border p-3 rounded mt-1 bg-white">
              {categories.filter((c) => c !== "All").map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <label className="block mt-3 font-bold text-sm">Subcategory</label>
            <select value={editForm.subcategory} onChange={(e) => setEditForm({ ...editForm, subcategory: e.target.value })} className="w-full border p-3 rounded mt-1 bg-white">
              {(subcategories[editForm.category] || ["Other"]).map((sub) => <option key={sub} value={sub}>{sub}</option>)}
            </select>
            <label className="block mt-3 font-bold text-sm">Location</label>
            <input value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Delivery Fee GH₵ (0 = Free)</label>
            <input type="number" value={editForm.delivery} onChange={(e) => setEditForm({ ...editForm, delivery: e.target.value })} className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Phone Number</label>
            <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Email Address</label>
            <input type="email" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} placeholder="seller@example.com" className="w-full border p-3 rounded mt-1" />
            <label className="block mt-3 font-bold text-sm">Description</label>
            <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="w-full border p-3 rounded mt-1" rows="3" />
            <button onClick={saveEdit} className="mt-5 w-full bg-green-700 text-white font-bold py-3 rounded">Save Changes ✅</button>
            <button onClick={() => setEditing(null)} className="mt-2 w-full bg-gray-200 font-bold py-3 rounded">Cancel</button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 bg-white shadow z-40 grid grid-cols-5 text-center text-xs font-bold py-2">
        <button onClick={openHome} className="text-green-700">🏠<br />Home</button>
        <button onClick={openFavorites} className="text-pink-500">❤️<br />Favorites</button>
        <Link href="/sell" className="text-black"><span className="bg-yellow-400 w-11 h-11 rounded-full inline-flex items-center justify-center text-2xl">+</span><br />Sell</Link>
        <button onClick={openShop} className="text-orange-500">🏪<br />My Shop</button>
        {loggedIn ? <button onClick={signOut} className="text-red-600">👤<br />Sign Out</button> : <Link href="/login" className="text-blue-600">👤<br />Login</Link>}
      </nav>

      <footer className="bg-green-900 text-white mt-8 p-6">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="KINSKID logo" className="bg-white w-14 h-14 rounded-full object-contain p-1" />
          <div><h2 className="text-xl font-bold">KINSKID'S Market</h2><p className="text-sm text-green-200">Buy and sell anything in Ghana 🇬🇭</p></div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
          <div>
            <h3 className="font-bold text-yellow-400 mb-2">Quick Links</h3>
            <p><Link href="/">Home</Link></p>
            <p className="mt-1"><Link href="/sell">Sell Product</Link></p>
            <p className="mt-1"><Link href="/login">Login</Link></p>
            <p className="mt-1"><Link href="/register">Register</Link></p>
          </div>
            <h3 className="font-bold text-yellow-400 mb-2">Categories</h3>
            <p>Phones • Fashion</p>
            <p className="mt-1">Electronics • Cars</p>
            <p className="mt-1">Home • Beauty • Food</p>
            <p className="mt-1">Building • Agriculture</p>
          </div>
        <div className="bg-green-800 rounded-xl p-4 mt-6 text-sm">
          <h3 className="font-bold text-yellow-400">🛡️ Safety Tips</h3>
          <p className="mt-2">• Meet seller in a safe public place</p>
          <p>• Check product well before you pay</p>
          <p>• Do not send money before you see product</p>
        </div>
        <p className="text-center text-xs text-green-200 mt-6">© 2027 KINSKID'S Market. All rights reserved.</p>
        <p className="text-center text-xs text-green-300 mt-1">Made in Ghana 🇬🇭</p>
      </footer>
    </main>
  );
}