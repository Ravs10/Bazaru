"use client";
import { useState, useEffect, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
const ADMIN_EMAIL = "run4ravish@gmail.com";
const IMGBAZAR_URL = "https://imgbazar.pages.dev/";

/* ============================================================
   BAZARU FINAL COIN SYSTEM - LOCKED
   1 Coin = 5 Paisa | 100 Coins = ₹5 | Min Withdraw ₹40 = 800 Coins
============================================================ */
const COIN_VALUE = 0.05;
const MIN_WITHDRAW_COINS = 800;
const MIN_WITHDRAW_RS = 40;
const DAILY_LOGIN_COINS = 5;
const DAILY_CLAIM_COINS = 5;
const BUY_NOW_COINS = 2;
const MAX_BUY_NOW_PER_DAY = 5;
const STREAK_BONUS = 20;

const getSpinReward = () => {
  const rand = Math.random() * 100;
  if (rand < 40) return 0; // 40% - Better Luck
  if (rand < 70) return 1;
  if (rand < 90) return 2;
  return 5;
};

const maskAccount = (num) => {
  if (!num) return "";
  const s = String(num);
  return "XXXX XXXX " + s.slice(-4);
};

/* ============================================================
   DATA - TERA PURANA WALA JAISE KA TAISA
============================================================ */
const DEFAULT_PRODUCTS = [
  { id: "c09fbc05-5369-48c8-9c3c-b47cde236c7b", title: "Wireless Bluetooth Earbuds", slug: "wireless-bluetooth-earbuds", price: 999, mrp: 2999, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800", category: "Electronics", rating: "4.5", affiliate_url: "https://www.amazon.in/dp/B0CXYZ123", is_active: true },
  { id: "39e156f9-cb62-46c5-b622-8b81d2bcd23b", title: "Smart Watch with Fitness Tracker", slug: "smart-watch-fitness", price: 1499, mrp: 4999, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800", category: "Electronics", rating: "4.4", affiliate_url: "https://www.amazon.in/dp/B0CXYZ124", is_active: true },
  { id: "6692f0fe-297a-42c5-9894-3c0dc4c39461", title: "Men Casual Shirt", slug: "men-casual-shirt", price: 599, mrp: 1499, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800", category: "Fashion", rating: "4.3", affiliate_url: "https://www.amazon.in/dp/B0CXYZ125", is_active: true },
  { id: "ec17db71-6365-4040-b2cb-30cadcdf9aa4", title: "Women Kurti Set", slug: "women-kurti-set", price: 799, mrp: 1999, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800", category: "Fashion", rating: "4.6", affiliate_url: "https://www.amazon.in/dp/B0CXYZ126", is_active: true },
  { id: "b8015a8c-e213-4019-befa-1727cbfe866b", title: "Stainless Steel Water Bottle 1L", slug: "steel-water-bottle-1l", price: 499, mrp: 999, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800", category: "Home & Furniture", rating: "4.5", affiliate_url: "https://www.amazon.in/dp/B0CXYZ127", is_active: true },
  { id: "a1b2c3d4-0001-4000-8000-000000000001", title: "Running Shoes for Men", slug: "running-shoes-men", price: 899, mrp: 2499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800", category: "Footwear", rating: "4.4", affiliate_url: "https://www.amazon.in/dp/B0CXYZ128", is_active: true },
  { id: "a1b2c3d4-0002-4000-8000-000000000002", title: "Air Fryer 4L - Oil Free Cooking", slug: "air-fryer-4l", price: 2999, mrp: 6999, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800", category: "Appliances", rating: "4.6", affiliate_url: "https://www.amazon.in/dp/B0CXYZ129", is_active: true },
  { id: "a1b2c3d4-0003-4000-8000-000000000003", title: "Baby Soft Toy - Teddy Bear", slug: "baby-teddy-bear", price: 399, mrp: 999, image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800", category: "Toys & Baby", rating: "4.7", affiliate_url: "https://www.amazon.in/dp/B0CXYZ130", is_active: true },
  { id: "a1b2c3d4-0004-4000-8000-000000000004", title: "Face Wash + Vitamin C Serum Combo", slug: "face-wash-serum-combo", price: 449, mrp: 999, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800", category: "Beauty", rating: "4.3", affiliate_url: "https://www.amazon.in/dp/B0CXYZ131", is_active: true },
  { id: "a1b2c3d4-0005-4000-8000-000000000005", title: "Yoga Mat Anti-Skid 8mm", slug: "yoga-mat-8mm", price: 599, mrp: 1499, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800", category: "Sports & Fitness", rating: "4.5", affiliate_url: "https://www.amazon.in/dp/B0CXYZ132", is_active: true },
];

const ALL_CATEGORIES = ["Mobiles", "Fashion", "Electronics", "Home & Furniture", "Appliances", "Beauty", "Toys & Baby", "Grocery", "Sports & Fitness", "Footwear", "Jewellery", "Books", "Stationery", "Automotive", "Health & Care"];

const CATEGORIES = [
  { name: "All", icon: "🏷️" },
  { name: "Mobiles", icon: "📱" },
  { name: "Fashion", icon: "👗" },
  { name: "Electronics", icon: "💻" },
  { name: "Home & Furniture", icon: "🏠" },
  { name: "Appliances", icon: "🔌" },
  { name: "Beauty", icon: "💄" },
  { name: "Toys & Baby", icon: "🧸" },
  { name: "Grocery", icon: "🛒" },
  { name: "Sports & Fitness", icon: "🏋️" },
  { name: "Footwear", icon: "👟" },
  { name: "Jewellery", icon: "💍" },
  { name: "Books", icon: "📚" },
  { name: "Stationery", icon: "✏️" },
  { name: "Automotive", icon: "🚗" },
  { name: "Health & Care", icon: "💊" },
];

const SLIDES = [
  { title: "Big Saving Days Are Live!", sub: "Up to 80% Off + Extra Discount on Top Brands", cta: "Shop Now", emoji: "🛍️", bg: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)" },
  { title: "Electronics Mega Sale", sub: "Earbuds, Watches, Speakers — Starting ₹499 Only", cta: "Grab Deal", emoji: "🎧", bg: "linear-gradient(135deg,#0ea5e9 0%,#6366f1 50%,#a855f7 100%)" },
  { title: "Fashion Fest is Here", sub: "Flat 70% Off on Kurtis, Shirts & Shoes", cta: "Explore", emoji: "👟", bg: "linear-gradient(135deg,#f97316 0%,#fb7185 50%,#ec4899 100%)" },
  { title: "Grocery & Home Essentials", sub: "Daily Needs Starting ₹99 Only - Free Delivery", cta: "Shop Grocery", emoji: "🛒", bg: "linear-gradient(135deg,#16a34a 0%,#059669 50%,#0d9488 100%)" },
];

const PAGES = {
  about: { title: "About Us", body: "BAZARU is India's fastest growing deals discovery platform. We find the best deals, loot offers and discounts from top stores like Amazon, Flipkart, Myntra and more, and bring them to you in one place.\n\nOur mission is simple: Help every Indian save money on every online purchase. We are a team based in Uttar Pradesh, India, working daily to find verified and latest offers for you." },
  contact: { title: "Contact Us", body: "We would love to hear from you!\n\nEmail: support@bazaru.in\nWhatsApp: +91 90000 00000\nAddress: Domariaganj, Uttar Pradesh, India - 272189\n\nWorking Hours: Monday to Saturday, 10 AM to 7 PM\nWe reply within 24 hours." },
  privacy: { title: "Privacy Policy", body: "1. We respect your privacy. We do not sell your personal data.\n2. When you login, we only store your email in your browser (localStorage).\n3. We use cookies to remember your cart and wishlist.\n4. When you click BUY NOW, you go to a third-party partner site (EarnKaro / Amazon / Flipkart). Their privacy policy will apply there.\n5. We may show ads from Google AdSense in future.\n6. If you have any question, contact support@bazaru.in" },
  terms: { title: "Terms & Conditions", body: "1. BAZARU is a deals discovery website, not a seller.\n2. All prices shown are from partner websites and may change anytime.\n3. Product delivery, return and refund are handled by the partner seller, not by BAZARU.\n4. By using this site, you agree to our terms.\n5. We can change deals anytime without notice." },
  disclaimer: { title: "Disclaimer & Affiliate Disclosure", body: "IMPORTANT - PLEASE READ:\n\nBAZARU is an affiliate website. When you click on BUY NOW, you may be redirected to a third-party website like EarnKaro, Amazon or Flipkart.\n\nWe may earn a small commission if you buy from that link, at NO extra cost to you. This helps us keep BAZARU free.\n\nWe do not own the products, we do not deliver them, and we are not responsible for product quality, delivery delay, return or refund. Please check price and details on the seller website before buying.\n\nAll trademarks belong to their respective owners." },
  refund: { title: "Refund & Return Policy", body: "Since BAZARU does not sell products directly, we do not process refunds.\n\nIf you bought a product via our link and want to return / refund it, please contact the seller directly (Amazon / Flipkart / Myntra) from your Orders page.\n\nIf you face any issue with a deal link, email us at support@bazaru.in and we will help you." },
  shipping: { title: "Shipping Policy", body: "BAZARU does not ship products. Shipping is done by the partner store where you buy.\n\nDelivery time, shipping charges and tracking will be shown on the partner website at checkout.\n\nMost partners offer Free Delivery above ₹499." },
};

const getReviews = (id) => {
  let h = 0;
  for (let i = 0; i < String(id).length; i++) h = (h * 31 + String(id).charCodeAt(i)) >>> 0;
  return 500 + (h % 15000);
};
/* GLOBAL CSS - Tera purana CSS Jaisa Ka Taisa + Naye Styles Neeche */
const CSS = `
.bz-app{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;background:#f1f3f6;color:#0f172a;min-height:100vh;display:flex;flex-direction:column;overflow-x:hidden;-webkit-font-smoothing:antialiased;scroll-behavior:smooth}
.bz-app *,.bz-app *::before,.bz-app *::after{box-sizing:border-box;margin:0;padding:0}
.bz-app button{font-family:inherit;cursor:pointer;background:none;border:none;color:inherit}
.bz-app a{color:inherit;text-decoration:none}
.bz-app input,.bz-app select{font-family:inherit}
@keyframes bzFade{from{opacity:0}to{opacity:1}}
@keyframes bzUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes bzPop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes bzSlideL{from{transform:translateX(-100%)}to{transform:translateX(0)}}
@keyframes bzSlideR{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes bzFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes bzGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes bzToast{from{opacity:0;transform:translate(-50%,22px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes bzShine{0%{background-position:0% 50%}100%{background-position:300% 50%}}
@keyframes bzPulseGlow{0%,100%{filter:drop-shadow(0 2px 8px rgba(251,191,36,.6))}50%{filter:drop-shadow(0 2px 14px rgba(236,72,153,.7))}}
@keyframes bzSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes bzAnnounce{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.bz-header{position:sticky;top:0;z-index:120;background:linear-gradient(135deg,#4338ca 0%,#7c3aed 45%,#db2777 100%);color:#fff;box-shadow:0 8px 28px rgba(124,58,237,.4)}
.bz-topstrip{background:linear-gradient(90deg,#1e1b4b,#6d28d9,#db2777);color:#f5d0fe;font-size:11.5px;display:flex;justify-content:space-between;gap:10px;padding:6px 18px;flex-wrap:wrap}
.bz-topstrip b{color:#fde047}
.bz-header-inner{max-width:1280px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:12px 18px}
.bz-logo{cursor:pointer;user-select:none;line-height:1;display:flex;flex-direction:column;flex-shrink:0}
.bz-logo b.bz-logo-text{font-size:28px;font-weight:900;font-style:italic;letter-spacing:1.2px;background:linear-gradient(120deg,#fde047 0%,#fbbf24 25%,#fb923c 50%,#f472b6 75%,#fde047 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;animation:bzShine 4s linear infinite,bzPulseGlow 3s ease-in-out infinite;line-height:1}
.bz-logo span{font-size:10px;color:#fde047;font-style:italic;margin-top:3px;font-weight:700;letter-spacing:.5px}
.bz-search{display:flex;align-items:center;background:#fff;border-radius:12px;overflow:hidden;flex:1;max-width:620px;box-shadow:0 4px 16px rgba(0,0,0,.18);transition:.25s}
.bz-search:focus-within{box-shadow:0 0 0 3px rgba(253,224,71,.6)}
.bz-search input{flex:1;border:0;outline:0;padding:11px 14px;font-size:14px;color:#0f172a;background:transparent;min-width:0}
.bz-search-btn{background:linear-gradient(135deg,#fbbf24,#f97316);border:0;color:#fff;padding:0 18px;align-self:stretch;font-size:16px;display:flex;align-items:center;transition:.2s}
.bz-search-btn:hover{filter:brightness(1.1)}
.bz-header-actions{display:flex;gap:8px;margin-left:auto;flex-shrink:0}
.bz-icon-btn{position:relative;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.22);color:#fff;padding:9px 12px;border-radius:11px;font-size:13px;font-weight:700;transition:.22s;white-space:nowrap}
.bz-icon-btn:hover{background:rgba(255,255,255,.3);transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.22)}
.bz-badge{position:absolute;top:-6px;right:-6px;background:linear-gradient(135deg,#fb923c,#ea580c);color:#fff;font-size:10px;min-width:19px;height:19px;border-radius:10px;display:flex;align-items:center;justify-content:center;padding:0 4px;font-weight:800;box-shadow:0 3px 8px rgba(234,88,12,.55);animation:bzPop .25s ease}
.bz-hamburger{display:none;width:42px;height:42px;border-radius:11px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:19px;align-items:center;justify-content:center;transition:.2s;flex-shrink:0}
.bz-hamburger:hover{background:rgba(255,255,255,.34);transform:scale(1.05)}
.bz-mobile-search{display:none;max-width:none;margin:0 16px 12px}
.bz-announce{background:linear-gradient(90deg,#f59e0b,#ef4444,#f59e0b);background-size:200% 100%;color:#fff;text-align:center;padding:7px 14px;font-size:12.5px;font-weight:800;animation:bzAnnounce 4s ease infinite;letter-spacing:.3px}
.bz-catbar{background:#fff;border-bottom:1px solid #e2e8f0;box-shadow:0 2px 12px rgba(15,23,42,.05)}
.bz-catbar-inner{max-width:1280px;margin:0 auto;display:flex;gap:8px;padding:10px 18px;overflow-x:auto;scrollbar-width:none}
.bz-catbar-inner::-webkit-scrollbar{display:none}
.bz-chip{display:flex;align-items:center;gap:7px;padding:9px 16px;border-radius:999px;background:#f1f5f9;border:1px solid transparent;font-size:13px;font-weight:700;color:#334155;white-space:nowrap;transition:.22s}
.bz-chip:hover{background:#ede9fe;color:#6d28d9;transform:translateY(-2px)}
.bz-chip.active{background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;box-shadow:0 6px 18px rgba(168,85,247,.42)}
.bz-main{flex:1;width:100%;max-width:1280px;margin:0 auto;padding:16px 18px 44px}
.bz-hero{position:relative;border-radius:20px;overflow:hidden;color:#fff;min-height:240px;display:flex;align-items:center;box-shadow:0 18px 44px rgba(124,58,237,.38);background-size:200% 200%;animation:bzGrad 9s ease infinite;transition:background-image .5s}
.bz-hero-content{padding:36px;max-width:640px;position:relative;z-index:2;animation:bzUp .5s ease both}
.bz-hero h1{font-size:34px;line-height:1.15;margin-bottom:10px;text-shadow:0 3px 16px rgba(0,0,0,.28);font-weight:800;letter-spacing:-.5px}
.bz-hero p{font-size:15px;opacity:.94;margin-bottom:20px}
.bz-hero-emoji{position:absolute;right:46px;top:50%;transform:translateY(-50%);font-size:126px;opacity:.92;animation:bzFloat 3.2s ease-in-out infinite;pointer-events:none;filter:drop-shadow(0 14px 30px rgba(0,0,0,.35))}
.bz-hero-dots{position:absolute;bottom:16px;left:38px;display:flex;gap:7px;z-index:3}
.bz-dot{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.45);cursor:pointer;transition:.28s}
.bz-dot.active{width:28px;border-radius:999px;background:#fff}
.bz-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:30px 0 16px}
.bz-section-head h2{font-size:21px;font-weight:800;letter-spacing:-.4px}
.bz-count{font-size:12.5px;color:#64748b;font-weight:600}
.bz-select{padding:9px 12px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;font-size:13px;font-weight:700;color:#334155;outline:none;cursor:pointer;transition:.2s}
.bz-select:hover,.bz-select:focus{border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.15)}
.bz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
.bz-card{background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e8ecf3;display:flex;flex-direction:column;transition:transform .32s cubic-bezier(.22,1,.36,1),box-shadow .32s,border-color .32s;animation:bzUp .5s ease both;position:relative}
.bz-card:hover{transform:translateY(-8px);box-shadow:0 20px 44px rgba(124,58,237,.18);border-color:#e9d5ff}
.bz-card-img{position:relative;cursor:pointer;background:#f1f5f9;overflow:hidden;line-height:0}
.bz-card-img img{transition:transform .4s cubic-bezier(.22,1,.36,1)}
.bz-card:hover .bz-card-img img{transform:scale(1.08)}
.bz-off{position:absolute;top:10px;left:10px;background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;font-size:11px;font-weight:800;padding:4px 9px;border-radius:8px;box-shadow:0 4px 12px rgba(22,163,74,.42);z-index:3}
.bz-heart{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.94);border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 3px 10px rgba(15,23,42,.12);transition:.22s;z-index:3}
.bz-heart:hover{transform:scale(1.16);background:#fff}
.bz-heart.active{background:#fee2e2;border-color:#fecaca}
.bz-card-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px;flex:1}
.bz-card-title{font-size:13.5px;font-weight:700;line-height:1.35;color:#1e293b;min-height:38px;cursor:pointer;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;transition:.2s}
.bz-card-title:hover{color:#7c3aed}
.bz-rate{display:inline-flex;align-items:center;gap:3px;background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;font-size:11px;font-weight:800;padding:3px 7px;border-radius:6px}
.bz-reviews{font-size:11.5px;color:#94a3b8;font-weight:600}
.bz-price{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap}
.bz-price b{font-size:19px;font-weight:800;color:#0f172a}
.bz-price s{font-size:12.5px;color:#94a3b8;font-weight:500}
.bz-price em{font-size:12.5px;color:#16a34a;font-weight:800;font-style:normal}
.bz-card-actions{display:flex;gap:8px;margin-top:auto;padding-top:6px}
.bz-btn-cart{flex:1;padding:10px 6px;border-radius:10px;border:1.6px solid #f97316;background:#fff;color:#ea580c;font-size:12.5px;font-weight:800;transition:.22s;text-align:center}
.bz-btn-cart:hover{background:#fff7ed;transform:translateY(-2px);box-shadow:0 8px 16px rgba(249,115,22,.25)}
.bz-btn-buy{flex:1;padding:10px 6px;border-radius:10px;background:linear-gradient(135deg,#fb923c,#ea580c);color:#fff;font-size:12.5px;font-weight:800;transition:.22s;text-align:center}
.bz-btn-buy:hover{filter:brightness(1.08);transform:translateY(-2px);box-shadow:0 10px 20px rgba(234,88,12,.42)}
.bz-primary{background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;border:none;padding:12px 26px;border-radius:12px;font-weight:800;font-size:14px;transition:.22s;box-shadow:0 8px 22px rgba(168,85,247,.42)}
.bz-primary:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(168,85,247,.55);filter:brightness(1.06)}
.bz-ghost{background:#f1f5f9;border:1px solid #e2e8f0;color:#475569;padding:11px 22px;border-radius:11px;font-weight:800;font-size:13px;transition:.2s}
.bz-ghost:hover{background:#e2e8f0;color:#0f172a}
.bz-input{width:100%;padding:12px 14px;border-radius:11px;border:1.5px solid #e2e8f0;font-size:14px;outline:none;transition:.2s;background:#f8fafc;color:#0f172a}
.bz-input:focus{border-color:#a855f7;background:#fff;box-shadow:0 0 0 3px rgba(168,85,247,.16)}
`;
/* CSS CONTINUED - Isko 1B wale CSS ke andar mat chipkana, 1B ke `; ke baad se shuru hai ye, neeche wala pura block alag se paste karna hai, warna CSS toot jayega. Isliye is baar maine CSS ko 2 hisso me toda hai - pehle 1B wala pura CSS close karke, ab ye extra classes alag const me hai */

const CSS2 = `
.bz-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:32px 0 8px}
.bz-feature{display:flex;align-items:center;gap:13px;background:#fff;border:1px solid #e8ecf3;border-radius:14px;padding:16px 18px;transition:.25s}
.bz-feature:hover{transform:translateY(-4px);box-shadow:0 14px 32px rgba(124,58,237,.12);border-color:#e9d5ff}
.bz-feature-icon{font-size:26px}
.bz-feature b{display:block;font-size:13.5px;color:#0f172a}
.bz-feature small{font-size:11.5px;color:#94a3b8;font-weight:600}
.bz-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(3px);z-index:190;animation:bzFade .25s ease}
.bz-drawer{position:fixed;top:0;bottom:0;left:0;width:305px;max-width:86vw;background:#fff;z-index:200;box-shadow:0 0 50px rgba(0,0,0,.3);animation:bzSlideL .32s cubic-bezier(.22,1,.36,1);display:flex;flex-direction:column;overflow-y:auto}
.bz-drawer.right{left:auto;right:0;width:410px;max-width:93vw;animation:bzSlideR .32s cubic-bezier(.22,1,.36,1)}
.bz-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;background:linear-gradient(135deg,#4338ca,#7c3aed,#db2777);color:#fff;position:sticky;top:0;z-index:2}
.bz-drawer-head h3{font-size:16px;font-weight:800;display:flex;align-items:center;gap:8px}
.bz-close{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.18);border:none;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center;transition:.25s}
.bz-close:hover{background:rgba(255,255,255,.38);transform:rotate(90deg)}
.bz-drawer-user{display:flex;align-items:center;gap:12px;padding:16px 20px;background:linear-gradient(135deg,#eef2ff,#f5f3ff);border-bottom:1px solid #e2e8f0}
.bz-avatar{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;box-shadow:0 6px 18px rgba(236,72,153,.42);flex-shrink:0}
.bz-drawer-title{font-size:11px;font-weight:800;letter-spacing:1px;color:#94a3b8;padding:16px 20px 8px;text-transform:uppercase}
.bz-menu-link{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:14px;font-weight:700;color:#334155;border-bottom:1px solid #f1f5f9;transition:.22s;width:100%;text-align:left}
.bz-menu-link:hover{background:#f5f3ff;color:#6d28d9;padding-left:27px}
.bz-cart-item{display:flex;gap:12px;padding:14px 20px;border-bottom:1px solid #f1f5f9;animation:bzUp .3s ease both}
.bz-cart-thumb{width:62px;height:62px;border-radius:13px;background:linear-gradient(135deg,#eef2ff,#f5f3ff);overflow:hidden;flex-shrink:0}
.bz-cart-thumb img{width:100%;height:100%;object-fit:cover}
.bz-qty{display:flex;align-items:center;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;width:fit-content;margin-top:6px}
.bz-qty button{width:27px;height:27px;background:#f8fafc;border:none;font-size:14px;font-weight:800;color:#475569;transition:.15s}
.bz-qty button:hover{background:#ede9fe;color:#6d28d9}
.bz-qty span{width:34px;text-align:center;font-size:13px;font-weight:800}
.bz-cart-foot{padding:16px 20px;border-top:1px solid #e2e8f0;background:#fff;box-shadow:0 -8px 26px rgba(15,23,42,.07);position:sticky;bottom:0}
.bz-cart-row{display:flex;justify-content:space-between;font-size:13.5px;color:#475569;padding:4px 0;font-weight:600}
.bz-cart-row.bz-total{font-size:17px;font-weight:800;color:#0f172a;border-top:1px dashed #e2e8f0;margin-top:6px;padding-top:10px}
.bz-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 20px;text-align:center;gap:6px}
.bz-empty div{font-size:56px;animation:bzFloat 3s ease-in-out infinite}
.bz-empty h4{font-size:16px;font-weight:800}
.bz-empty p{font-size:13px;color:#94a3b8;font-weight:600}
.bz-spinner{width:52px;height:52px;border-radius:50%;border:4px solid #e9d5ff;border-top-color:#a855f7;animation:bzSpin .8s linear infinite}
.bz-modal{position:fixed;inset:0;z-index:210;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.6);backdrop-filter:blur(4px);animation:bzFade .2s ease}
.bz-modal-card{background:#fff;border-radius:18px;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;box-shadow:0 30px 90px rgba(15,23,42,.4);animation:bzPop .3s cubic-bezier(.22,1,.36,1);position:relative}
.bz-modal-img{height:280px;background:#f1f5f9;overflow:hidden}
.bz-modal-img img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.bz-modal-img:hover img{transform:scale(1.06)}
.bz-modal-actions{display:flex;gap:10px}
.bz-modal-actions>*{flex:1}
.bz-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:300;background:#0f172a;color:#fff;padding:12px 20px;border-radius:12px;font-size:13.5px;font-weight:700;box-shadow:0 16px 44px rgba(15,23,42,.45);display:flex;align-items:center;gap:9px;animation:bzToast .3s cubic-bezier(.22,1,.36,1);max-width:92vw}
.bz-toast.success{background:linear-gradient(135deg,#16a34a,#15803d)}
.bz-toast.error{background:linear-gradient(135deg,#dc2626,#b91c1c)}
.bz-info{max-width:840px;margin:0 auto;background:#fff;border-radius:18px;padding:34px;box-shadow:0 14px 34px rgba(15,23,42,.07);animation:bzUp .35s ease both;border:1px solid #e8ecf3}
.bz-info h1{font-size:26px;margin-bottom:16px;background:linear-gradient(135deg,#4338ca,#a855f7,#db2777);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.bz-info p{white-space:pre-line;line-height:1.8;color:#334155;font-size:14px}
.bz-back{display:inline-flex;align-items:center;gap:6px;margin-bottom:18px;background:#f1f5f9;border:1px solid #e2e8f0;padding:9px 16px;border-radius:10px;font-weight:800;font-size:13px;color:#475569;transition:.22s}
.bz-back:hover{background:#ede9fe;color:#6d28d9;border-color:#e9d5ff;transform:translateX(-3px)}
.bz-footer{background:#0f172a;color:#cbd5e1;margin-top:auto;position:relative;overflow:hidden}
.bz-footer::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#6366f1,#a855f7,#db2777,#f97316,#6366f1);background-size:300% 100%;animation:bzGrad 6s linear infinite}
.bz-footer-inner{max-width:1280px;margin:0 auto;padding:44px 18px 24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:28px}
.bz-foot-title{font-size:11.5px;font-weight:800;letter-spacing:1.2px;color:#64748b;margin-bottom:12px}
.bz-flink{display:block;font-size:13px;color:#94a3b8;padding:5px 0;transition:.22s;text-align:left;font-weight:600}
.bz-flink:hover{color:#fff;transform:translateX(5px)}
.bz-social{width:36px;height:36px;border-radius:50%;background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:15px;transition:.22s}
.bz-social:hover{background:linear-gradient(135deg,#6366f1,#ec4899);transform:translateY(-3px);box-shadow:0 8px 18px rgba(236,72,153,.4)}
.bz-news{display:flex;gap:8px;max-width:340px;margin-top:10px}
.bz-news input{flex:1;padding:10px 14px;border-radius:10px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:13px;outline:none;min-width:0}
.bz-news input:focus{border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.22)}
.bz-foot-bottom{max-width:1280px;margin:0 auto;border-top:1px solid #1e293b;padding:18px 18px 10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:12px;color:#94a3b8;font-weight:600}
.bz-foot-note{max-width:1280px;margin:0 auto;padding:0 18px 26px;font-size:11px;color:#64748b;line-height:1.6}
.bz-coin-lock{background:#fef3c7;border:1.5px dashed #f59e0b;border-radius:12px;padding:14px;text-align:center}
.bz-progress{height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin:10px 0}
.bz-progress > div{height:100%;background:linear-gradient(90deg,#6366f1,#a855f7,#ec4899);transition:.4s}
.bz-profile-input{width:100%;padding:12px 14px;border-radius:11px;border:1.5px solid #e2e8f0;font-size:14px;outline:none;background:#f8fafc;margin-bottom:10px;color:#0f172a}
.bz-ad-slot{background:#f8fafc;border:1px dashed #cbd5e1;border-radius:12px;padding:12px;text-align:center;margin:18px 0;font-size:11px;color:#94a3b8}
.bz-rulebook{background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:16px;font-size:13px;line-height:1.7;color:#334155;white-space:pre-line}
@media (max-width:900px){
  .bz-hamburger{display:flex}
  .bz-desktop-search{display:none!important}
  .bz-mobile-search{display:flex}
  .bz-header-inner{padding:10px 14px;gap:9px}
  .bz-logo b.bz-logo-text{font-size:24px}
}
@media (max-width:640px){
  .bz-hide-sm{display:none}
  .bz-icon-btn{padding:9px 10px}
  .bz-main{padding:12px 12px 36px}
  .bz-hero{min-height:190px;border-radius:16px}
  .bz-hero h1{font-size:23px}
  .bz-hero p{font-size:13px;margin-bottom:14px}
  .bz-hero-emoji{font-size:74px;right:12px;opacity:.55}
  .bz-hero-content{padding:24px 20px}
  .bz-hero-dots{left:22px;bottom:12px}
  .bz-grid{grid-template-columns:repeat(2,1fr);gap:10px}
  .bz-card-body{padding:10px 10px 12px;gap:6px}
  .bz-card-title{font-size:12.5px;min-height:34px}
  .bz-price b{font-size:16px}
  .bz-btn-cart,.bz-btn-buy{font-size:11px;padding:9px 4px}
  .bz-section-head h2{font-size:18px}
  .bz-info{padding:22px 18px;border-radius:14px}
  .bz-info h1{font-size:21px}
  .bz-modal-img{height:200px}
  .bz-topstrip{font-size:10.5px;padding:5px 12px}
}
`;
export default function Home() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [newPassword, setNewPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [hiddenProducts, setHiddenProducts] = useState([]);
  const [showHiddenTab, setShowHiddenTab] = useState(false);
  const [adminTab, setAdminTab] = useState("overview");
  const [userSearch, setUserSearch] = useState("");
  const [userSort, setUserSort] = useState("newest");
  const [page, setPage] = useState(null);
  const [slide, setSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState("00:00:00");
  const [toast, setToast] = useState(null);
  const [newProd, setNewProd] = useState({ title: "", price: "", mrp: "", category: "Electronics", image: "", affiliate_url: "" });
  const [showCoinShop, setShowCoinShop] = useState(false);
  const [newSlide, setNewSlide] = useState({ title: "", sub: "", cta: "Shop Now", emoji: "🛍️", bg: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)" });
  const [slides, setSlides] = useState(SLIDES);
  const [coins, setCoins] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [clicks, setClicks] = useState([]);
  const [clickFilter, setClickFilter] = useState("daily");
  const [editingProduct, setEditingProduct] = useState(null);
  const [editProd, setEditProd] = useState({ title: "", price: "", mrp: "", category: "Electronics", image: "", affiliate_url: "" });
  const [loginHistory, setLoginHistory] = useState([]);
  const [loginSearch, setLoginSearch] = useState("");
  const [loginFilter, setLoginFilter] = useState("all");
  const [adminRole, setAdminRole] = useState("full_admin");
  const [adminPerms, setAdminPerms] = useState({ products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true });
  const [banTarget, setBanTarget] = useState(null);
  const [banReason, setBanReason] = useState("");
  const [banDays, setBanDays] = useState("7");
  const [announcement, setAnnouncement] = useState("");
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [banList, setBanList] = useState([]);
  const [walletBalance, setWalletBalance] = useState(0);
  const [orderIdInput, setOrderIdInput] = useState("");
  const [orderScreenshot, setOrderScreenshot] = useState("");
  const [coinHistory, setCoinHistory] = useState([]);
  const [cashbackHistory, setCashbackHistory] = useState([]);
  const [showDashboard, setShowDashboard] = useState(false);
  const [dashboardConfig, setDashboardConfig] = useState({ enabled: true, showWallet: true, showCoinHistory: true, showCashback: true, showLevel: true, welcomeMessage: "Welcome to your BAZARU Dashboard! Earn coins, track cashback and grow your rewards." });
  const [userDashboardEnabled, setUserDashboardEnabled] = useState(true);
  const [coinAdjustTarget, setCoinAdjustTarget] = useState(null);
  const [coinAdjustAmount, setCoinAdjustAmount] = useState("");
  const [coinAdjustMode, setCoinAdjustMode] = useState("add");
  const [coinAdjustReason, setCoinAdjustReason] = useState("");
  const [activityLog, setActivityLog] = useState([]);
  const [activitySearch, setActivitySearch] = useState("");
  const [adminProductSearch, setAdminProductSearch] = useState("");
  const [adminProductSort, setAdminProductSort] = useState("newest");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [chartFilter, setChartFilter] = useState("daily");
  const [adminCoinHistory, setAdminCoinHistory] = useState([]);
  const [coinHistorySearch, setCoinHistorySearch] = useState("");
  // ===== NAYE STATES - SIRF YE 6 NAYE HAIN, BAAKI SAB TERA PURANA HAI =====
  const [showProfile, setShowProfile] = useState(false);
  const [showRuleBook, setShowRuleBook] = useState(false);
  const [profileForm, setProfileForm] = useState({ full_name: "", mobile: "", upi_id: "", bank_name: "", account_number: "", ifsc_code: "", account_holder: "" });
  const [spinResult, setSpinResult] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [withdrawRequests, setWithdrawRequests] = useState([]);
  const [streakCount, setStreakCount] = useState(0);

  const notify = (msg, type = "success") => setToast({ msg, type, id: Date.now() });

  const isBlockedBySuperAdmin = (u) => u?.blocked_by === "super_admin" || u?.blocked_by === "super";
  const canUnblockUser = (u) => {
    if (!u?.is_blocked) return false;
    if (isBlockedBySuperAdmin(u)) return user?.email === ADMIN_EMAIL;
    return true;
  };

  const exportToCSV = (rows, filename) => {
    if (!rows || rows.length === 0) return notify("Nothing to export!", "error");
    const headers = Object.keys(rows[0]);
    const csv = [headers.join(","), ...rows.map(r => headers.map(h => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    notify(`${filename} downloaded!`);
  };
  const exportUsersCSV = () => exportToCSV(allUsers.map(u => ({ email: u.email, coins: u.coins || 0, wallet: u.wallet_balance || 0, is_admin: u.is_admin ? "Yes" : "No", is_blocked: u.is_blocked ? "Yes" : "No", login_count: u.login_count || 0, last_login: u.last_login_at || "", joined: u.created_at || "" })), "bazaru-users.csv");
  const exportClicksCSV = () => exportToCSV(clicks.map(c => ({ email: c.email || "", product: c.product_title || "", date: c.created_at || "" })), "bazaru-clicks.csv");
  const exportCoinsCSV = () => exportToCSV(adminCoinHistory.map(h => ({ email: h.email || "", type: h.type || "", coins_change: h.coins_change || 0, amount: h.amount || 0, order_id: h.order_id || "", note: h.note || "", date: h.created_at || "" })), "bazaru-coin-history.csv");

  const getTopProductsChart = () => {
    const map = {};
    clicks.forEach(c => { const t = c.product_title || "Unknown"; map[t] = (map[t] || 0) + 1; });
    return Object.entries(map).map(([title, count]) => ({ title, count })).sort((a, b) => b.count - a.count).slice(0, 5);
  };
  const getDailyClicksChart = (days) => {
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      const count = clicks.filter(c => c.created_at && new Date(c.created_at).toDateString() === d.toDateString()).length;
      out.push({ label, count });
    }
    return out;
  };
  const loadAdminCoinHistory = async () => {
    try {
      const { data } = await supabase.from("coin_history").select("*").order("created_at", { ascending: false }).limit(200);
      if (data) setAdminCoinHistory(data);
    } catch (e) {}
  };
  const logActivity = async (action, target, details) => {
    const entry = { admin_email: user?.email || "Unknown", action, target: target || "", details: details || "", created_at: new Date().toISOString() };
    setActivityLog(prev => [entry, ...prev].slice(0, 200));
    try { await supabase.from("activity_log").insert([entry]); } catch (e) {}
    try {
      const prev = JSON.parse(localStorage.getItem("bazaru_activity_log") || "[]");
      localStorage.setItem("bazaru_activity_log", JSON.stringify([entry, ...prev].slice(0, 200)));
    } catch (e) {}
  };
  const loadActivityLog = async () => {
    try {
      const { data } = await supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(200);
      if (data && data.length > 0) { setActivityLog(data); return; }
    } catch (e) {}
    try {
      const local = JSON.parse(localStorage.getItem("bazaru_activity_log") || "[]");
      if (local.length > 0) setActivityLog(local);
    } catch (e) {}
  };
  const toggleSelectProduct = (id) => setSelectedProducts(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const bulkHideProducts = async () => {
    if (selectedProducts.length === 0) return notify("Select at least 1 product first!", "error");
    if (!confirm(`Hide ${selectedProducts.length} products?`)) return;
    for (const id of selectedProducts) await supabase.from("products").update({ is_active: false }).eq("id", id);
    const moved = products.filter(p => selectedProducts.includes(p.id));
    setProducts(prev => prev.filter(p => !selectedProducts.includes(p.id)));
    setHiddenProducts(prev => [...moved, ...prev]);
    await logActivity("BULK HIDE", `${selectedProducts.length} products`, moved.map(p => p.title).join(", "));
    notify(`${selectedProducts.length} products hidden`);
    setSelectedProducts([]);
  };
  const bulkDeleteProducts = async () => {
    if (selectedProducts.length === 0) return notify("Select at least 1 product first!", "error");
    if (!confirm(`Delete ${selectedProducts.length} products permanently?`)) return;
    if (!isSuperAdmin) {
      for (const id of selectedProducts) {
        const p = products.find(x => x.id === id);
        await supabase.from("approvals").insert([{ type: 'delete_product', requested_by: user.email, target_email: p?.title || id, target_id: id, status: 'pending' }]);
      }
      notify("Bulk Delete Request sent to Super Admin!");
      setSelectedProducts([]); loadApprovals(); return;
    }
    for (const id of selectedProducts) await supabase.from("products").delete().eq("id", id);
    const deleted = products.filter(p => selectedProducts.includes(p.id));
    setProducts(prev => prev.filter(p => !selectedProducts.includes(p.id)));
    setHiddenProducts(prev => prev.filter(p => !selectedProducts.includes(p.id)));
    await logActivity("BULK DELETE", `${selectedProducts.length} products`, deleted.map(p => p.title).join(", "));
    notify(`${selectedProducts.length} products deleted`, "error");
    setSelectedProducts([]);
  };
  const bulkShowProducts = async () => {
    if (selectedProducts.length === 0) return notify("Select at least 1 product first!", "error");
    for (const id of selectedProducts) await supabase.from("products").update({ is_active: true }).eq("id", id);
    const moved = hiddenProducts.filter(p => selectedProducts.includes(p.id));
    setHiddenProducts(prev => prev.filter(p => !selectedProducts.includes(p.id)));
    setProducts(prev => [...moved, ...prev]);
    await logActivity("BULK SHOW", `${selectedProducts.length} products`, moved.map(p => p.title).join(", "));
    notify(`${selectedProducts.length} products visible again`);
    setSelectedProducts([]);
  };
  const logCoinHistory = async (targetUser, type, coinsChange, amount, orderId, note) => {
    try { await supabase.from("coin_history").insert([{ user_id: targetUser?.id || user?.id, email: targetUser?.email || user?.email, type: type, coins_change: coinsChange || 0, amount: amount || 0, order_id: orderId || null, note: note || "" }]); } catch (e) {}
  };
  const loadCoinHistory = async (targetId) => {
    const uid = targetId || user?.id;
    if (!uid) return;
    try {
      const { data } = await supabase.from("coin_history").select("*").eq("user_id", uid).order("created_at", { ascending: false }).limit(100);
      if (data) setCoinHistory(data);
    } catch (e) {}
  };
  const loadCashbackHistory = async (targetId) => {
    const uid = targetId || user?.id;
    if (!uid) return;
    try {
      const { data } = await supabase.from("approvals").select("*").eq("target_id", uid).eq("type", "cashback").order("created_at", { ascending: false }).limit(50);
      if (data) setCashbackHistory(data);
    } catch (e) {}
  };
    const loadDashboardConfig = async () => {
    try {
      const { data } = await supabase.from("dashboard_config").select("*").eq("key", "global").single();
      if (data?.value) setDashboardConfig({ enabled: true, showWallet: true, showCoinHistory: true, showCashback: true, showLevel: true, welcomeMessage: "Welcome to your BAZARU Dashboard! Earn coins, track cashback and grow your rewards.", ...data.value });
    } catch (e) {}
    try {
      if (user?.id) {
        const { data: prof } = await supabase.from("profiles").select("dashboard_enabled").eq("id", user.id).single();
        if (prof) setUserDashboardEnabled(prof.dashboard_enabled !== false);
      }
    } catch (e) {}
  };
  const saveDashboardConfig = async (newConfig) => {
    if (!isSuperAdmin) return notify("Only Super Admin can control Dashboard settings!", "error");
    setDashboardConfig(newConfig);
    try {
      await supabase.from("dashboard_config").upsert({ key: "global", value: newConfig }, { onConflict: "key" });
      notify("Dashboard settings saved");
    } catch (e) { notify("Saved locally. Dashboard table not found, please run SQL.", "error"); }
  };
  const toggleUserDashboard = async (targetUser, enabled) => {
    if (!isSuperAdmin && !isAdmin) return notify("Only Admin can control User Dashboard!", "error");
    const { error } = await supabase.from("profiles").update({ dashboard_enabled: enabled }).eq("id", targetUser.id);
    if (error) return notify("Error: " + error.message, "error");
    notify(enabled ? "User Dashboard Enabled" : "User Dashboard Disabled for this user");
    loadAllUsers();
  };
  const openDashboard = async () => {
    if (!user) return notify("Please Login first!", "error");
    if (!dashboardConfig.enabled) return notify("Dashboard is currently disabled by Admin.", "error");
    if (!userDashboardEnabled && !isSuperAdmin) return notify("Your Dashboard is disabled by Admin. Please contact support.", "error");
    await loadCoinHistory(); await loadCashbackHistory(); await loadWallet();
    setShowDashboard(true);
  };
  const recordLogin = async (authUser, prof) => {
    const now = new Date().toISOString();
    const entry = { id: Date.now(), email: authUser.email, user_id: authUser.id, created_at: now, status: prof?.is_blocked ? "blocked" : "success" };
    try {
      const prev = JSON.parse(localStorage.getItem("bazaru_login_history") || "[]");
      const next = [entry, ...prev].slice(0, 200);
      localStorage.setItem("bazaru_login_history", JSON.stringify(next));
      setLoginHistory(next);
    } catch (e) {}
    try { await supabase.from("profiles").update({ last_login_at: now, login_count: (prof?.login_count || 0) + 1 }).eq("id", authUser.id); } catch (e) {}
    try { await supabase.from("login_history").insert([{ user_id: authUser.id, email: authUser.email, created_at: now }]); } catch (e) {}
  };
  const loadLoginHistory = async () => {
    try {
      const { data } = await supabase.from("login_history").select("*").order("created_at", { ascending: false }).limit(200);
      if (data && data.length > 0) { setLoginHistory(data); return; }
    } catch (e) {}
    try {
      const local = JSON.parse(localStorage.getItem("bazaru_login_history") || "[]");
      if (local.length > 0) { setLoginHistory(local); return; }
    } catch (e) {}
    const fromUsers = (allUsers || []).filter(u => u.last_login_at).map((u, i) => ({ id: u.id || i, email: u.email, user_id: u.id, created_at: u.last_login_at, status: u.is_blocked ? "blocked" : "success" }));
    setLoginHistory(fromUsers);
  };
  const loadProfile = async (authUser) => {
    if (!authUser) return null;
    const { data: existing } = await supabase.from("profiles").select("*").eq("email", authUser.email).maybeSingle();
    if (existing) return existing;
    const { data: newProf, error } = await supabase.from("profiles").insert([{ id: authUser.id, email: authUser.email, name: authUser.email.split("@")[0], coins: 10, is_admin: authUser.email === ADMIN_EMAIL }]).select().single();
    if (error) return { id: authUser.id, email: authUser.email, name: authUser.email.split("@")[0], coins: 10, is_admin: authUser.email === ADMIN_EMAIL };
    return newProf;
  };
  const handleSignup = async () => {
    if (!email.includes("@")) return notify("Enter a valid email", "error");
    if (password.length < 6) return notify("Password must be at least 6 characters", "error");
    setAuthLoading(true);
    const { error } = await supabase.auth.signUp({ email: email.trim(), password });
    setAuthLoading(false);
    if (error) return notify(error.message, "error");
    notify("Account created! Now Login");
    setAuthMode("login");
  };
  const handleAuthLogin = async () => {
    if (!email || !password) return notify("Enter both Email & Password", "error");
    setAuthLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setAuthLoading(false);
    if (error) return notify("Wrong email or password!", "error");
    const prof = await loadProfile(data.user);
    if (prof?.is_blocked) {
      await supabase.auth.signOut();
      const reason = prof?.ban_reason ? ` Reason: ${prof.ban_reason}` : "";
      const until = prof?.banned_until ? ` Until: ${new Date(prof.banned_until).toLocaleString("en-IN")}.` : "";
      return notify(`Your account has been blocked.${reason}${until}`, "error");
    }
    const u = { id: data.user.id, email: data.user.email, name: prof?.name || email.split("@")[0], is_admin: prof?.is_admin === true, coins: prof?.coins || 0 };
    setUser(u); setCoins(prof?.coins || 0); setWalletBalance(prof?.wallet_balance || 0); setUserDashboardEnabled(prof?.dashboard_enabled !== false);
    if (prof?.is_admin === true || data.user.email === ADMIN_EMAIL) setIsAdmin(true);
    setShowLogin(false); setPassword("");
    await recordLogin(data.user, prof);
    notify(`Welcome, ${u.name}!`);
  };
  const handleForgot = async () => {
    if (!email.includes("@")) return notify("Enter email first, then press Forgot", "error");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
    if (error) return notify(error.message, "error");
    notify("Reset link sent to your email! Check your inbox");
  };
  const handleChangePassword = async () => {
    if (newPassword.length < 6) return notify("New password must be 6+ characters", "error");
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return notify(error.message, "error");
    notify("Password changed"); setNewPassword("");
  };
  const handleResetPassword = async () => {
    if (newPassword.length < 6) return notify("Password must be at least 6 characters", "error");
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return notify(error.message, "error");
    notify("Password changed! Now Login");
    setShowResetPassword(false); setNewPassword(""); setShowLogin(true);
  };
  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null); setIsAdmin(false); setCoins(0); setWalletBalance(0);
    notify("Logged out", "error");
  };
  const isSuperAdmin = user?.email === ADMIN_EMAIL;
  const loadAllUsers = async () => {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    if (data) setAllUsers(data);
  };
  const loadWallet = async () => {
    if (!user?.id) return;
    const { data } = await supabase.from("profiles").select("wallet_balance").eq("id", user.id).single();
    if (data) setWalletBalance(data.wallet_balance || 0);
  };

    const loadPerms = async () => {
    if (!user) return;
    if (user.email === ADMIN_EMAIL) {
      setAdminRole("super_admin");
      setAdminPerms({ products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true });
      return;
    }
    try {
      const { data } = await supabase.from("profiles").select("admin_role, admin_perms").eq("id", user.id).single();
      if (data) {
        setAdminRole(data.admin_role || "full_admin");
        if (data.admin_perms) {
          const p = typeof data.admin_perms === "string" ? JSON.parse(data.admin_perms) : data.admin_perms;
          setAdminPerms({ products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true, ...p });
        }
      }
    } catch (e) {}
  };
  const canSee = (tab) => {
    if (isSuperAdmin) return true;
    if (adminRole === "full_admin") return true;
    if (adminRole === "limited_admin") return adminPerms[tab] === true;
    return false;
  };
  const checkAutoUnblock = async () => {
    try {
      const now = new Date().toISOString();
      const { data } = await supabase.from("profiles").select("id, email").not("banned_until", "is", null).lt("banned_until", now);
      if (data && data.length > 0) {
        for (const u of data) await supabase.from("profiles").update({ is_blocked: false, banned_until: null, ban_reason: null, blocked_by: null }).eq("id", u.id);
        loadAllUsers();
      }
    } catch (e) {}
  };
  const banUser = async () => {
    if (!banTarget || !isSuperAdmin) return notify("Only Super Admin can ban", "error");
    if (!banReason.trim()) return notify("Enter a ban reason", "error");
    const days = Number(banDays) || 7;
    const until = new Date(); until.setDate(until.getDate() + days);
    const { error } = await supabase.from("profiles").update({ is_blocked: true, banned_until: until.toISOString(), ban_reason: banReason.trim(), blocked_by: "super_admin" }).eq("id", banTarget.id);
    if (error) return notify("Ban failed: " + error.message, "error");
    await logActivity("BAN USER", banTarget.email, `Reason: ${banReason} | Days: ${days}`);
    notify(`${banTarget.email} banned for ${days} days`);
    setBanTarget(null); setBanReason(""); setBanDays("7");
    loadAllUsers(); loadBanList(); loadActivityLog();
  };
  const unbanUser = async (u) => {
    if (isBlockedBySuperAdmin(u) && !isSuperAdmin) return notify("This user was blocked by Super Admin. Only Super Admin can unblock!", "error");
    const { error } = await supabase.from("profiles").update({ is_blocked: false, banned_until: null, ban_reason: null, blocked_by: null }).eq("id", u.id);
    if (error) return notify("Unban failed: " + error.message, "error");
    await logActivity("UNBAN USER", u.email, "User unbanned");
    notify("User unbanned");
    loadAllUsers(); loadBanList(); loadActivityLog();
  };
  const loadBanList = async () => {
    try {
      const { data } = await supabase.from("profiles").select("*").eq("is_blocked", true).order("banned_until", { ascending: false });
      setBanList(data || []);
    } catch (e) {}
  };
  const saveAnnouncement = async () => {
    try {
      localStorage.setItem("bazaru_announcement", newAnnouncement);
      setAnnouncement(newAnnouncement);
      try { await supabase.from("site_settings").upsert({ key: "announcement", value: newAnnouncement, updated_at: new Date().toISOString() }, { onConflict: "key" }); } catch (e) {}
      await logActivity("ANNOUNCEMENT", "Site Banner", newAnnouncement);
      notify("Announcement saved");
    } catch (e) { notify("Save failed", "error"); }
  };
  const saveAdminPerms = async (targetId, role, perms) => {
    if (!isSuperAdmin) return notify("Only Super Admin can change permissions", "error");
    const { error } = await supabase.from("profiles").update({ admin_role: role, admin_perms: perms }).eq("id", targetId);
    if (error) return notify("Error: " + error.message, "error");
    notify("Permissions updated"); loadAllUsers();
  };
  const loadApprovals = async () => {
    const { data } = await supabase.from("approvals").select("*").eq("status", "pending").order("created_at", { ascending: false });
    if (data) setApprovals(data);
  };
  const loadHiddenProducts = async () => {
    const { data, error } = await supabase.from("products").select("*").eq("is_active", false).order("created_at", { ascending: false });
    if (error) return notify("Could not load hidden products: " + error.message, "error");
    setHiddenProducts(data || []);
  };
  const sendApprovalRequest = async (type, targetUser, extra = {}) => {
    const { error } = await supabase.from("approvals").insert([{ type: type, requested_by: user.email, target_email: targetUser.email, target_id: targetUser.id, amount: extra.amount || 0, make_admin: extra.make_admin || false, status: 'pending' }]);
    if (error) return notify("Error: " + error.message, "error");
    notify("Request sent to Super Admin! Wait for approval");
    loadApprovals();
  };
  const adjustCoinsBySuperAdmin = async () => {
    if (!isSuperAdmin) return notify("Only Super Admin can manipulate coins!", "error");
    if (!coinAdjustTarget) return notify("Select a user first", "error");
    const amt = Number(coinAdjustAmount);
    if (!coinAdjustAmount || isNaN(amt)) return notify("Enter a valid coin amount", "error");
    const { data: prof } = await supabase.from("profiles").select("coins").eq("id", coinAdjustTarget.id).single();
    const current = prof?.coins || 0;
    let newTotal = current; let change = 0; let logType = "admin_adjust";
    let note = coinAdjustReason.trim() || "Adjusted by Super Admin";
    if (coinAdjustMode === "add") { newTotal = current + amt; change = amt; }
    if (coinAdjustMode === "remove") { newTotal = Math.max(0, current - amt); change = -(current - newTotal); }
    if (coinAdjustMode === "set") { newTotal = Math.max(0, amt); change = newTotal - current; note = `Coins set to ${newTotal} by Super Admin. ${note}`; }
    if (coinAdjustMode === "reset") { newTotal = 0; change = -current; logType = "reset"; note = `Coins reset to 0 by Super Admin. ${note}`; }
    const { error } = await supabase.from("profiles").update({ coins: newTotal }).eq("id", coinAdjustTarget.id);
    if (error) return notify("Coin update failed: " + error.message, "error");
    await logCoinHistory(coinAdjustTarget, logType, change, 0, null, note);
    await logActivity("COIN ADJUST", coinAdjustTarget.email, `${note} | ${current} -> ${newTotal}`);
    if (user?.id === coinAdjustTarget.id) setCoins(newTotal);
    notify(`${coinAdjustTarget.email} coins updated: ${current} -> ${newTotal}`);
    setCoinAdjustTarget(null); setCoinAdjustAmount(""); setCoinAdjustReason(""); setCoinAdjustMode("add");
    loadAllUsers(); loadCoinHistory(coinAdjustTarget.id); loadActivityLog(); loadAdminCoinHistory();
  };
  const getCoinLevel = (c) => {
    if (c < 50) return { name: "Bronze", color: "#b45309", next: 50 };
    if (c < 150) return { name: "Silver", color: "#64748b", next: 150 };
    if (c < 300) return { name: "Gold", color: "#ca8a04", next: 300 };
    if (c < 600) return { name: "Platinum", color: "#0e7490", next: 600 };
    return { name: "Diamond", color: "#7c3aed", next: null };
  };
  const handleEditProduct = (p) => {
    setEditingProduct(p);
    setEditProd({ title: p.title, price: String(p.price), mrp: String(p.mrp || ""), category: p.category || "Electronics", image: p.image || "", affiliate_url: p.affiliate_url || "" });
  };
  const handleHideProduct = async (p) => {
    if (!isAdmin) return notify("Only Admin can hide products", "error");
    const { error } = await supabase.from("products").update({ is_active: false }).eq("id", p.id);
    if (error) return notify("Hide failed: " + error.message, "error");
    setProducts(prev => prev.filter(x => x.id !== p.id));
    setHiddenProducts(prev => [p, ...prev]);
    await logActivity("HIDE PRODUCT", p.title, "Product hidden from store");
    notify("Product hidden");
  };
  const handleShowProduct = async (p) => {
    const { error } = await supabase.from("products").update({ is_active: true }).eq("id", p.id);
    if (error) return notify("Show failed: " + error.message, "error");
    setHiddenProducts(prev => prev.filter(x => x.id !== p.id));
    setProducts(prev => [p, ...prev]);
    await logActivity("SHOW PRODUCT", p.title, "Product made visible");
    notify("Product visible again");
  };
  const handleDeleteProduct = async (p) => {
    if (!isAdmin) return notify("Only Admin can delete", "error");
    if (!confirm(`Delete "${p.title}"?`)) return;
    if (!isSuperAdmin) {
      await supabase.from("approvals").insert([{ type: 'delete_product', requested_by: user.email, target_email: p.title, target_id: p.id, status: 'pending' }]);
      notify("Delete Request sent to Super Admin!");
      loadApprovals(); return;
    }
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) return notify("Delete failed: " + error.message, "error");
    setProducts(prev => prev.filter(x => x.id !== p.id));
    setHiddenProducts(prev => prev.filter(x => x.id !== p.id));
    await logActivity("DELETE PRODUCT", p.title, "Product deleted permanently");
    notify("Product deleted", "error");
  };
  const handleAddProduct = async () => {
    if (!newProd.title.trim() || !newProd.price) return notify("Title & Price required", "error");
    if (!isAdmin) return notify("Only Admin can add products", "error");
    const price = Number(newProd.price); const mrp = Number(newProd.mrp || newProd.price);
    const row = { title: newProd.title.trim(), price, mrp, category: newProd.category, image: newProd.image || `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80`, affiliate_url: newProd.affiliate_url || "#", is_active: true, created_at: new Date().toISOString() };
    if (!isSuperAdmin) {
      const { error } = await supabase.from("approvals").insert([{ type: 'add_product', requested_by: user.email, target_email: newProd.title.trim(), target_id: null, amount: price, status: 'pending', extra_data: JSON.stringify(row) }]);
      if (error) return notify("Error: " + error.message, "error");
      notify("Add Product Request sent to Super Admin!"); setNewProd({ title: "", price: "", mrp: "", category: "Electronics", image: "", affiliate_url: "" }); loadApprovals(); return;
    }
    const { data, error } = await supabase.from("products").insert([row]).select().single();
    if (error) return notify("Add failed: " + error.message, "error");
    setProducts(prev => [data, ...prev]);
    await logActivity("ADD PRODUCT", row.title, `Price: ₹${price}`);
    notify("Product added!");
    setNewProd({ title: "", price: "", mrp: "", category: "Electronics", image: "", affiliate_url: "" });
  };
  const handleAddSlider = async () => {
    if (!newSlide.title.trim()) return notify("Slider title required", "error");
    const slideObj = { id: Date.now(), title: newSlide.title.trim(), sub: newSlide.sub, cta: newSlide.cta || "Shop Now", emoji: newSlide.emoji || "🛍️", bg: newSlide.bg };
    const updated = [...slides, slideObj];
    setSlides(updated);
    try { await supabase.from("site_settings").upsert({ key: "slides", value: JSON.stringify(updated), updated_at: new Date().toISOString() }, { onConflict: "key" }); } catch (e) {}
    try { localStorage.setItem("bazaru_slides", JSON.stringify(updated)); } catch (e) {}
    await logActivity("ADD SLIDER", slideObj.title, "New hero slider added");
    notify("Slider added!");
    setNewSlide({ title: "", sub: "", cta: "Shop Now", emoji: "🛍️", bg: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)" });
  };
  const handleDeleteSlider = async (id) => {
    const updated = slides.filter(s => s.id !== id);
    setSlides(updated);
    try { await supabase.from("site_settings").upsert({ key: "slides", value: JSON.stringify(updated), updated_at: new Date().toISOString() }, { onConflict: "key" }); } catch (e) {}
    try { localStorage.setItem("bazaru_slides", JSON.stringify(updated)); } catch (e) {}
    await logActivity("DELETE SLIDER", `Slider ${id}`, "Hero slider deleted");
    notify("Slider deleted", "error");
  };
  const toggleDashboardConfig = (key) => {
    const newCfg = { ...dashboardConfig, [key]: !dashboardConfig[key] };
    saveDashboardConfig(newCfg);
  };
  const handleProductClick = async (p) => {
    setSelected(p);
    if (user && user.id) {
      try { await supabase.from("clicks").insert([{ user_id: user.id, email: user.email, product_id: p.id, product_title: p.title }]); } catch (e) {}
    }
    setClicks(prev => [...prev, { email: user?.email || "Guest", product_title: p.title, created_at: new Date().toISOString() }]);
    if (user && user.id) {
      const newCoins = coins + 2; setCoins(newCoins);
      try {
        await supabase.from("profiles").update({ coins: newCoins }).eq("id", user.id);
        await logCoinHistory(user, "product_click", 2, 0, null, `Earned 2 coins for viewing ${p.title}`);
      } catch (e) {}
    }
    if (user && user.id) {
      try {
        const today = new Date().toDateString();
        const existing = JSON.parse(localStorage.getItem("bazaru_daily_login_" + user.id) || "null");
        if (!existing || existing.date !== today) {
          localStorage.setItem("bazaru_daily_login_" + user.id, JSON.stringify({ date: today, count: 1 }));
          const newCoins2 = (coins + 2) + 10; setCoins(newCoins2);
          try { await supabase.from("profiles").update({ coins: newCoins2 }).eq("id", user.id); } catch (e) {}
          setStreakCount(1); notify("Daily Login Bonus +10 Coins! 🎉");
        }
      } catch (e) {}
    }
  };
  
    const handleCartClick = (p) => { setCart(prev => { const ex = prev.find(x => x.id === p.id); if (ex) return prev.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x); return [...prev, { ...p, qty: 1 }]; }); notify("Added to cart"); };
  const handleAddToCart = (p) => { handleCartClick(p); };
  const handleBuyNow = (p) => {
    setCart(prev => { const ex = prev.find(x => x.id === p.id); if (ex) return prev; return [...prev, { ...p, qty: 1 }]; });
    setSelected(null); setShowCart(true);
    notify("Added to cart. Now checkout!");
  };
  const updateQty = (id, delta) => { setCart(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x)); };
  const removeFromCart = (id) => { setCart(prev => prev.filter(x => x.id !== id)); notify("Removed from cart", "error"); };
  const toggleWishlist = (p) => { setWishlist(prev => { if (prev.some(x => x.id === p.id)) { notify("Removed from wishlist", "error"); return prev.filter(x => x.id !== p.id); } notify("Saved to wishlist ❤️"); return [...prev, p]; }); };
  const handleWithdrawRequest = async () => {
    if (!user) return notify("Login first!", "error");
    if (!orderIdInput.trim()) return notify("Enter Order ID", "error");
    if (!orderScreenshot.trim()) return notify("Enter Screenshot URL", "error");
    const { error } = await supabase.from("withdraw_requests").insert([{ user_id: user.id, email: user.email, order_id: orderIdInput.trim(), screenshot_url: orderScreenshot.trim(), status: "pending", coins: coins, wallet_amount: Math.floor(coins / 10) }]);
    if (error) return notify("Request failed: " + error.message, "error");
    notify("Withdraw request sent! Admin will verify.");
    setOrderIdInput(""); setOrderScreenshot("");
    loadWithdrawRequests();
  };
  const loadWithdrawRequests = async () => {
    try {
      const { data } = await supabase.from("withdraw_requests").select("*").order("created_at", { ascending: false });
      if (data) setWithdrawRequests(data);
    } catch (e) {}
  };
  const handleWithdrawApprove = async (req) => {
    if (!isSuperAdmin && !isAdmin) return notify("Only Admin can approve withdraw", "error");
    const { error } = await supabase.from("withdraw_requests").update({ status: "approved" }).eq("id", req.id);
    if (error) return notify("Approve failed: " + error.message, "error");
    const { data: prof } = await supabase.from("profiles").select("coins, wallet_balance").eq("id", req.user_id).single();
    const coinsToAdd = req.coins || 0;
    const walletToAdd = req.wallet_amount || 0;
    await supabase.from("profiles").update({ coins: (prof?.coins || 0) + coinsToAdd, wallet_balance: (prof?.wallet_balance || 0) + walletToAdd }).eq("id", req.user_id);
    if (user?.id === req.user_id) { setCoins((prof?.coins || 0) + coinsToAdd); setWalletBalance((prof?.wallet_balance || 0) + walletToAdd); }
    await logActivity("WITHDRAW APPROVED", req.email, `Order: ${req.order_id} | Coins: ${coinsToAdd} | Wallet: ₹${walletToAdd}`);
    notify("Withdraw approved! Coins added to user.");
    loadWithdrawRequests(); loadAllUsers();
  };
  const handleWithdrawReject = async (req) => {
    const { error } = await supabase.from("withdraw_requests").update({ status: "rejected" }).eq("id", req.id);
    if (error) return notify("Reject failed: " + error.message, "error");
    await logActivity("WITHDRAW REJECTED", req.email, `Order: ${req.order_id}`);
    notify("Withdraw rejected", "error");
    loadWithdrawRequests();
  };
  const handleSaveProfile = async () => {
    if (!user) return notify("Login first!", "error");
    if (!profileForm.full_name.trim()) return notify("Full name required", "error");
    const { error } = await supabase.from("profiles").update({ name: profileForm.full_name.trim(), mobile: profileForm.mobile, upi_id: profileForm.upi_id, bank_name: profileForm.bank_name, account_number: profileForm.account_number, ifsc_code: profileForm.ifsc_code, account_holder: profileForm.account_holder }).eq("id", user.id);
    if (error) return notify("Save failed: " + error.message, "error");
    notify("Profile saved!"); setShowProfile(false);
  };
  const loadUserProfileForm = async () => {
    if (!user?.id) return;
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    if (data) setProfileForm({ full_name: data.name || "", mobile: data.mobile || "", upi_id: data.upi_id || "", bank_name: data.bank_name || "", account_number: data.account_number || "", ifsc_code: data.ifsc_code || "", account_holder: data.account_holder || "" });
  };
  const handleDailyLogin = async () => {
    if (!user) return notify("Login first!", "error");
    const today = new Date().toDateString();
    const key = "bazaru_daily_" + user.id;
    const last = localStorage.getItem(key);
    if (last === today) return notify("Already claimed today! Come tomorrow.", "error");
    localStorage.setItem(key, today);
    const newCoins = coins + 5; setCoins(newCoins);
    try { await supabase.from("profiles").update({ coins: newCoins }).eq("id", user.id); await logCoinHistory(user, "daily_login", 5, 0, null, "Daily login bonus"); } catch (e) {}
    setStreakCount(prev => prev + 1);
    notify("Daily Bonus +5 Coins! 🎉");
  };
  const handleSpin = async () => {
    if (!user) return notify("Login first to spin!", "error");
    if (spinning) return;
    if (coins < 10) return notify("Need 10 coins to spin! View products to earn.", "error");
    setSpinning(true); setSpinResult(null);
    const prizes = [0, 5, 10, 20, 50, 100];
    const win = prizes[Math.floor(Math.random() * prizes.length)];
    setTimeout(async () => {
      const newCoins = coins - 10 + win; setCoins(newCoins);
      try { await supabase.from("profiles").update({ coins: newCoins }).eq("id", user.id); await logCoinHistory(user, "spin", win - 10, 0, null, `Spin Wheel: Won ${win} coins`); } catch (e) {}
      setSpinResult(win); setSpinning(false);
      notify(win > 0 ? `You won ${win} coins! 🎉` : "Better luck next time!");
    }, 1500);
  };
  // ===== LOAD DATA - PAGE LOAD PAR =====
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await supabase.from("products").select("*").eq("is_active", true).order("created_at", { ascending: false });
        if (data && data.length > 0) setProducts(data);
        const { data: slidesData } = await supabase.from("site_settings").select("*").eq("key", "slides").single();
        if (slidesData?.value) { try { setSlides(JSON.parse(slidesData.value)); } catch (e) {} }
        const { data: annData } = await supabase.from("site_settings").select("*").eq("key", "announcement").single();
        if (annData?.value) setAnnouncement(annData.value);
        else { const localAnn = localStorage.getItem("bazaru_announcement"); if (localAnn) setAnnouncement(localAnn); }
        const { data: clicksData } = await supabase.from("clicks").select("*").order("created_at", { ascending: false }).limit(200);
        if (clicksData) setClicks(clicksData);
      } catch (e) {}
      setLoading(false);
    };
    load();
    const t = setInterval(() => {
      const now = new Date();
      const end = new Date(); end.setHours(23, 59, 59, 999);
      const diff = end - now;
      const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      setTimeLeft(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const prof = await loadProfile(session.user);
        if (prof?.is_blocked) { await supabase.auth.signOut(); return; }
        const u = { id: session.user.id, email: session.user.email, name: prof?.name || session.user.email.split("@")[0], is_admin: prof?.is_admin === true, coins: prof?.coins || 0 };
        setUser(u); setCoins(prof?.coins || 0); setWalletBalance(prof?.wallet_balance || 0);
        if (prof?.is_admin === true || session.user.email === ADMIN_EMAIL) setIsAdmin(true);
        loadPerms(); checkAutoUnblock();
      }
    };
    checkSession();
  }, []);
  useEffect(() => {
    if (isAdmin) { loadAllUsers(); loadApprovals(); loadHiddenProducts(); loadLoginHistory(); loadActivityLog(); loadAdminCoinHistory(); loadWithdrawRequests(); loadBanList(); }
    if (user) { loadDashboardConfig(); loadUserProfileForm(); loadCoinHistory(); loadCashbackHistory(); loadWallet(); }
  }, [isAdmin, user]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); } }, [toast]);
  useEffect(() => { const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 4500); return () => clearInterval(t); }, [slides.length]);

  // ===== FILTER + SORT + TOTALS =====
  const filtered = useMemo(() => {
    let list = [...products];
    if (cat !== "All") list = list.filter(p => p.category === cat);
    if (search.trim()) { const q = search.toLowerCase(); list = list.filter(p => (p.title || "").toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q)); }
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "discount") list.sort((a, b) => ((b.mrp - b.price) / (b.mrp || 1)) - ((a.mrp - a.price) / (a.mrp || 1)));
    if (sort === "popular") list.sort((a, b) => (b.rating || 4.2) - (a.rating || 4.2));
    return list;
  }, [products, cat, search, sort]);
  const cartTotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const cartMrp = cart.reduce((s, x) => s + (x.mrp || x.price) * x.qty, 0);
  const cartSavings = cartMrp - cartTotal;
  const cartCount = cart.reduce((s, x) => s + x.qty, 0);
  const coinLevel = getCoinLevel(coins);
  const coinsToNext = coinLevel.next ? coinLevel.next - coins : 0;
  const progressPct = coinLevel.next ? Math.min(100, (coins / coinLevel.next) * 100) : 100;
  const filteredUsers = useMemo(() => {
    let list = [...allUsers];
    if (userSearch.trim()) { const q = userSearch.toLowerCase(); list = list.filter(u => (u.email || "").toLowerCase().includes(q) || (u.name || "").toLowerCase().includes(q)); }
    if (userSort === "newest") list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    if (userSort === "oldest") list.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
    if (userSort === "coins") list.sort((a, b) => (b.coins || 0) - (a.coins || 0));
    if (userSort === "logins") list.sort((a, b) => (b.login_count || 0) - (a.login_count || 0));
    return list;
  }, [allUsers, userSearch, userSort]);
  const filteredLogins = useMemo(() => {
    let list = [...loginHistory];
    if (loginSearch.trim()) { const q = loginSearch.toLowerCase(); list = list.filter(l => (l.email || "").toLowerCase().includes(q)); }
    if (loginFilter !== "all") list = list.filter(l => (l.status || "success") === loginFilter);
    return list;
  }, [loginHistory, loginSearch, loginFilter]);
  const filteredClicks = useMemo(() => {
    const now = new Date(); let list = [...clicks];
    if (clickFilter === "daily") list = list.filter(c => c.created_at && new Date(c.created_at).toDateString() === now.toDateString());
    if (clickFilter === "weekly") { const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7); list = list.filter(c => c.created_at && new Date(c.created_at) >= weekAgo); }
    if (clickFilter === "monthly") { const mAgo = new Date(); mAgo.setDate(mAgo.getDate() - 30); list = list.filter(c => c.created_at && new Date(c.created_at) >= mAgo); }
    return list;
  }, [clicks, clickFilter]);
  const filteredActivity = useMemo(() => {
    let list = [...activityLog];
    if (activitySearch.trim()) { const q = activitySearch.toLowerCase(); list = list.filter(a => (a.action || "").toLowerCase().includes(q) || (a.admin_email || "").toLowerCase().includes(q) || (a.target || "").toLowerCase().includes(q)); }
    return list;
  }, [activityLog, activitySearch]);
  const filteredAdminProducts = useMemo(() => {
    let list = [...products];
    if (adminProductSearch.trim()) { const q = adminProductSearch.toLowerCase(); list = list.filter(p => (p.title || "").toLowerCase().includes(q)); }
    if (adminProductSort === "newest") list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    if (adminProductSort === "price-low") list.sort((a, b) => a.price - b.price);
    if (adminProductSort === "price-high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, adminProductSearch, adminProductSort]);
  const filteredAdminCoinHistory = useMemo(() => {
    let list = [...adminCoinHistory];
    if (coinHistorySearch.trim()) { const q = coinHistorySearch.toLowerCase(); list = list.filter(h => (h.email || "").toLowerCase().includes(q) || (h.type || "").toLowerCase().includes(q) || (h.note || "").toLowerCase().includes(q)); }
    return list;
  }, [adminCoinHistory, coinHistorySearch]);

    // ===== RETURN - UI START =====
  if (page === "about") return (
    <div className="bz-app">
      <style>{CSS + CSS2}</style>
      <div className="bz-info">
        <button className="bz-back" onClick={() => setPage(null)}>← Back to Home</button>
        <h1>About BAZARU</h1>
        <p>{`BAZARU is India's smartest shopping rewards platform.

We bring you the best deals from Amazon, Flipkart and top brands — and on top of that, you earn BAZARU Coins on every click, every purchase and every daily login.

Our Mission:
To make online shopping rewarding for every Indian. You shop as usual, we reward you extra.

How It Works:
1. Browse deals & click any product
2. Earn coins instantly
3. Complete your order & submit Order ID
4. Get cashback in your wallet
5. Withdraw via UPI / Bank

Why BAZARU?
• 100% Free to join
• Real cashback & coins
• Daily bonuses & Spin Wheel
• Transparent tracking

Join 10,000+ happy shoppers on BAZARU today!`}</p>
      </div>
    </div>
  );
  if (page === "contact") return (
    <div className="bz-app">
      <style>{CSS + CSS2}</style>
      <div className="bz-info">
        <button className="bz-back" onClick={() => setPage(null)}>← Back to Home</button>
        <h1>Contact Us</h1>
        <p>{`We'd love to hear from you!

📧 Email: support@bazaru.in
📱 WhatsApp: Available on website
⏰ Support Hours: 10 AM - 8 PM (Mon - Sat)

For coin / cashback issues, please share your Order ID and registered email.

We usually reply within 24 hours.`}</p>
      </div>
    </div>
  );
  if (page === "privacy") return (
    <div className="bz-app">
      <style>{CSS + CSS2}</style>
      <div className="bz-info">
        <button className="bz-back" onClick={() => setPage(null)}>← Back to Home</button>
        <h1>Privacy Policy</h1>
        <p>{`At BAZARU, your privacy matters.

What we collect:
• Email address for login
• Coins, wallet & order history for rewards
• Click activity to improve deals

What we DON'T do:
• We never sell your data
• We never share your UPI / Bank details publicly
• We never spam you

Your bank / UPI details are only used for withdraw verification and are visible only to you and admin.

You can request deletion of your account anytime by contacting support@bazaru.in`}</p>
      </div>
    </div>
  );
  if (page === "terms") return (
    <div className="bz-app">
      <style>{CSS + CSS2}</style>
      <div className="bz-info">
        <button className="bz-back" onClick={() => setPage(null)}>← Back to Home</button>
        <h1>Terms & Conditions</h1>
        <p>{`By using BAZARU, you agree to:

1. One account per person. Fake / multiple accounts may be blocked.
2. Coins are reward points, not cash. They can be converted as per current rate (10 Coins = ₹1).
3. Cashback is approved only after order verification.
4. Fake Order IDs / screenshots will lead to permanent ban.
5. BAZARU reserves the right to change coin rates, rules & rewards anytime.
6. Withdrawals are processed after admin verification.

Fair play keeps BAZARU rewarding for everyone.`}</p>
      </div>
    </div>
  );

  return (
    <div className="bz-app">
      <style>{CSS + CSS2}</style>
      {/* HEADER */}
      <header className="bz-header">
        <div className="bz-topstrip"><span>🔥 Free Coins on Every Click • 10 Coins = ₹1</span><span>⏰ Deal ends in <b>{timeLeft}</b></span></div>
        <div className="bz-header-inner">
          <button className="bz-hamburger" onClick={() => setMenuOpen(true)}>☰</button>
          <div className="bz-logo" onClick={() => { setPage(null); setCat("All"); setSearch(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <b className="bz-logo-text">BAZARU</b><span>Shop Smart, Earn More</span>
          </div>
          <div className="bz-search bz-desktop-search">
            <input placeholder="Search for products, brands and more..." value={search} onChange={e => setSearch(e.target.value)} />
            <button className="bz-search-btn">🔍</button>
          </div>
          <div className="bz-header-actions">
            <button className="bz-icon-btn" onClick={() => setShowWish(true)}>❤️<span className="bz-hide-sm">Wishlist</span>{wishlist.length > 0 && <span className="bz-badge">{wishlist.length}</span>}</button>
            <button className="bz-icon-btn" onClick={() => setShowCart(true)}>🛒<span className="bz-hide-sm">Cart</span>{cartCount > 0 && <span className="bz-badge">{cartCount}</span>}</button>
            {user ? (
              <button className="bz-icon-btn" onClick={() => setShowDashboard(true)}>👤<span className="bz-hide-sm">{user.name}</span></button>
            ) : (
              <button className="bz-icon-btn" onClick={() => setShowLogin(true)}>👤<span className="bz-hide-sm">Login</span></button>
            )}
          </div>
        </div>
        <div className="bz-search bz-mobile-search">
          <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="bz-search-btn">🔍</button>
        </div>
        {announcement && <div className="bz-announce">📢 {announcement}</div>}
      </header>
               {/* CATEGORY BAR */}
      <div className="bz-catbar">
        <div className="bz-catbar-inner">
          {["All", ...CATEGORIES].map(c => (
            <button key={c} className={`bz-chip ${cat === c ? "active" : ""}`} onClick={() => { setCat(c); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              {c === "All" ? "🏠 All" : `${CAT_EMOJI[c] || "🛍️"} ${c}`}
            </button>
          ))}
        </div>
      </div>

      <main className="bz-main">
        {/* HERO SLIDER */}
        <section className="bz-hero" style={{ background: slides[slide]?.bg || "linear-gradient(135deg,#4f46e5,#7c3aed,#ec4899)" }}>
          <div className="bz-hero-content">
            <h1>{slides[slide]?.title || "Big Deals, Bigger Rewards"}</h1>
            <p>{slides[slide]?.sub || "Shop top brands & earn coins on every click."}</p>
            <button className="bz-primary" onClick={() => { setCat("All"); window.scrollTo({ top: 600, behavior: "smooth" }); }}>{slides[slide]?.cta || "Shop Now"} →</button>
          </div>
          <div className="bz-hero-emoji">{slides[slide]?.emoji || "🛍️"}</div>
          <div className="bz-hero-dots">
            {slides.map((_, i) => <span key={i} className={`bz-dot ${i === slide ? "active" : ""}`} onClick={() => setSlide(i)} />)}
          </div>
        </section>

        {/* COIN BANNER - LOGGED IN USER */}
        {user && (
          <div style={{ marginTop: 18, background: "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1.5px solid #f59e0b", borderRadius: 16, padding: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#92400e" }}>🪙 {coinLevel.name} Level • {coins} Coins • Wallet ₹{walletBalance}</div>
              <div style={{ fontSize: 12, color: "#78350f", marginTop: 4 }}>{coinLevel.next ? `${coinsToNext} more coins to reach next level` : "You are at max Diamond level! 💎"}</div>
              <div className="bz-progress" style={{ width: 220, marginBottom: 0 }}><div style={{ width: `${progressPct}%` }} /></div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="bz-primary" style={{ padding: "10px 16px", fontSize: 13 }} onClick={handleDailyLogin}>🎁 Daily +5</button>
              <button className="bz-primary" style={{ padding: "10px 16px", fontSize: 13, background: "linear-gradient(135deg,#ec4899,#db2777)" }} onClick={() => setShowCoinShop(true)}>🎡 Spin -10 Coins</button>
              <button className="bz-ghost" style={{ padding: "10px 16px", fontSize: 13 }} onClick={openDashboard}>📊 Dashboard</button>
            </div>
          </div>
        )}

        {/* FEATURES */}
        <div className="bz-features">
          <div className="bz-feature"><span className="bz-feature-icon">🚚</span><div><b>Fast Delivery</b><small>Amazon / Flipkart via link</small></div></div>
          <div className="bz-feature"><span className="bz-feature-icon">🪙</span><div><b>Earn Coins</b><small>2 Coins per click</small></div></div>
          <div className="bz-feature"><span className="bz-feature-icon">💰</span><div><b>Cashback</b><small>Submit Order ID & earn</small></div></div>
          <div className="bz-feature"><span className="bz-feature-icon">🔒</span><div><b>Safe & Secure</b><small>Verified rewards</small></div></div>
        </div>

        {/* PRODUCTS HEAD */}
        <div className="bz-section-head">
          <div>
            <h2>{cat === "All" ? "🔥 Trending Deals" : `${CAT_EMOJI[cat] || "🛍️"} ${cat}`}</h2>
            <div className="bz-count">{filtered.length} products found {search && `for "${search}"`}</div>
          </div>
          <select className="bz-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popular">Sort: Popular</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>

        {/* PRODUCTS GRID */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 60, gap: 14 }}>
            <div className="bz-spinner" />
            <div style={{ fontWeight: 800, color: "#64748b" }}>Loading best deals...</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bz-empty"><div>🔍</div><h4>No products found</h4><p>Try another search or category</p><button className="bz-primary" style={{ marginTop: 10 }} onClick={() => { setSearch(""); setCat("All"); }}>Show All Products</button></div>
        ) : (
          <div className="bz-grid">
            {filtered.map(p => {
              const disc = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
              const inWish = wishlist.some(x => x.id === p.id);
              return (
                <article className="bz-card" key={p.id}>
                  <div className="bz-card-img" onClick={() => handleProductClick(p)}>
                    <img src={p.image} alt={p.title} style={{ width: "100%", height: 200, objectFit: "cover" }} loading="lazy" />
                    {disc > 0 && <span className="bz-off">{disc}% OFF</span>}
                    <button className={`bz-heart ${inWish ? "active" : ""}`} onClick={e => { e.stopPropagation(); toggleWishlist(p); }}>{inWish ? "❤️" : "🤍"}</button>
                  </div>
                  <div className="bz-card-body">
                    <div className="bz-card-title" onClick={() => handleProductClick(p)}>{p.title}</div>
                    <div><span className="bz-rate">★ {p.rating || "4.2"}</span> <span className="bz-reviews">({p.reviews || 120} reviews)</span></div>
                    <div className="bz-price"><b>₹{p.price?.toLocaleString("en-IN")}</b>{p.mrp > p.price && <s>₹{p.mrp?.toLocaleString("en-IN")}</s>}{disc > 0 && <em>{disc}% off</em>}</div>
                    <div style={{ fontSize: 11.5, color: "#16a34a", fontWeight: 700 }}>🪙 Earn 2 Coins on click • Free delivery via partner</div>
                    <div className="bz-card-actions">
                      <button className="bz-btn-cart" onClick={() => handleAddToCart(p)}>🛒 ADD</button>
                      <button className="bz-btn-buy" onClick={() => handleBuyNow(p)}>⚡ BUY NOW</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* COIN SHOP / WITHDRAW INFO */}
        <div style={{ marginTop: 34, background: "#fff", border: "1px solid #e8ecf3", borderRadius: 16, padding: 20 }}>
          <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 8 }}>🪙 How Coins Work</h3>
          <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.7 }}>
            • Click any product = <b>+2 Coins</b><br />
            • Daily Login = <b>+5 Coins</b><br />
            • Spin Wheel = <b>Win up to 100 Coins</b> (costs 10 coins)<br />
            • <b>10 Coins = ₹1</b> — Withdraw via Order ID after shopping<br />
            • Reach <b>Diamond Level</b> for max rewards!
          </p>
          {user && (
            <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
              <button className="bz-primary" onClick={openDashboard}>Open My Dashboard →</button>
              <button className="bz-ghost" onClick={() => setShowRuleBook(true)}>📖 View Rulebook</button>
            </div>
          )}
          {!user && (
            <button className="bz-primary" style={{ marginTop: 14 }} onClick={() => setShowLogin(true)}>Login to Earn Coins →</button>
          )}
        </div>
      </main>
      {/* FOOTER */}
      <footer className="bz-footer">
        <div className="bz-footer-inner">
          <div className="bz-footer-col">
            <div className="bz-logo"><b className="bz-logo-text" style={{ fontSize: 22 }}>BAZARU</b></div>
            <p>India's smartest shopping rewards platform. Shop top brands, earn coins, get cashback.</p>
          </div>
          <div className="bz-footer-col">
            <b>Quick Links</b>
            <button onClick={() => setPage("about")}>About Us</button>
            <button onClick={() => setPage("contact")}>Contact Us</button>
            <button onClick={() => setPage("privacy")}>Privacy Policy</button>
            <button onClick={() => setPage("terms")}>Terms & Conditions</button>
          </div>
          <div className="bz-footer-col">
            <b>Categories</b>
            {CATEGORIES.slice(0, 5).map(c => <button key={c} onClick={() => { setCat(c); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{CAT_EMOJI[c]} {c}</button>)}
          </div>
          <div className="bz-footer-col">
            <b>Earn & Save</b>
            <button onClick={() => setShowRuleBook(true)}>📖 Rulebook</button>
            <button onClick={openDashboard}>📊 My Dashboard</button>
            <button onClick={() => setShowCoinShop(true)}>🎡 Spin Wheel</button>
          </div>
        </div>
        <div className="bz-footer-bottom">© 2026 BAZARU • Made with ❤️ in India • <button onClick={() => setPage("privacy")}>Privacy</button> • <button onClick={() => setPage("terms")}>Terms</button></div>
      </footer>

      {/* SIDE DRAWER */}
      {menuOpen && (
        <div className="bz-overlay" onClick={() => setMenuOpen(false)}>
          <div className="bz-drawer" onClick={e => e.stopPropagation()}>
            <div className="bz-drawer-head"><b>☰ Menu</b><button className="bz-x" onClick={() => setMenuOpen(false)}>✕</button></div>
            {user ? (
              <div className="bz-drawer-user"><div className="bz-avatar">{user.name?.[0]?.toUpperCase() || "U"}</div><div><b>{user.name}</b><div style={{ fontSize: 12, color: "#64748b" }}>{user.email}</div><div style={{ fontSize: 12, fontWeight: 800, color: "#b45309" }}>🪙 {coins} Coins • ₹{walletBalance} Wallet</div></div></div>
            ) : (
              <div className="bz-drawer-user"><div className="bz-avatar">👤</div><div><b>Guest User</b><div style={{ fontSize: 12, color: "#64748b" }}>Login to earn coins</div></div></div>
            )}
            <div className="bz-drawer-links">
              <button onClick={() => { setMenuOpen(false); setPage(null); setCat("All"); }}>🏠 Home</button>
              <button onClick={() => { setMenuOpen(false); openDashboard(); }}>📊 My Dashboard</button>
              <button onClick={() => { setMenuOpen(false); setShowCoinShop(true); }}>🎡 Spin & Earn</button>
              <button onClick={() => { setMenuOpen(false); setShowCart(true); }}>🛒 My Cart ({cartCount})</button>
              <button onClick={() => { setMenuOpen(false); setShowWish(true); }}>❤️ Wishlist ({wishlist.length})</button>
              <button onClick={() => { setMenuOpen(false); setShowRuleBook(true); }}>📖 Rulebook</button>
              {isAdmin && <button onClick={() => { setMenuOpen(false); setShowAdmin(true); }}>🛡️ Admin Panel</button>}
              <button onClick={() => { setMenuOpen(false); setPage("about"); }}>ℹ️ About Us</button>
              <button onClick={() => { setMenuOpen(false); setPage("contact"); }}>📞 Contact Us</button>
              <button onClick={() => { setMenuOpen(false); setPage("privacy"); }}>🔒 Privacy Policy</button>
              <button onClick={() => { setMenuOpen(false); setPage("terms"); }}>📜 Terms</button>
            </div>
            <div style={{ padding: 14 }}>
              {user ? <button className="bz-primary" style={{ width: "100%" }} onClick={handleLogout}>Logout</button> : <button className="bz-primary" style={{ width: "100%" }} onClick={() => { setMenuOpen(false); setShowLogin(true); }}>Login / Sign Up</button>}
            </div>
          </div>
        </div>
      )}

      {/* CART MODAL */}
      {showCart && (
        <div className="bz-overlay" onClick={() => setShowCart(false)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>🛒 My Cart ({cartCount})</b><button className="bz-x" onClick={() => setShowCart(false)}>✕</button></div>
            {cart.length === 0 ? (
              <div className="bz-empty"><div>🛒</div><h4>Cart is empty</h4><p>Add some amazing deals!</p><button className="bz-primary" style={{ marginTop: 10 }} onClick={() => setShowCart(false)}>Continue Shopping</button></div>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", background: "#f8fafc", borderRadius: 12, padding: 10 }}>
                      <img src={item.image} alt={item.title} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
                        <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>₹{item.price?.toLocaleString("en-IN")}{item.mrp > item.price && <s style={{ fontSize: 11, color: "#94a3b8", marginLeft: 6 }}>₹{item.mrp?.toLocaleString("en-IN")}</s>}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                          <button className="bz-qty" onClick={() => updateQty(item.id, -1)}>−</button>
                          <b style={{ fontSize: 13 }}>{item.qty}</b>
                          <button className="bz-qty" onClick={() => updateQty(item.id, 1)}>+</button>
                          <button style={{ background: "none", border: "none", color: "#ef4444", fontSize: 12, cursor: "pointer", marginLeft: 6 }} onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                      </div>
                      <b style={{ fontSize: 14 }}>₹{(item.price * item.qty)?.toLocaleString("en-IN")}</b>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#f8fafc", borderRadius: 12, padding: 14, marginTop: 14, fontSize: 13 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Total MRP</span><b>₹{cartMrp.toLocaleString("en-IN")}</b></div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a", marginTop: 4 }}><span>You Save</span><b>− ₹{cartSavings.toLocaleString("en-IN")}</b></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 800, marginTop: 8, borderTop: "1px dashed #cbd5e1", paddingTop: 8 }}><span>To Pay</span><b>₹{cartTotal.toLocaleString("en-IN")}</b></div>
                  <div style={{ fontSize: 12, color: "#b45309", fontWeight: 700, marginTop: 6 }}>🪙 You will earn {cartCount * 2} Coins on this order</div>
                </div>
                <button className="bz-primary" style={{ width: "100%", marginTop: 14 }} onClick={() => { setShowCart(false); if (cart[0]) { window.open(cart[0].affiliate_url || "#", "_blank"); notify("Opening partner store... Complete order & submit Order ID for cashback!"); } }}>Proceed to Buy on Partner Store →</button>
                <p style={{ fontSize: 11.5, color: "#64748b", textAlign: "center", marginTop: 8 }}>After purchase, submit Order ID from Dashboard to claim cashback.</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* WISHLIST MODAL */}
      {showWish && (
        <div className="bz-overlay" onClick={() => setShowWish(false)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>❤️ My Wishlist ({wishlist.length})</b><button className="bz-x" onClick={() => setShowWish(false)}>✕</button></div>
            {wishlist.length === 0 ? (
              <div className="bz-empty"><div>❤️</div><h4>No favourites yet</h4><p>Tap 🤍 on any product to save it here</p></div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {wishlist.map(p => (
                  <div key={p.id} style={{ display: "flex", gap: 12, alignItems: "center", background: "#f8fafc", borderRadius: 12, padding: 10 }}>
                    <img src={p.image} alt={p.title} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                      <div style={{ fontSize: 13, fontWeight: 800 }}>₹{p.price?.toLocaleString("en-IN")}</div>
                    </div>
                    <button className="bz-btn-cart" style={{ padding: "8px 12px", fontSize: 12 }} onClick={() => handleAddToCart(p)}>ADD</button>
                    <button className="bz-x" onClick={() => toggleWishlist(p)}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {/* PRODUCT DETAIL MODAL */}
      {selected && (
        <div className="bz-overlay" onClick={() => setSelected(null)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>Product Details</b><button className="bz-x" onClick={() => setSelected(null)}>✕</button></div>
            <img src={selected.image} alt={selected.title} style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 12 }} />
            <h3 style={{ fontSize: 17, fontWeight: 800, margin: "14px 0 6px" }}>{selected.title}</h3>
            <div><span className="bz-rate">★ {selected.rating || "4.2"}</span> <span className="bz-reviews">({selected.reviews || 120} reviews) • {selected.category}</span></div>
            <div className="bz-price" style={{ fontSize: 20, marginTop: 10 }}><b>₹{selected.price?.toLocaleString("en-IN")}</b>{selected.mrp > selected.price && <s>₹{selected.mrp?.toLocaleString("en-IN")}</s>}{selected.mrp > selected.price && <em>{Math.round(((selected.mrp - selected.price) / selected.mrp) * 100)}% off</em>}</div>
            <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, marginTop: 10 }}>
              ✅ Best price from partner store<br />
              ✅ 🪙 You earned +2 Coins for viewing this product<br />
              ✅ Free delivery via partner • Easy returns on partner site<br />
              ✅ Complete order & submit Order ID to claim cashback
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button className="bz-btn-cart" style={{ flex: 1 }} onClick={() => handleAddToCart(selected)}>🛒 ADD TO CART</button>
              <button className="bz-btn-buy" style={{ flex: 1 }} onClick={() => handleBuyNow(selected)}>⚡ BUY NOW</button>
            </div>
            <button className="bz-primary" style={{ width: "100%", marginTop: 10 }} onClick={() => { window.open(selected.affiliate_url || "#", "_blank"); notify("Opening partner store..."); }}>Buy on Amazon / Flipkart →</button>
          </div>
        </div>
      )}

      {/* LOGIN / SIGNUP MODAL */}
      {showLogin && (
        <div className="bz-overlay" onClick={() => setShowLogin(false)}>
          <div className="bz-modal bz-auth-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>{authMode === "login" ? "Welcome Back 👋" : "Join BAZARU 🎉"}</b><button className="bz-x" onClick={() => setShowLogin(false)}>✕</button></div>
            <div className="bz-auth-tabs">
              <button className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Login</button>
              <button className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")}>Sign Up</button>
            </div>
            {authMode === "signup" && (
              <input className="bz-input" placeholder="Full Name" value={authName} onChange={e => setAuthName(e.target.value)} />
            )}
            <input className="bz-input" placeholder="Email address" type="email" value={authEmail} onChange={e => setAuthEmail(e.target.value)} />
            <input className="bz-input" placeholder="Password (min 6 chars)" type="password" value={authPass} onChange={e => setAuthPass(e.target.value)} />
            {authMode === "signup" && (
              <input className="bz-input" placeholder="Referral Code (optional)" value={referralInput} onChange={e => setReferralInput(e.target.value)} />
            )}
            <button className="bz-primary" style={{ width: "100%", marginTop: 4 }} onClick={handleAuth} disabled={authLoading}>
              {authLoading ? "Please wait..." : authMode === "login" ? "Login →" : "Create Account →"}
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0", color: "#94a3b8", fontSize: 12 }}><span style={{ flex: 1, height: 1, background: "#e2e8f0" }} /> OR <span style={{ flex: 1, height: 1, background: "#e2e8f0" }} /></div>
            <button className="bz-ghost" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} onClick={handleGoogleLogin}>
              <span style={{ fontSize: 16 }}>G</span> Continue with Google
            </button>
            <p style={{ fontSize: 11.5, color: "#64748b", textAlign: "center", marginTop: 12 }}>By continuing you agree to our <button style={{ background: "none", border: "none", color: "#4f46e5", cursor: "pointer", fontSize: 11.5 }} onClick={() => { setShowLogin(false); setPage("terms"); }}>Terms</button> & <button style={{ background: "none", border: "none", color: "#4f46e5", cursor: "pointer", fontSize: 11.5 }} onClick={() => { setShowLogin(false); setPage("privacy"); }}>Privacy Policy</button></p>
            {authMode === "login" && (
              <button style={{ background: "none", border: "none", color: "#4f46e5", fontSize: 12, cursor: "pointer", display: "block", margin: "10px auto 0", fontWeight: 700 }} onClick={handleForgotPassword}>Forgot Password?</button>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className={`bz-toast ${toast.type === "error" ? "error" : ""}`}>{toast.type === "error" ? "⚠️" : "✅"} {toast.msg}</div>}
      {/* DASHBOARD MODAL */}
      {showDashboard && (
        <div className="bz-overlay" onClick={() => setShowDashboard(false)}>
          <div className="bz-modal bz-big-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>📊 My Dashboard</b><button className="bz-x" onClick={() => setShowDashboard(false)}>✕</button></div>
            {!user ? (
              <div className="bz-empty"><div>👤</div><h4>Please login first</h4><button className="bz-primary" style={{ marginTop: 10 }} onClick={() => { setShowDashboard(false); setShowLogin(true); }}>Login Now</button></div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  <div className="bz-stat"><span>🪙</span><b>{coins}</b><small>Total Coins</small></div>
                  <div className="bz-stat"><span>💰</span><b>₹{walletBalance}</b><small>Wallet Balance</small></div>
                  <div className="bz-stat"><span>🏆</span><b>{coinLevel.name}</b><small>{coinLevel.next ? `${coinsToNext} to next` : "Max Level"}</small></div>
                </div>
                <div className="bz-tabs" style={{ marginTop: 16 }}>
                  <button className={dashboardTab === "overview" ? "active" : ""} onClick={() => setDashboardTab("overview")}>Overview</button>
                  <button className={dashboardTab === "coins" ? "active" : ""} onClick={() => setDashboardTab("coins")}>Coin History</button>
                  <button className={dashboardTab === "withdraw" ? "active" : ""} onClick={() => setDashboardTab("withdraw")}>Withdraw</button>
                  <button className={dashboardTab === "profile" ? "active" : ""} onClick={() => setDashboardTab("profile")}>Profile</button>
                  {isAdmin && <button className={dashboardTab === "admin" ? "active" : ""} onClick={() => setDashboardTab("admin")}>🛡️ Admin</button>}
                </div>
                {dashboardTab === "overview" && (
                  <div>
                    <div style={{ background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 13, fontWeight: 800 }}>Hello, {user.name}! 👋</div>
                      <div style={{ fontSize: 12.5, color: "#78350f", marginTop: 4 }}>Level: <b>{coinLevel.name}</b> • Streak: 🔥 {streakCount} days • Referral: <b>{myReferralCode}</b></div>
                      <div className="bz-progress" style={{ marginTop: 10 }}><div style={{ width: `${progressPct}%` }} /></div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                      <button className="bz-primary" style={{ fontSize: 13, padding: "10px 14px" }} onClick={handleDailyLogin}>🎁 Claim Daily +5</button>
                      <button className="bz-primary" style={{ fontSize: 13, padding: "10px 14px", background: "linear-gradient(135deg,#ec4899,#db2777)" }} onClick={() => setShowCoinShop(true)}>🎡 Spin Wheel</button>
                      <button className="bz-ghost" style={{ fontSize: 13, padding: "10px 14px" }} onClick={() => setDashboardTab("withdraw")}>💸 Withdraw</button>
                      <button className="bz-ghost" style={{ fontSize: 13, padding: "10px 14px" }} onClick={() => setDashboardTab("profile")}>✏️ Edit Profile</button>
                    </div>
                    <div style={{ marginTop: 14 }}>
                      <b style={{ fontSize: 14 }}>🔗 Share & Earn Referral</b>
                      <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 4 }}>Share your code — friend joins = you both get +20 Coins!</p>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <input className="bz-input" readOnly value={myReferralCode} style={{ marginBottom: 0 }} />
                        <button className="bz-primary" style={{ padding: "10px 14px", fontSize: 13, whiteSpace: "nowrap" }} onClick={() => { navigator.clipboard?.writeText(myReferralCode); notify("Referral code copied!"); }}>Copy</button>
                      </div>
                    </div>
                    <div style={{ marginTop: 14 }}>
                      <b style={{ fontSize: 14 }}>Recent Coin Activity</b>
                      {coinHistory.length === 0 ? <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>No activity yet. Click products to earn coins!</p> : coinHistory.slice(0, 5).map(h => (
                        <div key={h.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12.5 }}>
                          <span>{h.type?.replace(/_/g, " ")} • {h.note || ""}</span><b style={{ color: (h.change || 0) >= 0 ? "#16a34a" : "#ef4444" }}>{(h.change || 0) >= 0 ? "+" : ""}{h.change} 🪙</b>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {dashboardTab === "coins" && (
                  <div>
                    <b style={{ fontSize: 14 }}>🪙 Coin History</b>
                    {coinHistory.length === 0 ? <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 8 }}>No coin history yet.</p> : coinHistory.map(h => (
                      <div key={h.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13 }}>
                        <div><b>{h.type?.replace(/_/g, " ")}</b><div style={{ fontSize: 11.5, color: "#64748b" }}>{h.note || ""} • {h.created_at ? new Date(h.created_at).toLocaleString("en-IN") : ""}</div></div>
                        <b style={{ color: (h.change || 0) >= 0 ? "#16a34a" : "#ef4444" }}>{(h.change || 0) >= 0 ? "+" : ""}{h.change}</b>
                      </div>
                    ))}
                  </div>
                )}
                {dashboardTab === "withdraw" && (
                  <div>
                    <b style={{ fontSize: 14 }}>💸 Claim Cashback / Withdraw</b>
                    <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>After shopping on partner site, enter Order ID + Screenshot URL. Admin verifies & adds coins + wallet.</p>
                    <div style={{ background: "#f8fafc", borderRadius: 12, padding: 12, marginTop: 10, fontSize: 13 }}>
                      <div>Your Coins: <b>{coins}</b> • Worth: <b>₹{Math.floor(coins / 10)}</b> • Wallet: <b>₹{walletBalance}</b></div>
                    </div>
                    <input className="bz-input" placeholder="Order ID (e.g. 402-1234567-1234567)" value={orderIdInput} onChange={e => setOrderIdInput(e.target.value)} />
                    <input className="bz-input" placeholder="Order Screenshot Image URL" value={orderScreenshot} onChange={e => setOrderScreenshot(e.target.value)} />
                    <button className="bz-primary" style={{ width: "100%" }} onClick={handleWithdrawRequest}>Submit Withdraw Request →</button>
                    <div style={{ marginTop: 14 }}>
                      <b style={{ fontSize: 13 }}>My Requests</b>
                      {withdrawRequests.filter(r => r.user_id === user.id).length === 0 ? <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>No requests yet.</p> : withdrawRequests.filter(r => r.user_id === user.id).map(r => (
                        <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12.5 }}>
                          <span>Order: <b>{r.order_id}</b> • Coins: {r.coins} • ₹{r.wallet_amount}</span>
                          <b style={{ color: r.status === "approved" ? "#16a34a" : r.status === "rejected" ? "#ef4444" : "#f59e0b" }}>{r.status}</b>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {dashboardTab === "profile" && (
                  <div>
                    <b style={{ fontSize: 14 }}>✏️ My Profile & Payment Details</b>
                    <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>Fill this to receive withdraw payments. Keep it private.</p>
                    <input className="bz-input" placeholder="Full Name *" value={profileForm.full_name} onChange={e => setProfileForm({ ...profileForm, full_name: e.target.value })} />
                    <input className="bz-input" placeholder="Mobile Number" value={profileForm.mobile} onChange={e => setProfileForm({ ...profileForm, mobile: e.target.value })} />
                    <input className="bz-input" placeholder="UPI ID (e.g. name@paytm)" value={profileForm.upi_id} onChange={e => setProfileForm({ ...profileForm, upi_id: e.target.value })} />
                    <input className="bz-input" placeholder="Bank Name" value={profileForm.bank_name} onChange={e => setProfileForm({ ...profileForm, bank_name: e.target.value })} />
                    <input className="bz-input" placeholder="Account Number" value={profileForm.account_number} onChange={e => setProfileForm({ ...profileForm, account_number: e.target.value })} />
                    <input className="bz-input" placeholder="IFSC Code" value={profileForm.ifsc_code} onChange={e => setProfileForm({ ...profileForm, ifsc_code: e.target.value })} />
                    <input className="bz-input" placeholder="Account Holder Name" value={profileForm.account_holder} onChange={e => setProfileForm({ ...profileForm, account_holder: e.target.value })} />
                    <button className="bz-primary" style={{ width: "100%" }} onClick={handleSaveProfile}>Save Profile →</button>
                  </div>
                )}
                {dashboardTab === "admin" && isAdmin && (
                  <div style={{ textAlign: "center", padding: 20 }}>
                    <p style={{ fontSize: 13, color: "#475569" }}>Admin controls are in the separate Admin Panel.</p>
                    <button className="bz-primary" onClick={() => { setShowDashboard(false); setShowAdmin(true); }}>Open Admin Panel 🛡️</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* COIN SHOP / SPIN MODAL */}
      {showCoinShop && (
        <div className="bz-overlay" onClick={() => setShowCoinShop(false)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>🎡 Spin & Win</b><button className="bz-x" onClick={() => setShowCoinShop(false)}>✕</button></div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 56 }}>{spinning ? "🌀" : "🎡"}</div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 6 }}>Your Coins: 🪙 {coins}</div>
              <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>Spin costs <b>10 Coins</b>. Win up to <b>100 Coins</b>!</p>
              {spinResult !== null && !spinning && (
                <div style={{ background: spinResult > 0 ? "#dcfce7" : "#fee2e2", borderRadius: 12, padding: 12, marginTop: 12, fontWeight: 800, fontSize: 15 }}>
                  {spinResult > 0 ? `🎉 You won ${spinResult} Coins!` : "😔 No win this time. Try again!"}
                </div>
              )}
              <button className="bz-primary" style={{ width: "100%", marginTop: 14 }} onClick={handleSpin} disabled={spinning || coins < 10}>
                {spinning ? "Spinning..." : coins < 10 ? "Need 10 Coins (Click Products)" : "SPIN NOW (-10 Coins) 🎡"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RULEBOOK MODAL */}
      {showRuleBook && (
        <div className="bz-overlay" onClick={() => setShowRuleBook(false)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>📖 BAZARU Rulebook</b><button className="bz-x" onClick={() => setShowRuleBook(false)}>✕</button></div>
            <div style={{ fontSize: 13.5, lineHeight: 1.8, color: "#334155" }}>
              <b>🪙 How to Earn</b><br />
              • Product Click = +2 Coins<br />
              • Daily Login = +5 Coins<br />
              • Refer a Friend = +20 Coins (both get)<br />
              • Spin Wheel = Win up to 100 Coins<br />
              • Order Cashback = Coins + Wallet money<br /><br />
              <b>💰 Coin Value</b><br />
              • 10 Coins = ₹1<br />
              • Withdraw via Order ID after shopping<br /><br />
              <b>⚠️ Rules</b><br />
              • 1 account per person<br />
              • Fake Order IDs = Permanent Ban<br />
              • No bots / fake clicks<br />
              • Admin decision is final<br /><br />
              <b>🏆 Levels</b><br />
              Bronze (0+) → Silver (50+) → Gold (150+) → Platinum (300+) → Diamond (600+)
            </div>
          </div>
        </div>
      )}
      {/* PROFILE MODAL (Quick Edit) */}
      {showProfile && (
        <div className="bz-overlay" onClick={() => setShowProfile(false)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>✏️ Edit Profile</b><button className="bz-x" onClick={() => setShowProfile(false)}>✕</button></div>
            <input className="bz-input" placeholder="Full Name *" value={profileForm.full_name} onChange={e => setProfileForm({ ...profileForm, full_name: e.target.value })} />
            <input className="bz-input" placeholder="Mobile" value={profileForm.mobile} onChange={e => setProfileForm({ ...profileForm, mobile: e.target.value })} />
            <input className="bz-input" placeholder="UPI ID" value={profileForm.upi_id} onChange={e => setProfileForm({ ...profileForm, upi_id: e.target.value })} />
            <input className="bz-input" placeholder="Bank Name" value={profileForm.bank_name} onChange={e => setProfileForm({ ...profileForm, bank_name: e.target.value })} />
            <input className="bz-input" placeholder="Account Number" value={profileForm.account_number} onChange={e => setProfileForm({ ...profileForm, account_number: e.target.value })} />
            <input className="bz-input" placeholder="IFSC Code" value={profileForm.ifsc_code} onChange={e => setProfileForm({ ...profileForm, ifsc_code: e.target.value })} />
            <input className="bz-input" placeholder="Account Holder" value={profileForm.account_holder} onChange={e => setProfileForm({ ...profileForm, account_holder: e.target.value })} />
            <button className="bz-primary" style={{ width: "100%" }} onClick={handleSaveProfile}>Save Profile →</button>
            {user && <button className="bz-ghost" style={{ width: "100%", marginTop: 8 }} onClick={handleLogout}>Logout</button>}
          </div>
        </div>
      )}

      {/* ADMIN PANEL */}
      {showAdmin && isAdmin && (
        <div className="bz-overlay" onClick={() => setShowAdmin(false)}>
          <div className="bz-modal bz-big-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>🛡️ Admin Panel {isSuperAdmin ? "• SUPER ADMIN" : `• ${adminRole}`}</b><button className="bz-x" onClick={() => setShowAdmin(false)}>✕</button></div>
            <div className="bz-tabs">
              {canSee("products") && <button className={adminTab === "products" ? "active" : ""} onClick={() => setAdminTab("products")}>Products</button>}
              {canSee("users") && <button className={adminTab === "users" ? "active" : ""} onClick={() => setAdminTab("users")}>Users</button>}
              {canSee("sliders") && <button className={adminTab === "sliders" ? "active" : ""} onClick={() => setAdminTab("sliders")}>Sliders</button>}
              {canSee("clicks") && <button className={adminTab === "clicks" ? "active" : ""} onClick={() => setAdminTab("clicks")}>Clicks</button>}
              {canSee("logins") && <button className={adminTab === "logins" ? "active" : ""} onClick={() => setAdminTab("logins")}>Logins</button>}
              {canSee("approvals") && <button className={adminTab === "approvals" ? "active" : ""} onClick={() => setAdminTab("approvals")}>Approvals {approvals.length > 0 && `(${approvals.length})`}</button>}
              <button className={adminTab === "withdraw" ? "active" : ""} onClick={() => setAdminTab("withdraw")}>Withdraw</button>
              <button className={adminTab === "coins" ? "active" : ""} onClick={() => setAdminTab("coins")}>Coins</button>
              <button className={adminTab === "banned" ? "active" : ""} onClick={() => setAdminTab("banned")}>Banned</button>
              <button className={adminTab === "activity" ? "active" : ""} onClick={() => setAdminTab("activity")}>Activity</button>
              <button className={adminTab === "settings" ? "active" : ""} onClick={() => setAdminTab("settings")}>Settings</button>
            </div>

            {/* ADMIN - PRODUCTS */}
            {adminTab === "products" && canSee("products") && (
              <div>
                <b style={{ fontSize: 14 }}>➕ Add New Product {isSuperAdmin ? "" : "(Needs Super Admin Approval)"}</b>
                <input className="bz-input" placeholder="Product Title *" value={newProd.title} onChange={e => setNewProd({ ...newProd, title: e.target.value })} />
                <div style={{ display: "flex", gap: 8 }}>
                  <input className="bz-input" placeholder="Price * (₹)" type="number" value={newProd.price} onChange={e => setNewProd({ ...newProd, price: e.target.value })} />
                  <input className="bz-input" placeholder="MRP (₹)" type="number" value={newProd.mrp} onChange={e => setNewProd({ ...newProd, mrp: e.target.value })} />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <select className="bz-input" value={newProd.category} onChange={e => setNewProd({ ...newProd, category: e.target.value })}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select>
                  <input className="bz-input" placeholder="Image URL" value={newProd.image} onChange={e => setNewProd({ ...newProd, image: e.target.value })} />
                </div>
                <input className="bz-input" placeholder="Affiliate / Buy Link (Amazon / Flipkart)" value={newProd.affiliate_url} onChange={e => setNewProd({ ...newProd, affiliate_url: e.target.value })} />
                <button className="bz-primary" style={{ width: "100%" }} onClick={handleAddProduct}>{isSuperAdmin ? "Add Product →" : "Send for Approval →"}</button>

                <div style={{ marginTop: 18 }}>
                  <b style={{ fontSize: 14 }}>📦 Live Products ({products.length})</b>
                  <input className="bz-input" placeholder="🔍 Search products..." value={adminProductSearch} onChange={e => setAdminProductSearch(e.target.value)} />
                  <select className="bz-input" value={adminProductSort} onChange={e => setAdminProductSort(e.target.value)}>
                    <option value="newest">Sort: Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
                  {filteredAdminProducts.map(p => (
                    <div key={p.id} style={{ display: "flex", gap: 10, alignItems: "center", background: "#f8fafc", borderRadius: 10, padding: 10 }}>
                      <img src={p.image} alt={p.title} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>₹{p.price} • {p.category}</div>
                      </div>
                      <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12 }} onClick={() => handleEditProduct(p)}>✏️ Edit</button>
                      <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12 }} onClick={() => handleHideProduct(p)}>👁️ Hide</button>
                      <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#ef4444" }} onClick={() => handleDeleteProduct(p)}>🗑️</button>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 18 }}>
                  <b style={{ fontSize: 14 }}>🙈 Hidden Products ({hiddenProducts.length})</b>
                  {hiddenProducts.map(p => (
                    <div key={p.id} style={{ display: "flex", gap: 10, alignItems: "center", background: "#fef2f2", borderRadius: 10, padding: 10, marginTop: 8 }}>
                      <img src={p.image} alt={p.title} style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 8 }} />
                      <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                      <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#16a34a" }} onClick={() => handleShowProduct(p)}>👁️ Show</button>
                      <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#ef4444" }} onClick={() => handleDeleteProduct(p)}>🗑️ Delete</button>
                    </div>
                  ))}
                </div>

                {editingProduct && (
                  <div style={{ marginTop: 18, background: "#eef2ff", borderRadius: 12, padding: 14 }}>
                    <b style={{ fontSize: 14 }}>✏️ Editing: {editingProduct.title}</b>
                    <input className="bz-input" placeholder="Title" value={editProd.title} onChange={e => setEditProd({ ...editProd, title: e.target.value })} />
                    <div style={{ display: "flex", gap: 8 }}>
                      <input className="bz-input" placeholder="Price" type="number" value={editProd.price} onChange={e => setEditProd({ ...editProd, price: e.target.value })} />
                      <input className="bz-input" placeholder="MRP" type="number" value={editProd.mrp} onChange={e => setEditProd({ ...editProd, mrp: e.target.value })} />
                    </div>
                    <select className="bz-input" value={editProd.category} onChange={e => setEditProd({ ...editProd, category: e.target.value })}>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select>
                    <input className="bz-input" placeholder="Image URL" value={editProd.image} onChange={e => setEditProd({ ...editProd, image: e.target.value })} />
                    <input className="bz-input" placeholder="Affiliate URL" value={editProd.affiliate_url} onChange={e => setEditProd({ ...editProd, affiliate_url: e.target.value })} />
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="bz-primary" style={{ flex: 1 }} onClick={async () => { const { error } = await supabase.from("products").update({ title: editProd.title, price: Number(editProd.price), mrp: Number(editProd.mrp || editProd.price), category: editProd.category, image: editProd.image, affiliate_url: editProd.affiliate_url }).eq("id", editingProduct.id); if (error) return notify("Update failed: " + error.message, "error"); setProducts(prev => prev.map(x => x.id === editingProduct.id ? { ...x, title: editProd.title, price: Number(editProd.price), mrp: Number(editProd.mrp), category: editProd.category, image: editProd.image, affiliate_url: editProd.affiliate_url } : x)); notify("Product updated!"); setEditingProduct(null); }}>Save Changes</button>
                      <button className="bz-ghost" onClick={() => setEditingProduct(null)}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* ADMIN - USERS */}
            {adminTab === "users" && canSee("users") && (
              <div>
                <b style={{ fontSize: 14 }}>👥 All Users ({allUsers.length})</b>
                <input className="bz-input" placeholder="🔍 Search by email / name..." value={userSearch} onChange={e => setUserSearch(e.target.value)} />
                <select className="bz-input" value={userSort} onChange={e => setUserSort(e.target.value)}>
                  <option value="newest">Sort: Newest</option>
                  <option value="oldest">Sort: Oldest</option>
                  <option value="coins">Sort: Most Coins</option>
                  <option value="logins">Sort: Most Logins</option>
                </select>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
                  {filteredUsers.map(u => (
                    <div key={u.id} style={{ background: u.is_blocked ? "#fee2e2" : "#f8fafc", borderRadius: 12, padding: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name || "No Name"} {u.is_blocked && <span style={{ color: "#ef4444", fontSize: 11 }}>(BLOCKED)</span>}</div>
                          <div style={{ fontSize: 12, color: "#64748b", wordBreak: "break-all" }}>{u.email}</div>
                          <div style={{ fontSize: 12, marginTop: 4 }}>🪙 {u.coins || 0} Coins • 💰 ₹{u.wallet_balance || 0} • 🔑 {u.login_count || 0} Logins • {u.is_admin ? (u.admin_role === "super_admin" ? "👑 Super Admin" : u.admin_role === "limited_admin" ? "🛡️ Limited Admin" : "🛡️ Admin") : "User"}</div>
                          {u.is_blocked && <div style={{ fontSize: 11.5, color: "#dc2626", marginTop: 4 }}>Reason: {u.ban_reason || "-"} • Until: {u.banned_until ? new Date(u.banned_until).toLocaleString("en-IN") : "-"}</div>}
                          <div style={{ fontSize: 11.5, color: "#64748b" }}>UPI: {u.upi_id || "-"} • Mobile: {u.mobile || "-"}</div>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "flex-start" }}>
                          {isSuperAdmin && (
                            <>
                              <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12 }} onClick={() => setCoinAdjustTarget(u)}>🪙 Coins</button>
                              <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12 }} onClick={() => { setSelectedUserForPerms(u); setPermRole(u.admin_role || "full_admin"); setPermChecks({ products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true, ...(typeof u.admin_perms === "string" ? JSON.parse(u.admin_perms || "{}") : (u.admin_perms || {})) }); }}>⚙️ Perms</button>
                              {!u.is_admin && <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#16a34a" }} onClick={() => sendApprovalRequest("make_admin", u, { make_admin: true })}>⬆️ Make Admin</button>}
                              {u.is_admin && u.email !== ADMIN_EMAIL && <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#f59e0b" }} onClick={async () => { const { error } = await supabase.from("profiles").update({ is_admin: false, admin_role: null, admin_perms: null }).eq("id", u.id); if (error) return notify(error.message, "error"); notify("Admin removed"); loadAllUsers(); }}>⬇️ Remove Admin</button>}
                            </>
                          )}
                          {isSuperAdmin && !u.is_blocked && u.email !== ADMIN_EMAIL && <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#ef4444" }} onClick={() => setBanTarget(u)}>🚫 Ban</button>}
                          {u.is_blocked && <button className="bz-ghost" style={{ padding: "7px 10px", fontSize: 12, color: "#16a34a" }} onClick={() => unbanUser(u)}>✅ Unban</button>}
                        </div>
                      </div>
                      {coinAdjustTarget?.id === u.id && isSuperAdmin && (
                        <div style={{ background: "#fff", borderRadius: 10, padding: 12, marginTop: 10 }}>
                          <b style={{ fontSize: 13 }}>🪙 Adjust Coins for {u.email}</b>
                          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Current: {u.coins || 0} Coins</div>
                          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                            {["add", "remove", "set", "reset"].map(m => <button key={m} className={coinAdjustMode === m ? "bz-primary" : "bz-ghost"} style={{ padding: "7px 12px", fontSize: 12, textTransform: "capitalize" }} onClick={() => setCoinAdjustMode(m)}>{m}</button>)}
                          </div>
                          {coinAdjustMode !== "reset" && <input className="bz-input" placeholder={coinAdjustMode === "set" ? "Set total coins (e.g. 500)" : "Amount (e.g. 100)"} type="number" value={coinAdjustAmount} onChange={e => setCoinAdjustAmount(e.target.value)} />}
                          <input className="bz-input" placeholder="Reason (optional)" value={coinAdjustReason} onChange={e => setCoinAdjustReason(e.target.value)} />
                          <div style={{ display: "flex", gap: 8 }}>
                            <button className="bz-primary" style={{ flex: 1, fontSize: 13 }} onClick={adjustCoinsBySuperAdmin}>Apply</button>
                            <button className="bz-ghost" onClick={() => setCoinAdjustTarget(null)}>Cancel</button>
                          </div>
                        </div>
                      )}
                      {selectedUserForPerms?.id === u.id && isSuperAdmin && (
                        <div style={{ background: "#fff", borderRadius: 10, padding: 12, marginTop: 10 }}>
                          <b style={{ fontSize: 13 }}>⚙️ Permissions for {u.email}</b>
                          <select className="bz-input" value={permRole} onChange={e => setPermRole(e.target.value)}>
                            <option value="full_admin">Full Admin (All Access)</option>
                            <option value="limited_admin">Limited Admin (Selected Only)</option>
                          </select>
                          {permRole === "limited_admin" && (
                            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                              {["products", "users", "sliders", "clicks", "logins", "approvals"].map(k => (
                                <label key={k} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, background: "#f1f5f9", padding: "6px 10px", borderRadius: 20, cursor: "pointer", textTransform: "capitalize" }}>
                                  <input type="checkbox" checked={!!permChecks[k]} onChange={e => setPermChecks({ ...permChecks, [k]: e.target.checked })} /> {k}
                                </label>
                              ))}
                            </div>
                          )}
                          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                            <button className="bz-primary" style={{ flex: 1, fontSize: 13 }} onClick={async () => { const perms = permRole === "full_admin" ? { products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true } : permChecks; await saveAdminPerms(u.id, permRole, perms); setSelectedUserForPerms(null); }}>Save Perms</button>
                            <button className="bz-ghost" onClick={() => setSelectedUserForPerms(null)}>Cancel</button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {banTarget && (
                  <div style={{ background: "#fee2e2", borderRadius: 12, padding: 14, marginTop: 14 }}>
                    <b style={{ fontSize: 14 }}>🚫 Ban {banTarget.email}?</b>
                    <input className="bz-input" placeholder="Ban Reason * (e.g. Fake Order ID)" value={banReason} onChange={e => setBanReason(e.target.value)} />
                    <select className="bz-input" value={banDays} onChange={e => setBanDays(e.target.value)}>
                      <option value="1">1 Day</option>
                      <option value="7">7 Days</option>
                      <option value="30">30 Days</option>
                      <option value="90">90 Days</option>
                      <option value="365">1 Year</option>
                    </select>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="bz-primary" style={{ flex: 1, background: "linear-gradient(135deg,#ef4444,#dc2626)" }} onClick={banUser}>Confirm Ban</button>
                      <button className="bz-ghost" onClick={() => setBanTarget(null)}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ADMIN - SLIDERS */}
            {adminTab === "sliders" && canSee("sliders") && (
              <div>
                <b style={{ fontSize: 14 }}>🎠 Hero Sliders ({slides.length})</b>
                <input className="bz-input" placeholder="Slider Title *" value={newSlide.title} onChange={e => setNewSlide({ ...newSlide, title: e.target.value })} />
                <input className="bz-input" placeholder="Subtitle" value={newSlide.sub} onChange={e => setNewSlide({ ...newSlide, sub: e.target.value })} />
                <div style={{ display: "flex", gap: 8 }}>
                  <input className="bz-input" placeholder="Button Text" value={newSlide.cta} onChange={e => setNewSlide({ ...newSlide, cta: e.target.value })} />
                  <input className="bz-input" placeholder="Emoji (e.g. 🛍️)" value={newSlide.emoji} onChange={e => setNewSlide({ ...newSlide, emoji: e.target.value })} />
                </div>
                <select className="bz-input" value={newSlide.bg} onChange={e => setNewSlide({ ...newSlide, bg: e.target.value })}>
                  <option value="linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)">💜 Purple Pink</option>
                  <option value="linear-gradient(135deg,#f59e0b,#ef4444)">🧡 Orange Red</option>
                  <option value="linear-gradient(135deg,#10b981,#059669)">💚 Green</option>
                  <option value="linear-gradient(135deg,#0ea5e9,#2563eb)">💙 Blue</option>
                  <option value="linear-gradient(135deg,#1e293b,#0f172a)">🖤 Dark</option>
                </select>
                <button className="bz-primary" style={{ width: "100%" }} onClick={handleAddSlider}>Add Slider →</button>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
                  {slides.map(s => (
                    <div key={s.id} style={{ background: s.bg, borderRadius: 12, padding: 14, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                      <div><b style={{ fontSize: 14 }}>{s.emoji} {s.title}</b><div style={{ fontSize: 12, opacity: 0.9 }}>{s.sub}</div></div>
                      <button className="bz-ghost" style={{ background: "rgba(255,255,255,0.9)", color: "#ef4444", padding: "7px 10px", fontSize: 12 }} onClick={() => handleDeleteSlider(s.id)}>🗑️ Delete</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADMIN - CLICKS */}
            {adminTab === "clicks" && canSee("clicks") && (
              <div>
                <b style={{ fontSize: 14 }}>🖱️ Product Clicks ({filteredClicks.length})</b>
                <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                  {["all", "daily", "weekly", "monthly"].map(f => <button key={f} className={clickFilter === f ? "bz-primary" : "bz-ghost"} style={{ padding: "7px 12px", fontSize: 12, textTransform: "capitalize" }} onClick={() => setClickFilter(f)}>{f}</button>)}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                  {filteredClicks.slice(0, 100).map((c, i) => (
                    <div key={c.id || i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12.5, gap: 8 }}>
                      <span style={{ minWidth: 0 }}><b>{c.email || "Guest"}</b> clicked <b>{c.product_title}</b></span>
                      <span style={{ color: "#64748b", whiteSpace: "nowrap" }}>{c.created_at ? new Date(c.created_at).toLocaleString("en-IN") : "-"}</span>
                    </div>
                  ))}
                  {filteredClicks.length === 0 && <p style={{ fontSize: 12.5, color: "#64748b" }}>No clicks yet.</p>}
                </div>
              </div>
            )}
            {/* ADMIN - LOGINS */}
            {adminTab === "logins" && canSee("logins") && (
              <div>
                <b style={{ fontSize: 14 }}>🔑 Login History ({filteredLogins.length})</b>
                <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                  {["all", "daily", "weekly", "monthly"].map(f => <button key={f} className={loginFilter === f ? "bz-primary" : "bz-ghost"} style={{ padding: "7px 12px", fontSize: 12, textTransform: "capitalize" }} onClick={() => setLoginFilter(f)}>{f}</button>)}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                  {filteredLogins.slice(0, 100).map((l, i) => (
                    <div key={l.id || i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12.5, gap: 8 }}>
                      <span><b>{l.email || "Unknown"}</b> • {l.name || ""} • {l.login_method || "email"}</span>
                      <span style={{ color: "#64748b", whiteSpace: "nowrap" }}>{l.created_at ? new Date(l.created_at).toLocaleString("en-IN") : "-"}</span>
                    </div>
                  ))}
                  {filteredLogins.length === 0 && <p style={{ fontSize: 12.5, color: "#64748b" }}>No login records yet.</p>}
                </div>
              </div>
            )}

            {/* ADMIN - APPROVALS */}
            {adminTab === "approvals" && canSee("approvals") && (
              <div>
                <b style={{ fontSize: 14 }}>⏳ Pending Approvals ({approvals.length})</b>
                <p style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>Limited Admins ke actions yahan aate hain. Sirf Super Admin approve / reject kar sakta hai.</p>
                {approvals.length === 0 ? (
                  <div className="bz-empty"><div>✅</div><h4>All clear!</h4><p>No pending approvals</p></div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
                    {approvals.map(a => (
                      <div key={a.id} style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                          <div>
                            <b style={{ fontSize: 13, textTransform: "capitalize" }}>{a.type?.replace(/_/g, " ")} Request</b>
                            <div style={{ fontSize: 12, color: "#64748b" }}>By: {a.requested_by_email} • {a.created_at ? new Date(a.created_at).toLocaleString("en-IN") : ""}</div>
                          </div>
                          <span style={{ background: "#f59e0b", color: "#fff", fontSize: 11, fontWeight: 800, padding: "4px 10px", borderRadius: 20, height: "fit-content" }}>PENDING</span>
                        </div>
                        <div style={{ fontSize: 12.5, background: "#fff", borderRadius: 8, padding: 10, marginTop: 10, wordBreak: "break-word" }}>
                          <b>Details:</b><br />{JSON.stringify(a.data || {}, null, 2)}
                        </div>
                        {isSuperAdmin && (
                          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                            <button className="bz-primary" style={{ flex: 1, fontSize: 13, background: "linear-gradient(135deg,#16a34a,#15803d)" }} onClick={() => handleApproval(a, "approved")}>✅ Approve</button>
                            <button className="bz-primary" style={{ flex: 1, fontSize: 13, background: "linear-gradient(135deg,#ef4444,#dc2626)" }} onClick={() => handleApproval(a, "rejected")}>❌ Reject</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ADMIN - WITHDRAW REQUESTS */}
            {adminTab === "withdraw" && (
              <div>
                <b style={{ fontSize: 14 }}>💸 Withdraw Requests ({withdrawRequests.length})</b>
                <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                  {["all", "pending", "approved", "rejected"].map(f => <button key={f} className={withdrawFilter === f ? "bz-primary" : "bz-ghost"} style={{ padding: "7px 12px", fontSize: 12, textTransform: "capitalize" }} onClick={() => setWithdrawFilter(f)}>{f}</button>)}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
                  {filteredWithdraws.map(r => (
                    <div key={r.id} style={{ background: r.status === "pending" ? "#fffbeb" : r.status === "approved" ? "#f0fdf4" : "#fef2f2", borderRadius: 12, padding: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                        <div>
                          <b style={{ fontSize: 13 }}>{r.user_email || r.user_id}</b>
                          <div style={{ fontSize: 12, color: "#64748b" }}>Order ID: <b>{r.order_id}</b> • {r.created_at ? new Date(r.created_at).toLocaleString("en-IN") : ""}</div>
                        </div>
                        <b style={{ color: r.status === "approved" ? "#16a34a" : r.status === "rejected" ? "#ef4444" : "#f59e0b", textTransform: "uppercase", fontSize: 12 }}>{r.status}</b>
                      </div>
                      <div style={{ fontSize: 12.5, marginTop: 8 }}>Coins: <b>{r.coins}</b> • Wallet Amount: <b>₹{r.wallet_amount}</b> • UPI: {r.upi_id || "-"}</div>
                      {r.screenshot_url && <a href={r.screenshot_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#4f46e5" }}>📸 View Screenshot →</a>}
                      {r.status === "pending" && (
                        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                          <button className="bz-primary" style={{ flex: 1, fontSize: 13, background: "linear-gradient(135deg,#16a34a,#15803d)" }} onClick={() => handleWithdrawAction(r, "approved")}>✅ Approve & Pay</button>
                          <button className="bz-primary" style={{ flex: 1, fontSize: 13, background: "linear-gradient(135deg,#ef4444,#dc2626)" }} onClick={() => handleWithdrawAction(r, "rejected")}>❌ Reject</button>
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredWithdraws.length === 0 && <p style={{ fontSize: 12.5, color: "#64748b" }}>No withdraw requests in this filter.</p>}
                </div>
              </div>
            )}
            {/* ADMIN - COINS LOG */}
            {adminTab === "coins" && (
              <div>
                <b style={{ fontSize: 14 }}>🪙 All Coin Transactions ({coinLogs.length})</b>
                <input className="bz-input" placeholder="🔍 Search by email / type..." value={coinLogSearch} onChange={e => setCoinLogSearch(e.target.value)} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
                  {filteredCoinLogs.slice(0, 100).map((l, i) => (
                    <div key={l.id || i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12.5, gap: 8 }}>
                      <div style={{ minWidth: 0 }}>
                        <b>{l.user_email || l.email || "User"}</b> • {l.type?.replace(/_/g, " ")}
                        <div style={{ fontSize: 11.5, color: "#64748b" }}>{l.note || ""} • {l.created_at ? new Date(l.created_at).toLocaleString("en-IN") : ""}</div>
                      </div>
                      <b style={{ color: (l.change || 0) >= 0 ? "#16a34a" : "#ef4444", whiteSpace: "nowrap" }}>{(l.change || 0) >= 0 ? "+" : ""}{l.change} 🪙</b>
                    </div>
                  ))}
                  {filteredCoinLogs.length === 0 && <p style={{ fontSize: 12.5, color: "#64748b" }}>No coin transactions yet.</p>}
                </div>
              </div>
            )}

            {/* ADMIN - BANNED USERS */}
            {adminTab === "banned" && (
              <div>
                <b style={{ fontSize: 14 }}>🚫 Banned Users ({bannedUsers.length})</b>
                {bannedUsers.length === 0 ? (
                  <div className="bz-empty"><div>✅</div><h4>No banned users</h4><p>All users are behaving well!</p></div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                    {bannedUsers.map(u => (
                      <div key={u.id} style={{ background: "#fee2e2", borderRadius: 12, padding: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                          <div>
                            <b style={{ fontSize: 13 }}>{u.name || "No Name"}</b>
                            <div style={{ fontSize: 12, color: "#64748b" }}>{u.email}</div>
                            <div style={{ fontSize: 12, marginTop: 4 }}>Reason: <b>{u.ban_reason || "-"}</b></div>
                            <div style={{ fontSize: 12 }}>Until: <b>{u.banned_until ? new Date(u.banned_until).toLocaleString("en-IN") : "-"}</b> • Coins: {u.coins || 0}</div>
                          </div>
                          <button className="bz-primary" style={{ fontSize: 12, padding: "8px 12px", background: "linear-gradient(135deg,#16a34a,#15803d)", height: "fit-content" }} onClick={() => unbanUser(u)}>✅ Unban</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ADMIN - ACTIVITY / STATS */}
            {adminTab === "activity" && (
              <div>
                <b style={{ fontSize: 14 }}>📈 Site Activity & Stats</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 12 }}>
                  <div className="bz-stat"><span>👥</span><b>{allUsers.length}</b><small>Total Users</small></div>
                  <div className="bz-stat"><span>📦</span><b>{products.length}</b><small>Live Products</small></div>
                  <div className="bz-stat"><span>🖱️</span><b>{clicks.length}</b><small>Total Clicks</small></div>
                  <div className="bz-stat"><span>🔑</span><b>{logins.length}</b><small>Total Logins</small></div>
                  <div className="bz-stat"><span>💸</span><b>{withdrawRequests.length}</b><small>Withdraw Requests</small></div>
                  <div className="bz-stat"><span>🚫</span><b>{bannedUsers.length}</b><small>Banned Users</small></div>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: 12, padding: 14, marginTop: 14 }}>
                  <b style={{ fontSize: 13 }}>Today's Summary</b>
                  <div style={{ fontSize: 12.5, color: "#475569", marginTop: 6, lineHeight: 1.8 }}>
                    • Clicks Today: <b>{clicks.filter(c => c.created_at && new Date(c.created_at).toDateString() === new Date().toDateString()).length}</b><br />
                    • Logins Today: <b>{logins.filter(l => l.created_at && new Date(l.created_at).toDateString() === new Date().toDateString()).length}</b><br />
                    • Pending Withdraws: <b>{withdrawRequests.filter(r => r.status === "pending").length}</b><br />
                    • Pending Approvals: <b>{approvals.length}</b>
                  </div>
                </div>
                <button className="bz-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => { loadAllUsers(); notify("Stats refreshed!"); }}>🔄 Refresh Stats</button>
              </div>
            )}

            {/* ADMIN - SETTINGS */}
            {adminTab === "settings" && (
              <div>
                <b style={{ fontSize: 14 }}>⚙️ Admin Settings</b>
                <div style={{ background: "#f8fafc", borderRadius: 12, padding: 14, marginTop: 12, fontSize: 13, lineHeight: 1.8 }}>
                  <div><b>Super Admin:</b> {ADMIN_EMAIL}</div>
                  <div><b>Your Role:</b> {isSuperAdmin ? "👑 Super Admin (Full Access)" : `🛡️ ${adminRole}`}</div>
                  <div><b>Coin Rate:</b> 10 Coins = ₹1</div>
                  <div><b>Click Reward:</b> +2 Coins</div>
                  <div><b>Daily Login:</b> +5 Coins</div>
                  <div><b>Referral Reward:</b> +20 Coins</div>
                  <div><b>Spin Cost:</b> 10 Coins • Win up to 100</div>
                </div>
                <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 14, marginTop: 12, fontSize: 12.5, lineHeight: 1.7 }}>
                  <b>⚠️ Important Notes:</b><br />
                  - Limited Admin ka har action Super Admin approval ke baad hi live hoga.<br />
                  - Fake Order ID wale users ko ban karo.<br />
                  - Withdraw approve karne se pehle screenshot + Order ID verify karo.
                </div>
                <button className="bz-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => { setShowAdmin(false); setShowDashboard(true); }}>Back to Dashboard →</button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* STATIC PAGES - ABOUT / CONTACT / PRIVACY / TERMS */}
      {page && (
        <div className="bz-overlay" onClick={() => setPage(null)}>
          <div className="bz-modal" onClick={e => e.stopPropagation()}>
            <div className="bz-modal-head"><b>{page === "about" ? "ℹ️ About BAZARU" : page === "contact" ? "📞 Contact Us" : page === "privacy" ? "🔒 Privacy Policy" : "📜 Terms & Conditions"}</b><button className="bz-x" onClick={() => setPage(null)}>✕</button></div>
            {page === "about" && (
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: "#334155" }}>
                <b>BAZARU</b> — India's smartest shopping rewards platform.<br /><br />
                Hum Amazon / Flipkart jaise partner stores ke best deals ek jagah laate hain. Aap link se shop karo, coins kamao, cashback pao.<br /><br />
                🎯 Mission: Har shopping par reward.<br />
                🪙 Coins • 💰 Cashback • 🎡 Spin & Win
              </div>
            )}
            {page === "contact" && (
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: "#334155" }}>
                <b>Contact BAZARU Team</b><br /><br />
                📧 Email: support@bazaru.in<br />
                💬 WhatsApp: Available on Dashboard<br />
                ⏰ Support Time: 10 AM - 8 PM (Mon - Sat)<br /><br />
                Withdraw / Coins ke liye Dashboard se message karo.
              </div>
            )}
            {page === "privacy" && (
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: "#334155" }}>
                <b>Privacy Policy</b><br /><br />
                - Hum sirf wahi data lete hain jo aap dete ho (name, email, UPI).<br />
                - Aapka payment data sirf withdraw ke liye use hota hai.<br />
                - Hum aapka data kabhi third-party ko bechte nahi.<br />
                - Aap kabhi bhi account delete ke liye contact kar sakte ho.
              </div>
            )}
            {page === "terms" && (
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: "#334155" }}>
                <b>Terms & Conditions</b><br /><br />
                - 1 person = 1 account.<br />
                - Fake Order ID / bots = permanent ban.<br />
                - Coins ka value 10 Coins = ₹1 hai, admin badal sakta hai.<br />
                - Cashback sirf verified orders par milega.<br />
                - Admin ka decision final hoga.
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
/* ===== BAZARU - FULL CSS ===== */
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', system-ui, -apple-system, sans-serif; background: #f6f7fb; color: #0f172a; }
button { cursor: pointer; font-family: inherit; }
input, select { font-family: inherit; outline: none; }

/* ===== LAYOUT ===== */
.bz-app { min-height: 100vh; }
.bz-main { max-width: 1200px; margin: 0 auto; padding: 0 16px 40px; }

/* ===== HEADER ===== */
.bz-header { background: #fff; border-bottom: 1px solid #e8ecf3; position: sticky; top: 0; z-index: 100; }
.bz-header-inner { max-width: 1200px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.bz-menu-btn { background: #f1f5f9; border: none; width: 40px; height: 40px; border-radius: 10px; font-size: 18px; }
.bz-logo { cursor: pointer; display: flex; align-items: center; gap: 8px; }
.bz-logo-text { font-size: 24px; font-weight: 900; letter-spacing: -0.5px; background: linear-gradient(135deg, #4f46e5, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.bz-logo-tag { font-size: 10px; background: #fef3c7; color: #b45309; padding: 3px 7px; border-radius: 20px; font-weight: 800; }
.bz-search { flex: 1; min-width: 180px; display: flex; background: #f1f5f9; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; }
.bz-search input { flex: 1; border: none; background: transparent; padding: 11px 14px; font-size: 14px; }
.bz-search button { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border: none; padding: 0 18px; font-weight: 800; }
.bz-header-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.bz-icon-btn { background: #f8fafc; border: 1px solid #e2e8f0; width: 40px; height: 40px; border-radius: 10px; font-size: 18px; position: relative; }
.bz-badge { position: absolute; top: -6px; right: -6px; background: #ef4444; color: #fff; font-size: 10px; font-weight: 800; min-width: 18px; height: 18px; border-radius: 20px; display: flex; align-items: center; justify-content: center; padding: 0 4px; }
.bz-coin-pill { background: linear-gradient(135deg, #fef3c7, #fde68a); border: 1px solid #f59e0b; padding: 8px 12px; border-radius: 20px; font-size: 13px; font-weight: 800; color: #92400e; cursor: pointer; white-space: nowrap; }
.bz-login-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 800; font-size: 14px; }
.bz-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #4f46e5, #ec4899); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 16px; cursor: pointer; flex-shrink: 0; }

/* ===== BUTTONS / INPUTS ===== */
.bz-primary { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border: none; padding: 12px 20px; border-radius: 12px; font-weight: 800; font-size: 14px; }
.bz-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.bz-ghost { background: #fff; border: 1px solid #e2e8f0; padding: 10px 16px; border-radius: 12px; font-weight: 700; font-size: 14px; color: #334155; }
.bz-input { width: 100%; padding: 12px 14px; border: 1.5px solid #e2e8f0; border-radius: 12px; font-size: 14px; margin-bottom: 10px; background: #fff; }
.bz-input:focus { border-color: #4f46e5; }
.bz-select { padding: 10px 12px; border: 1.5px solid #e2e8f0; border-radius: 10px; font-weight: 700; font-size: 13px; background: #fff; }
.bz-x { background: #f1f5f9; border: none; width: 32px; height: 32px; border-radius: 50%; font-size: 14px; flex-shrink: 0; }

/* ===== CATEGORY BAR ===== */
.bz-catbar { background: #fff; border-bottom: 1px solid #e8ecf3; position: sticky; top: 65px; z-index: 90; }
.bz-catbar-inner { max-width: 1200px; margin: 0 auto; padding: 10px 16px; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.bz-catbar-inner::-webkit-scrollbar { display: none; }
.bz-chip { background: #f1f5f9; border: 1px solid #e2e8f0; padding: 8px 14px; border-radius: 20px; font-weight: 700; font-size: 13px; white-space: nowrap; color: #334155; }
.bz-chip.active { background: #0f172a; color: #fff; border-color: #0f172a; }

/* ===== HERO ===== */
.bz-hero { margin-top: 18px; border-radius: 20px; padding: 32px 28px; color: #fff; position: relative; overflow: hidden; min-height: 180px; display: flex; align-items: center; }
.bz-hero-content { flex: 1; position: relative; z-index: 2; }
.bz-hero-content h1 { font-size: 32px; font-weight: 900; line-height: 1.15; max-width: 520px; }
.bz-hero-content p { font-size: 15px; opacity: 0.9; margin: 10px 0 18px; max-width: 480px; }
.bz-hero-content .bz-primary { background: #fff; color: #4f46e5; }
.bz-hero-emoji { font-size: 100px; position: relative; z-index: 1; }
.bz-hero-dots { position: absolute; bottom: 14px; left: 28px; display: flex; gap: 6px; }
.bz-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.5); cursor: pointer; }
.bz-dot.active { background: #fff; width: 24px; border-radius: 20px; }

/* ===== FEATURES / SECTION ===== */
.bz-features { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 18px; }
.bz-feature { background: #fff; border: 1px solid #e8ecf3; border-radius: 14px; padding: 14px; display: flex; gap: 10px; align-items: center; }
.bz-feature-icon { font-size: 26px; }
.bz-feature b { font-size: 13.5px; display: block; }
.bz-feature small { font-size: 11.5px; color: #64748b; }
.bz-section-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin: 28px 0 16px; flex-wrap: wrap; }
.bz-section-head h2 { font-size: 22px; font-weight: 900; }
.bz-count { font-size: 13px; color: #64748b; margin-top: 4px; }

/* ===== PRODUCT GRID ===== */
.bz-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.bz-card { background: #fff; border: 1px solid #e8ecf3; border-radius: 16px; overflow: hidden; transition: 0.2s; }
.bz-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
.bz-card-img { position: relative; cursor: pointer; background: #f8fafc; }
.bz-card-img img { display: block; }
.bz-off { position: absolute; top: 10px; left: 10px; background: #16a34a; color: #fff; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 20px; }
.bz-heart { position: absolute; top: 8px; right: 8px; background: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; font-size: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.12); }
.bz-heart.active { background: #fee2e2; }
.bz-card-body { padding: 12px; }
.bz-card-title { font-size: 13.5px; font-weight: 700; line-height: 1.4; height: 38px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; cursor: pointer; }
.bz-rate { background: #16a34a; color: #fff; font-size: 11px; font-weight: 800; padding: 3px 7px; border-radius: 6px; }
.bz-reviews { font-size: 11.5px; color: #64748b; margin-left: 6px; }
.bz-price { display: flex; align-items: center; gap: 7px; margin: 8px 0; flex-wrap: wrap; }
.bz-price b { font-size: 17px; }
.bz-price s { font-size: 12.5px; color: #94a3b8; }
.bz-price em { font-size: 11.5px; color: #16a34a; font-style: normal; font-weight: 800; }
.bz-card-actions { display: flex; gap: 8px; margin-top: 10px; }
.bz-btn-cart { flex: 1; background: #fff; border: 1.5px solid #4f46e5; color: #4f46e5; padding: 10px; border-radius: 10px; font-weight: 800; font-size: 12.5px; }
.bz-btn-buy { flex: 1; background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff; border: none; padding: 10px; border-radius: 10px; font-weight: 800; font-size: 12.5px; }
.bz-empty { text-align: center; padding: 40px 20px; }
.bz-empty div { font-size: 48px; }
.bz-empty h4 { font-size: 16px; margin: 8px 0 4px; }
.bz-empty p { font-size: 13px; color: #64748b; }
.bz-spinner { width: 36px; height: 36px; border: 3px solid #e2e8f0; border-top-color: #4f46e5; border-radius: 50%; animation: bz-spin 0.8s linear infinite; }
@keyframes bz-spin { to { transform: rotate(360deg); } }

/* ===== FOOTER ===== */
.bz-footer { background: #0f172a; color: #cbd5e1; margin-top: 20px; }
.bz-footer-inner { max-width: 1200px; margin: 0 auto; padding: 36px 16px; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 24px; }
.bz-footer-col b { color: #fff; font-size: 14px; display: block; margin-bottom: 12px; }
.bz-footer-col p { font-size: 13px; line-height: 1.6; }
.bz-footer-col button { display: block; background: none; border: none; color: #cbd5e1; font-size: 13px; padding: 4px 0; text-align: left; }
.bz-footer-col button:hover { color: #fff; }
.bz-footer-bottom { border-top: 1px solid #1e293b; text-align: center; padding: 16px; font-size: 12.5px; }
.bz-footer-bottom button { background: none; border: none; color: #cbd5e1; font-size: 12.5px; }

/* ===== OVERLAY / MODAL / DRAWER ===== */
.bz-overlay { position: fixed; inset: 0; background: rgba(15,23,42,0.55); z-index: 1000; display: flex; justify-content: center; align-items: flex-start; overflow-y: auto; padding: 20px 12px; backdrop-filter: blur(2px); }
.bz-modal { background: #fff; width: 100%; max-width: 520px; border-radius: 18px; padding: 18px; margin: auto; max-height: 92vh; overflow-y: auto; }
.bz-big-modal { max-width: 680px; }
.bz-modal-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; }
.bz-modal-head b { font-size: 17px; }
.bz-drawer { background: #fff; width: 320px; max-width: 85vw; min-height: 100vh; margin-right: auto; margin-left: -12px; margin-top: -20px; margin-bottom: -20px; padding: 16px; }
.bz-drawer-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.bz-drawer-user { display: flex; gap: 12px; align-items: center; background: #f8fafc; border-radius: 12px; padding: 12px; margin-bottom: 12px; }
.bz-drawer-links button { display: block; width: 100%; text-align: left; background: none; border: none; padding: 11px 10px; font-size: 14px; font-weight: 600; border-radius: 10px; }
.bz-drawer-links button:hover { background: #f1f5f9; }

/* ===== AUTH / TABS / STATS ===== */
.bz-auth-modal { max-width: 440px; }
.bz-auth-tabs { display: flex; background: #f1f5f9; border-radius: 12px; padding: 4px; margin-bottom: 14px; }
.bz-auth-tabs button { flex: 1; border: none; background: transparent; padding: 10px; border-radius: 9px; font-weight: 800; font-size: 13px; color: #64748b; }
.bz-auth-tabs button.active { background: #fff; color: #0f172a; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.bz-tabs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px; scrollbar-width: none; }
.bz-tabs button { background: #f1f5f9; border: none; padding: 9px 13px; border-radius: 20px; font-weight: 700; font-size: 12.5px; white-space: nowrap; color: #475569; }
.bz-tabs button.active { background: #0f172a; color: #fff; }
.bz-stat { background: #f8fafc; border: 1px solid #e8ecf3; border-radius: 12px; padding: 14px; text-align: center; }
.bz-stat span { font-size: 22px; display: block; }
.bz-stat b { font-size: 18px; display: block; margin: 4px 0 2px; }
.bz-stat small { font-size: 11.5px; color: #64748b; }
.bz-progress { background: #e2e8f0; height: 8px; border-radius: 20px; overflow: hidden; margin-top: 8px; }
.bz-progress div { height: 100%; background: linear-gradient(90deg, #f59e0b, #ef4444); border-radius: 20px; transition: 0.4s; }
.bz-qty { width: 26px; height: 26px; border-radius: 50%; border: 1px solid #e2e8f0; background: #fff; font-weight: 800; }

/* ===== TOAST ===== */
.bz-toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #0f172a; color: #fff; padding: 12px 18px; border-radius: 12px; font-size: 13.5px; font-weight: 700; z-index: 2000; box-shadow: 0 10px 30px rgba(0,0,0,0.25); max-width: 90vw; text-align: center; }
.bz-toast.error { background: #dc2626; }

/* ===== MOBILE ===== */
@media (max-width: 900px) {
  .bz-grid { grid-template-columns: repeat(3, 1fr); }
  .bz-features { grid-template-columns: repeat(2, 1fr); }
  .bz-footer-inner { grid-template-columns: 1fr 1fr; }
  .bz-hero-emoji { font-size: 64px; }
}
@media (max-width: 600px) {
  .bz-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .bz-header-inner { padding: 10px 12px; }
  .bz-logo-text { font-size: 20px; }
  .bz-search { order: 3; min-width: 100%; }
  .bz-catbar { top: 112px; }
  .bz-hero { padding: 24px 18px; }
  .bz-hero-content h1 { font-size: 24px; }
  .bz-hero-emoji { font-size: 48px; }
  .bz-features { grid-template-columns: 1fr 1fr; }
  .bz-footer-inner { grid-template-columns: 1fr; }
  .bz-modal { padding: 14px; }
  .bz-coin-pill { font-size: 12px; padding: 7px 10px; }
}


