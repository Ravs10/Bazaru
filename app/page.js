"use client";
import { useState, useEffect, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import RuleBook from "../lib/coins/RuleBook";
import ReferralBox from "../lib/coins/ReferralBox";
import SpinWheel from "../lib/coins/SpinWheel";
import { COIN_CONFIG } from "../lib/coins/coinConfig";
import HireMe from "./components/HireMe";
function DeveloperHire() {
  const [showHire, setShowHire] = useState(false);
  return (
    <div onClick={() => setShowHire(!showHire)} style={{ cursor: "pointer" }} className="bz-foot-note">
   <hr/>
  <h3>  <big>Developer: </big></h3>
  <p> BAZARU is developed by VELORA - Founded by YADAV RAVISH. Velora-cloud is a fast growing online start-up, who builds lightening fast websites, apps, saas boilerplates, custom tools etc. Velora is available for work, you can hire, please contact for your project.</p>
      <div style={{ color: "#ff7a00", fontWeight: 900, fontSize: 13, marginTop: 8 }}>
        {showHire ? "▲ TAP TO HIDE HIRE ME" : "▼ TAP TO SEE - HIRE VELORA FOR YOUR PROJECT"}
      </div>
      {showHire && (
        <div onClick={(e) => e.stopPropagation()} style={{ marginTop: 14 }}>
          <HireMe />
        </div>
      )}
    </div>
  );
}
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
const ADMIN_EMAIL = "run4ravish@gmail.com";
const IMGBAZAR_URL = "https://imgbazar.pages.dev/";

/* ============================================================
   DATA - Categories now like Flipkart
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

// === ALL CATEGORIES LIST - Used in Admin Add Product + Edit Product also ===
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
  about: { title: "About Us", body: "BAZARU is India's fastest growing deals discovery platform. We find the best deals, exclusive offers and discounts from top stores like Amazon, Flipkart, Myntra and more, and bring them to you in one place.\n\nOur mission is simple: Help every Indian save money on every online purchase. We are a team based in Uttar Pradesh, India, working daily to find verified and latest offers for you." },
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

/* GLOBAL CSS - Same as before, nothing removed */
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
.bz-drawer-head h3{fontSize:16px;font-weight:800;display:flex;align-items:center;gap:8px}
.bz-close{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.18);border:none;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center;transition:.25s}
.bz-close:hover{background:rgba(255,255,255,.38);transform:rotate(90deg)}
.bz-drawer-user{display:flex;align-items:center;gap:12px;padding:16px 20px;background:linear-gradient(135deg,#eef2ff,#f5f3ff);border-bottom:1px solid #e2e8f0}
.bz-avatar{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;box-shadow:0 6px 18px rgba(236,72,153,.42);flex-shrink:0}
.bz-drawer-title{font-size:11px;font-weight:800;letter-spacing:1px;color:#94a3b8;padding:16px 20px 8px;text-transform:uppercase}
.bz-menu-link{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:14px;font-weight:700;color:#334155;border-bottom:1px solid #f1f5f9;transition:.22s;width:100%;text-align:left}
.bz-menu-link:hover{background:linear-gradient(90deg,#f5f3ff,#fff);color:#6d28d9;padding-left:27px;transform:translateX(3px);box-shadow:inset 3px 0 #a855f7}
.bz-menu-link{animation:bzMenuIn .24s ease both}
@keyframes bzMenuIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
.bz-menu-search{margin:12px 14px;padding:10px;border:1px solid #e2e8f0;border-radius:14px;background:#f8fafc;display:flex;gap:7px;align-items:center;box-shadow:0 3px 12px rgba(15,23,42,.04)}
.bz-menu-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;font-size:13px;padding:5px;color:#0f172a}
.bz-menu-search button{background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;border-radius:10px;padding:8px 11px;font-weight:900;transition:.2s}
.bz-menu-search button:hover{transform:scale(1.04);filter:brightness(1.1)}
.bz-menu-quiz{display:flex;align-items:center;gap:6px;background:linear-gradient(135deg,#fde047,#facc15);color:#000;padding:8px 14px;border-radius:999px;font-weight:900;font-size:13px;text-decoration:none;white-space:nowrap;box-shadow:0 4px 12px rgba(250,204,21,.28);animation:bzPop .35s ease}
.bz-menu-quiz:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(250,204,21,.4)}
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
  const [alreadySpun, setAlreadySpun] = useState(false);
  const [showRules, setShowRules] = useState(false);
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
const [showEditProfile, setShowEditProfile] = useState(false);
const [editName, setEditName] = useState("");
const [editPhone, setEditPhone] = useState("");
const [editUpi, setEditUpi] = useState("");
const [redeemProofs, setRedeemProofs] = useState({});
const [payingId, setPayingId] = useState(null);
const [isRedeeming, setIsRedeeming] = useState(false);
const [redeemTab, setRedeemTab] = useState("request");
const [redeemCoinsInput, setRedeemCoinsInput] = useState(800);
const handleRedeem = async () => {
  // Purana button ab Custom wale ko hi bulayega - taaki dono ek jaisa kaam kare
  return handleRedeemCustom(800);
};

const handleRedeemCustom = async (redeemCoins) => {
  const amt = Math.floor(redeemCoins / 20);
  if (isRedeeming) return;
  if (!redeemCoins || redeemCoins < 800) return notify("Min 800 Coins chahiye!", "error");
  if (redeemCoins > coins) return notify(`Aapke paas sirf ${coins} Coins hai!`, "error");
  if (!confirm(`${redeemCoins} Coins = ₹${amt} Redeem karna hai?`)) return;

  setIsRedeeming(true);
  const newCoins = coins - redeemCoins;
  const { error } = await supabase.from("profiles").update({ coins: newCoins }).eq("id", user.id);
  if (error) { setIsRedeeming(false); return notify("Redeem Failed: " + error.message, "error"); }

  await supabase.from("coin_history").insert([{ user_id: user.id, email: user.email, type: "redeem", coins_change: -redeemCoins, amount: amt, note: `Redeem Request: ${redeemCoins} Coins -> Rs.${amt}` }]);
  await supabase.from("approvals").insert([{ type: "cashback", requested_by: user.email, target_email: user.email, target_id: user.id, amount: amt, status: "pending" }]);

  setCoins(newCoins); // ✅ Pehle yahan 0 tha - ab sahi Coins bachenge
  setRedeemCoinsInput(800);
  setIsRedeeming(false);
  notify(`Redeem Request Sent! ${redeemCoins} Coins kat gaye, ₹${amt} Pending me aa gaya 🎉`);
  loadCoinHistory(); loadCashbackHistory();
};

const handleSaveProfile = async () => {
  if (!editName.trim()) return notify("Naam daalo!", "error");
  const { error } = await supabase.from("profiles").update({ name: editName.trim(), phone: editPhone.trim(), upi_id: editUpi.trim() }).eq("id", user.id);
  if (error) return notify("Save Failed: " + error.message, "error");
  setUser((u) => ({ ...u, name: editName.trim() }));
  setShowEditProfile(false);
  notify("Profile Updated! ✅");
};
  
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
  const [livePollNotifications, setLivePollNotifications] = useState([]);

  // Live poll notifications: remain visible until the current user votes.
  useEffect(() => {
    let active = true;
    const refreshLivePollNotifications = async () => {
      const { data: livePolls } = await supabase.from("polls").select("id, question, reward_coins, created_at").eq("status", "live").order("created_at", { ascending: false });
      if (!active) return;
      if (!livePolls?.length) { setLivePollNotifications([]); return; }
      if (!user?.id) { setLivePollNotifications(livePolls); return; }
      const { data: votes } = await supabase.from("poll_votes").select("poll_id").eq("user_id", user.id).in("poll_id", livePolls.map(p => p.id));
      if (!active) return;
      const voted = new Set((votes || []).map(v => v.poll_id));
      setLivePollNotifications(livePolls.filter(p => !voted.has(p.id)));
    };
    refreshLivePollNotifications();
    const channel = supabase.channel(`bazaru-live-polls-${user?.id || "guest"}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "polls" }, refreshLivePollNotifications)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "poll_votes" }, refreshLivePollNotifications)
      .subscribe();
    return () => { active = false; supabase.removeChannel(channel); };
  }, [user?.id]);

  const renderLivePollNotification = () => livePollNotifications.length > 0 ? (
    <div style={{ margin: "8px 0 10px", display: "grid", gap: 7 }}>
      {livePollNotifications.map(poll => (
        <button key={poll.id} onClick={() => { window.location.href = "/polls"; }} style={{ width: "100%", background: "linear-gradient(135deg,#f59e0b,#ef4444)", color: "#fff", borderRadius: 13, padding: "11px 13px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, textAlign: "left", boxShadow: "0 4px 15px rgba(239,68,68,.25)" }}>
          <span style={{ minWidth: 0 }}>
            <span style={{ display: "block", fontSize: 12, fontWeight: 900 }}>🔴 NEW LIVE POLL • Vote Pending</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 800, marginTop: 3 }}>{poll.question}</span>
            <span style={{ display: "block", fontSize: 11, opacity: .92, marginTop: 2 }}>Tap to vote • Winner gets +{poll.reward_coins || 0} Coins</span>
          </span>
          <span style={{ fontSize: 21, flexShrink: 0 }}>👉</span>
        </button>
      ))}
    </div>
  ) : null;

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
    const { data, error } = await supabase.from("coin_history").select("*").order("created_at", { ascending: false }).limit(200);
    if (error) {
      console.log("COIN HISTORY ERROR:", error.message);
      notify("Coin History Error: " + error.message, "error");
      setAdminCoinHistory([]);
      return;
    }
    console.log("COIN HISTORY LOADED:", data?.length, data);
    setAdminCoinHistory(data || []);
  } catch (e) {
    console.log("COIN HISTORY CATCH:", e?.message);
    notify("Coin History Failed: " + (e?.message || "Unknown"), "error");
  }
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
  // Daily login reward: the Supabase RPC enforces the once-per-day rule atomically.
  const giveDailyLoginCoins = async (authUserId) => {
    if (!authUserId) return { given: false, reason: "not-authenticated" };
    const { data, error } = await supabase.rpc("give_daily_login_coins");
    if (error) {
      console.error("Daily login reward failed:", error.message);
      return { given: false, reason: "error", error: error.message };
    }
    return data || { given: false, reason: "unknown" };
  };

  // Buy Now reward: the Supabase RPC enforces a maximum of five rewarded clicks per day.
  const giveBuyNowCoins = async (authUserId, product) => {
    if (!authUserId) return { given: false, reason: "not-authenticated" };
    const { data, error } = await supabase.rpc("give_buy_now_coins", {
      p_product_id: product?.id ? String(product.id) : null,
      p_product_title: product?.title || null,
    });
    if (error) {
      console.error("Buy Now reward failed:", error.message);
      return { given: false, reason: "error", error: error.message };
    }
    return data || { given: false, reason: "unknown" };
  };

  const showDailyLoginReward = async (authUserId) => {
    const res = await giveDailyLoginCoins(authUserId);
    if (res.given) {
      notify(`Daily Login Bonus: +${res.coins} Coins!`);
      const earned = Number(res.coins || COIN_CONFIG.DAILY_LOGIN_COINS);
      setCoins((current) => current + earned);
      setUser((current) => current ? { ...current, coins: Number(current.coins || 0) + earned } : current);
    }
    return res;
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
    await showDailyLoginReward(data.user.id);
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
  const approveRequest = async (req) => {
    if (!isSuperAdmin) return notify("Only Super Admin can approve!", "error");
    if (req.type === 'cashback') {
      const { data: prof } = await supabase.from("profiles").select("wallet_balance").eq("id", req.target_id).single();
      const newWallet = (prof?.wallet_balance || 0) + (req.amount || 5);
      const { error: wErr } = await supabase.from("profiles").update({ wallet_balance: newWallet }).eq("id", req.target_id);
      if (wErr) return notify("Wallet update failed: " + wErr.message, "error");
      await supabase.from("approvals").update({ status: 'approved' }).eq("id", req.id);
      const targetUser = allUsers.find(u => u.id === req.target_id) || { id: req.target_id, email: req.requested_by };
      await logCoinHistory(targetUser, "cashback_approved", 0, req.amount, req.target_email, `Cashback approved. Order ID: ${req.target_email}${req.screenshot_url ? ` Screenshot: ${req.screenshot_url}` : ""}`);
      await logActivity("APPROVE CASHBACK", req.requested_by, `Rs.${req.amount} | Order: ${req.target_email}`);
      notify(`Cashback ₹${req.amount} Approved!`);
      loadAllUsers(); loadApprovals(); loadLoginHistory(); loadBanList(); loadActivityLog(); loadAdminCoinHistory();
      return;
    }
    if (req.type === 'block') {
      const { data: prof } = await supabase.from("profiles").select("is_blocked").eq("id", req.target_id).single();
      const willBlock = !prof?.is_blocked;
      await supabase.from("profiles").update({ is_blocked: willBlock, blocked_by: willBlock ? "super_admin" : null, ban_reason: willBlock ? "Blocked via Admin Request (Approved by Super Admin)" : null, banned_until: null }).eq("id", req.target_id);
    }
    if (req.type === 'coins') {
      const { data: prof } = await supabase.from("profiles").select("coins").eq("id", req.target_id).single();
      await supabase.from("profiles").update({ coins: (prof?.coins || 0) + req.amount }).eq("id", req.target_id);
      const targetUser = allUsers.find(u => u.id === req.target_id) || { id: req.target_id, email: req.requested_by };
      await logCoinHistory(targetUser, "admin_adjust", req.amount, 0, null, "Coins approved via Admin request");
    }
    if (req.type === 'make_admin') await supabase.from("profiles").update({ is_admin: req.make_admin }).eq("id", req.target_id);
    if (req.type === 'delete_user') {
      const { error } = await supabase.from("profiles").update({ is_blocked: true, blocked_by: "super_admin" }).eq("id", req.target_id);
      if (error) return notify("User block failed: " + error.message, "error");
    }
    if (req.type === 'delete_product') {
      const { error } = await supabase.from("products").delete().eq("id", req.target_id);
      if (error) return notify("Product delete failed: " + error.message, "error");
      setProducts(prev => prev.filter(x => x.id !== req.target_id));
      setHiddenProducts(prev => prev.filter(x => x.id !== req.target_id));
    }
    if (req.type === 'edit_product') {
      let newData = null;
      try { newData = req.product_data ? (typeof req.product_data === "string" ? JSON.parse(req.product_data) : req.product_data) : null; } catch (e) {}
      if (!newData && req.target_email && req.target_email.startsWith("{")) {
        try { const parsed = JSON.parse(req.target_email); if (parsed.title) newData = parsed; } catch (e) {}
      }
      if (newData) {
        const clean = { title: newData.title, price: Number(newData.price), mrp: Number(newData.mrp), category: newData.category, image: newData.image, affiliate_url: newData.affiliate_url };
        if (newData.slug) clean.slug = newData.slug;
        const { error } = await supabase.from("products").update(clean).eq("id", req.target_id);
        if (error) return notify("Product edit approve failed: " + error.message, "error");
        setProducts(prev => prev.map(x => x.id === req.target_id ? { ...x, ...clean } : x));
        setHiddenProducts(prev => prev.map(x => x.id === req.target_id ? { ...x, ...clean } : x));
      } else return notify("Edit data not found!", "error");
    }
    await supabase.from("approvals").update({ status: 'approved' }).eq("id", req.id);
    await logActivity("APPROVE REQUEST", req.requested_by, `${req.type} approved`);
    notify("Approved. Action completed!");
    loadAllUsers(); loadApprovals(); loadLoginHistory(); loadBanList(); loadActivityLog();
  };
  const rejectRequest = async (req) => {
    if (!isSuperAdmin) return notify("Only Super Admin can reject!", "error");
    await supabase.from("approvals").update({ status: 'rejected' }).eq("id", req.id);
    await logActivity("REJECT REQUEST", req.requested_by, `${req.type} rejected`);
    notify("Rejected. Request cancelled!", "error");
    loadApprovals(); loadActivityLog();
  };
  const toggleBlock = async (u) => {
    if (isSuperAdmin) {
      const willBlock = !u.is_blocked;
      await supabase.from("profiles").update({ is_blocked: willBlock, blocked_by: willBlock ? "super_admin" : null, ban_reason: willBlock ? (u.ban_reason || "Blocked by Super Admin") : null, banned_until: null }).eq("id", u.id);
      await logActivity(willBlock ? "BLOCK USER" : "UNBLOCK USER", u.email, "Toggled by Super Admin");
      loadAllUsers(); loadActivityLog(); notify(willBlock ? "User Blocked" : "User Unblocked", "error");
    } else {
      await sendApprovalRequest('block', u);
    }
  };
  const addCoinsToUser = async (u, amt) => {
    if (isSuperAdmin) {
      const newCoins = (u.coins || 0) + amt;
      await supabase.from("profiles").update({ coins: newCoins }).eq("id", u.id);
      await logCoinHistory(u, "admin_adjust", amt, 0, null, `Super Admin adjusted coins by ${amt}`);
      if (user?.id === u.id) setCoins(newCoins);
      loadAllUsers(); loadAdminCoinHistory(); notify(`${amt} coins added`);
    } else {
      await sendApprovalRequest('coins', u, { amount: amt });
    }
  };
  const makeAdmin = async (targetEmail, makeAdminVal) => {
    if (targetEmail === ADMIN_EMAIL) return notify("Cannot change Super Admin's role!", "error");
    if (isSuperAdmin) {
      const { error } = await supabase.from("profiles").update({ is_admin: makeAdminVal }).eq("email", targetEmail);
      if (error) return notify("Error: " + error.message, "error");
      await logActivity(makeAdminVal ? "MAKE ADMIN" : "REMOVE ADMIN", targetEmail, "Role changed by Super Admin");
      loadAllUsers(); loadActivityLog(); notify(makeAdminVal ? "Made Admin" : "Removed Admin");
    } else {
      const target = allUsers.find(x => x.email === targetEmail);
      if (!target) return notify("User not found!", "error");
      await sendApprovalRequest('make_admin', target, { make_admin: makeAdminVal });
    }
  };
  const deleteUserProfile = async (u) => {
    if (u.email === ADMIN_EMAIL) return notify("Cannot delete Super Admin!", "error");
    if (!confirm(`${u.email} - Do you want to Block / Inactive this user?`)) return;
    if (isSuperAdmin) {
      const { error } = await supabase.from("profiles").update({ is_blocked: true, blocked_by: "super_admin" }).eq("id", u.id);
      if (error) return notify("User block failed: " + error.message, "error");
      await logActivity("BLOCK USER", u.email, "User blocked / inactive by Super Admin");
      await loadAllUsers(); loadActivityLog();
      notify("User Blocked / Inactive. User cannot login now.", "error");
    } else {
      await sendApprovalRequest('delete_user', u);
    }
  };
  const handleAdminOpen = () => {
    if (!user) return notify("Please Login first!", "error");
    if (user.is_admin !== true && user.email !== ADMIN_EMAIL) return notify("Only Admin can open this!", "error");
    setIsAdmin(true); loadAllUsers(); loadApprovals(); loadHiddenProducts(); loadLoginHistory();
    loadPerms(); checkAutoUnblock(); loadWallet(); loadBanList(); loadDashboardConfig(); loadActivityLog(); loadClicks(); loadAdminCoinHistory();
    setShowAdmin(true);
  };

  /* ---------- PRODUCTS ---------- */
  const loadProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from("products").select("*")
        .eq("is_active", true).order("created_at", { ascending: false });
      if (error) throw error;
      if (data && data.length > 0) setProducts(data);
      else {
        await supabase.from("products").insert(DEFAULT_PRODUCTS.map(p => ({ ...p, is_active: true })));
        setProducts(DEFAULT_PRODUCTS);
      }
    } catch (e) {
      console.log("loadProducts error:", e?.message);
      setProducts(DEFAULT_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const loadSlides = async () => {
    try {
      const { data } = await supabase.from("slides").select("*").order("created_at", { ascending: true });
      if (data && data.length > 0) setSlides(data);
    } catch (e) {}
  };

  const loadClicks = async () => {
    try {
      const { data } = await supabase.from("clicks").select("*").order("created_at", { ascending: false }).limit(500);
      if (data) { setClicks(data); setClickCount(data.length); return; }
    } catch (e) {}
    try {
      const local = JSON.parse(localStorage.getItem("bazaru_clicks") || "[]");
      setClicks(local); setClickCount(local.length);
    } catch (e) {}
  };

  const trackClick = async (product) => {
    const entry = { id: Date.now(), email: user?.email || "Guest", product_title: product.title, product_id: product.id, created_at: new Date().toISOString() };
    try {
      const prev = JSON.parse(localStorage.getItem("bazaru_clicks") || "[]");
      const next = [entry, ...prev].slice(0, 500);
      localStorage.setItem("bazaru_clicks", JSON.stringify(next));
      setClicks(next); setClickCount(next.length);
    } catch (e) {}
    try {
      await supabase.from("clicks").insert([{ user_id: user?.id || null, email: user?.email || "Guest", product_title: product.title, product_id: product.id }]);
    } catch (e) {}

    if (!product.affiliate_url) return notify("Affiliate link not available", "error");

    // Open a tab immediately so browser popup blockers do not block the affiliate link.
    const affiliateTab = window.open("about:blank", "_blank");
    if (user?.id) {
      const res = await giveBuyNowCoins(user.id, product);
      if (res.given) {
        const earned = Number(res.coins || COIN_CONFIG.BUY_NOW_COINS);
        setCoins((current) => current + earned);
        setUser((current) => current ? { ...current, coins: Number(current.coins || 0) + earned } : current);
        notify(`Buy Now Bonus: +${res.coins || COIN_CONFIG.BUY_NOW_COINS} Coins! Today's rewarded clicks: ${res.count}/5`);
      } else if (res.reason === "limit-reached") {
        notify("You have received rewards for all 5 clicks today. Try again tomorrow.", "error");
      } else if (res.reason === "error") {
        notify("Click reward could not be added. Please try again later.", "error");
      }
    }
    if (affiliateTab) affiliateTab.location.href = product.affiliate_url;
    else window.location.href = product.affiliate_url;
  };

  const isInPeriod = (dateStr, period) => {
    if (!dateStr) return false;
    const d = new Date(dateStr);
    const now = new Date();
    if (period === "daily") return d.toDateString() === now.toDateString();
    if (period === "weekly") { const weekAgo = new Date(); weekAgo.setDate(now.getDate() - 7); return d >= weekAgo; }
    if (period === "monthly") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    if (period === "yearly") return d.getFullYear() === now.getFullYear();
    return true;
  };

  const getUserWiseClicks = (period) => {
    const map = {};
    clicks.filter(c => isInPeriod(c.created_at, period)).forEach(c => {
      const email = c.email || "Guest";
      if (!map[email]) map[email] = { email, count: 0, products: {} };
      map[email].count += 1;
      const pt = c.product_title || "Unknown";
      map[email].products[pt] = (map[email].products[pt] || 0) + 1;
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  };

  const todayClicksCount = clicks.filter(c => isInPeriod(c.created_at, "daily")).length;
  const totalUsersCount = allUsers.length;
  const totalProductsCount = products.length + hiddenProducts.length;
  const pendingApprovalsCount = approvals.length;

  const getFilteredAdminProducts = (list) => {
    let out = [...list];
    if (adminProductSearch.trim()) {
      const q = adminProductSearch.toLowerCase();
      out = out.filter(p => (p.title || "").toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q));
    }
    if (adminProductSort === "price-low") out.sort((a, b) => Number(a.price) - Number(b.price));
    if (adminProductSort === "price-high") out.sort((a, b) => Number(b.price) - Number(a.price));
    if (adminProductSort === "name") out.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    if (adminProductSort === "newest") out.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    if (adminProductSort === "oldest") out.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
    return out;
  };

  const getFilteredUsers = () => {
    let out = [...allUsers];
    if (userSearch.trim()) {
      const q = userSearch.toLowerCase();
      out = out.filter(u => (u.email || "").toLowerCase().includes(q));
    }
    if (userSort === "coins-high") out.sort((a, b) => (b.coins || 0) - (a.coins || 0));
    if (userSort === "coins-low") out.sort((a, b) => (a.coins || 0) - (b.coins || 0));
    if (userSort === "newest") out.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    if (userSort === "oldest") out.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
    if (userSort === "name") out.sort((a, b) => (a.email || "").localeCompare(b.email || ""));
    return out;
  };

  const addProduct = async () => {
    if (!newProd.title || !newProd.price || !newProd.image) return notify("Fill Title, Price & Image", "error");
    const slug = newProd.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const { data, error } = await supabase.from("products").insert([{ title: newProd.title, slug, price: Number(newProd.price), mrp: Number(newProd.mrp || newProd.price), image: newProd.image, category: newProd.category, affiliate_url: newProd.affiliate_url, is_active: true }]).select().single();
    if (error) return notify("Error: " + error.message, "error");
    setProducts(prev => [data, ...prev]);
    await logActivity("ADD PRODUCT", newProd.title, `Price: Rs.${newProd.price} | Category: ${newProd.category}`);
    setNewProd({ title: "", price: "", mrp: "", category: "Electronics", image: "", affiliate_url: "" });
    notify("Product added!");
    loadActivityLog();
  };

  const hideProduct = async (id) => {
    const p = products.find(x => x.id === id);
    const { error } = await supabase.from("products").update({ is_active: false }).eq("id", id);
    if (error) return notify("Error: " + error.message, "error");
    setProducts(prev => prev.filter(x => x.id !== id));
    if (p) setHiddenProducts(prev => [p, ...prev]);
    await logActivity("HIDE PRODUCT", p?.title || id, "Product hidden from store");
    notify("Product hidden", "error");
    loadActivityLog();
  };

  const showProduct = async (p) => {
    const { error } = await supabase.from("products").update({ is_active: true }).eq("id", p.id);
    if (error) return notify("Error: " + error.message, "error");
    setHiddenProducts(prev => prev.filter(x => x.id !== p.id));
    setProducts(prev => [p, ...prev]);
    await logActivity("SHOW PRODUCT", p.title, "Product made visible again");
    notify("Product visible now");
    loadActivityLog();
  };

  const deleteProduct = async (p) => {
    if (!confirm(`Delete "${p.title}"?`)) return;
    if (isSuperAdmin) {
      const { error } = await supabase.from("products").delete().eq("id", p.id);
      if (error) return notify("Error: " + error.message, "error");
      setProducts(prev => prev.filter(x => x.id !== p.id));
      setHiddenProducts(prev => prev.filter(x => x.id !== p.id));
      await logActivity("DELETE PRODUCT", p.title, "Product deleted permanently by Super Admin");
      notify("Product deleted", "error");
    } else {
      const { error } = await supabase.from("approvals").insert([{ type: 'delete_product', requested_by: user.email, target_email: p.title, target_id: p.id, status: 'pending' }]);
      if (error) return notify("Error: " + error.message, "error");
      notify("Delete Request sent to Super Admin!");
      loadApprovals();
    }
    loadActivityLog();
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setEditProd({ title: p.title, price: p.price, mrp: p.mrp, category: p.category || "Electronics", image: p.image, affiliate_url: p.affiliate_url || "" });
  };

  const saveEditProduct = async () => {
    if (!editingProduct) return;
    if (!editProd.title || !editProd.price || !editProd.image) return notify("Fill all fields", "error");
    if (isSuperAdmin) {
      const clean = { title: editProd.title, price: Number(editProd.price), mrp: Number(editProd.mrp || editProd.price), category: editProd.category, image: editProd.image, affiliate_url: editProd.affiliate_url };
      const { error } = await supabase.from("products").update(clean).eq("id", editingProduct.id);
      if (error) return notify("Error: " + error.message, "error");
      setProducts(prev => prev.map(x => x.id === editingProduct.id ? { ...x, ...clean } : x));
      setHiddenProducts(prev => prev.map(x => x.id === editingProduct.id ? { ...x, ...clean } : x));
      await logActivity("EDIT PRODUCT", editProd.title, `Price changed to Rs.${editProd.price} | By Super Admin`);
      notify("Product updated!");
      setEditingProduct(null);
    } else {
      const { error } = await supabase.from("approvals").insert([{ type: 'edit_product', requested_by: user.email, target_email: JSON.stringify(editProd), target_id: editingProduct.id, product_data: JSON.stringify(editProd), status: 'pending' }]);
      if (error) return notify("Error: " + error.message, "error");
      notify("Edit Request sent to Super Admin!");
      setEditingProduct(null);
      loadApprovals();
    }
    loadActivityLog();
  };

  const addSlider = async () => {
    if (!newSlide.title) return notify("Enter Slider Title", "error");
    try {
      const { data } = await supabase.from("slides").insert([newSlide]).select().single();
      if (data) setSlides(prev => [...prev, data]);
      else setSlides(prev => [...prev, newSlide]);
    } catch (e) { setSlides(prev => [...prev, newSlide]); }
    await logActivity("ADD SLIDER", newSlide.title, "New banner slider added");
    setNewSlide({ title: "", sub: "", cta: "Shop Now", emoji: "🛍️", bg: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)" });
    notify("Slider added!");
    loadActivityLog();
  };

  const deleteSlider = async (id) => {
    try { await supabase.from("slides").delete().eq("id", id); } catch (e) {}
    setSlides(prev => prev.filter(s => s.id !== id));
    await logActivity("DELETE SLIDER", String(id), "Slider deleted");
    notify("Slider deleted", "error");
    loadActivityLog();
  };

  const claimCoins = async () => {
    if (!user) return notify("Please Login first!", "error");
    const today = new Date().toISOString().slice(0, 10);
    const { data: prof } = await supabase.from("profiles").select("coins, last_claim_date").eq("id", user.id).single();
    if (prof?.last_claim_date === today) return notify("Already claimed today! Come back tomorrow.", "error");
    const newTotal = (prof?.coins || 0) + 10;
    const { error } = await supabase.from("profiles").update({ coins: newTotal, last_claim_date: today }).eq("id", user.id);
    if (error) return notify("Claim failed: " + error.message, "error");
    setCoins(newTotal);
    await logCoinHistory(user, "daily_claim", 10, 0, null, "Daily +10 Coins claimed");
    notify("Daily +10 Coins added!");
    loadCoinHistory();
  };

  const redeemCoins = async (needCoins, label) => {
    if (!user) return notify("Please Login first!", "error");
    if (coins < needCoins) return notify(`Not enough coins! You have ${coins}, need ${needCoins}`, "error");
    if (!orderIdInput.trim()) return notify("Please enter your Order ID first!", "error");
    const cashbackAmount = needCoins === 100 ? 5 : needCoins === 250 ? 12 : 25;
    const { error } = await supabase.from("approvals").insert([{
      type: 'cashback',
      requested_by: user.email,
      target_email: orderIdInput.trim(),
      target_id: user.id,
      amount: cashbackAmount,
      screenshot_url: orderScreenshot.trim() || null,
      status: 'pending'
    }]);
    if (error) return notify("Redeem failed: " + error.message, "error");
    const newTotal = coins - needCoins;
    await supabase.from("profiles").update({ coins: newTotal }).eq("id", user.id);
    setCoins(newTotal);
    await logCoinHistory(user, "redeem", -needCoins, cashbackAmount, orderIdInput.trim(), `${label} redeemed. Screenshot: ${orderScreenshot.trim() || "Not provided"}`);
    setOrderIdInput(""); setOrderScreenshot("");
    notify(`${label} Request sent! Admin will verify Order ID + Screenshot and add cashback to Wallet.`);
    loadCoinHistory(); loadCashbackHistory(); loadApprovals();
  };

  /* ---------- EFFECTS ---------- */
  useEffect(() => {
    loadProducts(); loadSlides(); loadClicks();
    try { setAnnouncement(localStorage.getItem("bazaru_announcement") || ""); } catch (e) {}
    try { setLoginHistory(JSON.parse(localStorage.getItem("bazaru_login_history") || "[]")); } catch (e) {}
    try { setActivityLog(JSON.parse(localStorage.getItem("bazaru_activity_log") || "[]")); } catch (e) {}
    const cartSaved = JSON.parse(localStorage.getItem("bazaru_cart") || "[]");
    if (cartSaved.length) setCart(cartSaved);
    const wishSaved = JSON.parse(localStorage.getItem("bazaru_wish") || "[]");
    if (wishSaved.length) setWishlist(wishSaved);
    const saved = localStorage.getItem("bazaru_user");
    if (saved) {
      try {
        const u = JSON.parse(saved);
        setUser(u); setCoins(u.coins || 0); setWalletBalance(u.wallet_balance || 0);
        if (u.email === ADMIN_EMAIL) setIsAdmin(true);
      } catch (e) {}
    }
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session?.user) {
        const prof = await loadProfile(data.session.user);
        if (prof?.is_blocked) { await supabase.auth.signOut(); return; }
        const u = { id: data.session.user.id, email: data.session.user.email, name: prof?.name || data.session.user.email.split("@")[0], is_admin: prof?.is_admin === true, coins: prof?.coins || 0 };
        setUser(u); setCoins(prof?.coins || 0); setWalletBalance(prof?.wallet_balance || 0); setUserDashboardEnabled(prof?.dashboard_enabled !== false);
        if (prof?.is_admin === true || data.session.user.email === ADMIN_EMAIL) setIsAdmin(true);
        await showDailyLoginReward(data.session.user.id);
        loadPerms(); loadDashboardConfig();
      }
    });
  }, []);

  useEffect(() => { localStorage.setItem("bazaru_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("bazaru_wish", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { if (user) localStorage.setItem("bazaru_user", JSON.stringify(user)); else localStorage.removeItem("bazaru_user"); }, [user]);
  useEffect(() => { if (user) loadWallet(); }, [user]);

  // Check daily spin status for the signed-in user using Supabase
  useEffect(() => {
    if (!user) { setAlreadySpun(false); return; }
    const checkSpin = async () => {
      const today = new Date().toISOString().split("T")[0];
      const { data } = await supabase
        .from("coin_history")
        .select("id")
        .eq("user_id", user.id)
        .eq("type", "spin")
        .gte("created_at", today + "T00:00:00")
        .limit(1);
      if (data && data.length > 0) setAlreadySpun(true);
      else setAlreadySpun(false);
    };
    checkSpin();
  }, [user]);

  useEffect(() => {
    const target = new Date(); target.setHours(24, 0, 0, 0);
    const update = () => {
      const now = new Date();
      let diff = Math.max(0, target - now);
      const h = Math.floor(diff / 3600000); diff -= h * 3600000;
      const m = Math.floor(diff / 60000); diff -= m * 60000;
      const s = Math.floor(diff / 1000);
      setTimeLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setSlide(prev => (prev + 1) % slides.length), 4000);
    return () => clearInterval(iv);
  }, [slides.length]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => { if (isAdmin) loadApprovals(); }, [isAdmin]);

  /* ---------- DERIVED ---------- */
  const filtered = useMemo(() => {
    let list = [...products];
    if (cat !== "All") list = list.filter(p => p.category === cat);
    if (search.trim()) list = list.filter(p => (p.title || "").toLowerCase().includes(search.toLowerCase()) || (p.category || "").toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") list.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "high") list.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "discount") list.sort((a, b) => (1 - Number(a.price) / Number(a.mrp || a.price)) - (1 - Number(b.price) / Number(b.mrp || b.price)));
    return list;
  }, [products, cat, search, sort]);

  const totalCashbackEarned = cashbackHistory.filter(h => h.status === "approved").reduce((sum, h) => sum + (Number(h.amount) || 0), 0);
  const pendingCashback = cashbackHistory.filter(h => h.status === "pending").reduce((sum, h) => sum + (Number(h.amount) || 0), 0);
  const totalEarnedCoins = coinHistory.filter(h => (h.coins_change || 0) > 0).reduce((sum, h) => sum + (h.coins_change || 0), 0);
  const userLevel = coins >= 500 ? "Gold Member" : coins >= 250 ? "Silver Member" : coins >= 100 ? "Bronze Member" : "New Member";
  const nextLevelCoins = coins >= 500 ? null : coins >= 250 ? 500 : coins >= 100 ? 250 : 100;
  const progressToNext = nextLevelCoins ? Math.min(100, Math.round((coins / nextLevelCoins) * 100)) : 100;
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
  const cartMRP = cart.reduce((sum, item) => sum + Number(item.mrp || item.price) * item.qty, 0);
  const youSave = cartMRP - cartTotal;

  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(x => x.id === p.id);
      if (ex) return prev.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...p, qty: 1 }];
    });
    notify("Added to cart");
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(x => x.id !== id));
  const changeQty = (id, d) => setCart(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  const toggleWish = (p) => {
    setWishlist(prev => {
      const ex = prev.find(x => x.id === p.id);
      if (ex) { notify("Removed from wishlist", "error"); return prev.filter(x => x.id !== p.id); }
      notify("Added to wishlist");
      return [...prev, p];
    });
  };
  const openProduct = (p) => setSelected(p);
  const handleBuy = (p) => trackClick(p);

  const openImgBazar = () => {
    window.open(IMGBAZAR_URL, "_blank");
    notify("Upload screenshot on ImgBazar, copy its link and paste it here");
  };

  /* ---------- RENDER ---------- */
  if (page && PAGES[page]) {
    return (
      <>
        <style>{CSS}</style>
        <div className="bz-app">
          <div className="bz-main">
            <div className="bz-info">
              <button className="bz-back" onClick={() => setPage(null)}>← Back to Home</button>
              <h1>{PAGES[page].title}</h1>
              <p>{PAGES[page].body}</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="bz-app">
        {/* ===== HEADER ===== */}
        <header className="bz-header">
          <div className="bz-topstrip">
            <span>🪙 Welcome to <b>BAZARU</b> — Best Deals in India</span>
            <span className="bz-hide-sm">🕐 Deal Ends In <b>{timeLeft}</b></span>
          </div>
          <div className="bz-header-inner">
            <button className="bz-hamburger" onClick={() => setMenuOpen(true)}>☰</button>
            <div className="bz-logo" onClick={() => { setPage(null); setCat("All"); setSearch(""); }}>
              <b className="bz-logo-text">BAZARU</b>
              <span>Your Marketplace for Great Deals</span>
            </div>
            <div className="bz-search bz-desktop-search">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products, brands..." />
              <button className="bz-search-btn">🔍</button>
            </div>
            <div className="bz-header-actions">
              <a className="bz-menu-quiz bz-hide-sm" href="/quiz">🎯 Daily Quiz • Win +10</a>
              <button className="bz-icon-btn" onClick={() => { if (!user) { setShowLogin(true); return; } openDashboard(); }}>
                <span>📊</span><span className="bz-hide-sm">Dashboard</span>
              </button>
              <button className="bz-icon-btn" onClick={() => setShowCoinShop(true)}>
                <span>🪙</span><span>{coins}</span>
              </button>
              <button className="bz-icon-btn" onClick={() => setShowWish(true)}>
                <span>❤️</span><span className="bz-hide-sm">Wishlist</span>
                {wishlist.length > 0 && <span className="bz-badge">{wishlist.length}</span>}
              </button>
              <button className="bz-icon-btn" onClick={() => setShowCart(true)}>
                <span>🛒</span><span className="bz-hide-sm">Cart</span>
                {cart.length > 0 && <span className="bz-badge">{cart.reduce((s, x) => s + x.qty, 0)}</span>}
              </button>
              {user ? (
                <button className="bz-icon-btn" onClick={logout} title={user.email}>
                  <span>👤</span><span className="bz-hide-sm">{user.name}</span>
                </button>
              ) : (
                <button className="bz-icon-btn" onClick={() => setShowLogin(true)}><span>👤</span><span className="bz-hide-sm">Login</span></button>
              )}
            </div>
          </div>
          <div className="bz-search bz-mobile-search">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products..." />
            <button className="bz-search-btn">🔍</button>
          </div>
          {announcement && <div className="bz-announce">📢 {announcement}</div>}
        </header>

        {/* ===== CATEGORY BAR - 16 Categories, scrollable like Flipkart ===== */}
        <div className="bz-catbar">
          <div className="bz-catbar-inner">
            {CATEGORIES.map(c => (
              <button key={c.name} className={`bz-chip ${cat === c.name ? "active" : ""}`} onClick={() => { setCat(c.name); setPage(null); }}>
                <span>{c.icon}</span>{c.name}
              </button>
            ))}
          </div>
                </div>

        {/* ===== BAZARU COINS SECTION - START ===== */}
        <div style={{ padding: "12px 18px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", borderRadius: 12, padding: "10px 14px", border: "1px solid #e8ecf3" }}>
            <div style={{ fontSize: 16, fontWeight: "bold" }}>
              🪙 {coins} Coins = ₹{Math.floor(coins * 0.05)}
            </div>
            <button
              onClick={() => setShowRules(true)}
              style={{
                border: "1px solid #ddd",
                background: "#fff",
                borderRadius: 20,
                padding: "6px 12px",
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              📜 Rules
            </button>
          </div>

          {!user ? (
  <div style={{ background: "#fff", border: "1px solid #e8ecf3", borderRadius: 12, padding: 14, textAlign: "center", fontSize: 14 }}>
    🪙 Please <b onClick={() => setShowLogin(true)} style={{ color: "#7c3aed", cursor: "pointer" }}>Login</b> first to use Spin & Referral.
  </div>
) : (
  <>
    <SpinWheel
      alreadySpun={alreadySpun}
      onWin={async (reward) => {
        if (!user) return;
        if (alreadySpun) return;
        setAlreadySpun(true);
        if (reward <= 0) {
          await logCoinHistory(user, "spin", 0, 0, null, `Daily Spin - 0 Coins`);
          return;
        }
        const newTotal = coins + reward;
        setCoins(newTotal);
        try {
          await supabase.from("profiles").update({ coins: newTotal }).eq("id", user.id);
          await logCoinHistory(user, "spin", reward, 0, null, `Daily Spin Win +${reward} Coins`);
        } catch (e) {}
        notify(`+${reward} Coins Added!`);
      }}
    />
    <ReferralBox userEmail={user.email} />
  </>
)}
                </div>

        <RuleBook open={showRules} onClose={() => setShowRules(false)} />
        {/* ===== BAZARU COINS SECTION - END ===== */}

        <main className="bz-main">
          {/* ===== HERO SLIDER ===== */}
          <div className="bz-hero" style={{ background: slides[slide]?.bg || SLIDES[0].bg }}>
            <div className="bz-hero-content">
              <h1>{slides[slide]?.title}</h1>
              <p>{slides[slide]?.sub}</p>
              <button className="bz-primary" style={{ background: "#fff", color: "#7c3aed", boxShadow: "0 10px 26px rgba(0,0,0,.25)" }} onClick={() => { setCat("All"); window.scrollTo({ top: 600, behavior: "smooth" }); }}>{slides[slide]?.cta || "Shop Now"} →</button>
            </div>
            <div className="bz-hero-emoji">{slides[slide]?.emoji}</div>
            <div className="bz-hero-dots">
              {slides.map((_, i) => (<button key={i} className={`bz-dot ${i === slide ? "active" : ""}`} onClick={() => setSlide(i)} />))}
            </div>
          </div>

          {/* ===== PRODUCT GRID - Directly after Hero, like before ===== */}
          <div className="bz-section-head">
            <div><h2>🔥 Top Deals For You</h2><div className="bz-count">{filtered.length} products found {cat !== "All" ? `in ${cat}` : ""}</div></div>
            <select className="bz-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="popular">Sort: Popular</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 60, gap: 14 }}>
              <div className="bz-spinner" />
              <p style={{ color: "#64748b", fontWeight: 700 }}>Loading deals...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bz-empty"><div>😔</div><h4>No products found in {cat}</h4><p>Try a different search or category</p><button className="bz-primary" onClick={() => { setSearch(""); setCat("All"); }}>Show All Products</button></div>
          ) : (
            <div className="bz-grid">
              {filtered.map(p => {
                const off = p.mrp ? Math.round((1 - Number(p.price) / Number(p.mrp)) * 100) : 0;
                const wished = wishlist.some(w => w.id === p.id);
                return (
                  <div className="bz-card" key={p.id}>
                    <div className="bz-card-img" onClick={() => openProduct(p)}>
                      {off > 0 && <span className="bz-off">{off}% OFF</span>}
                      <button className={`bz-heart ${wished ? "active" : ""}`} onClick={(e) => { e.stopPropagation(); toggleWish(p); }}>{wished ? "❤️" : "🤍"}</button>
                      <img src={p.image} alt={p.title} style={{ width: "100%", height: 200, objectFit: "cover" }} loading="lazy" />
                    </div>
                    <div className="bz-card-body">
                      <div style={{ fontSize: 11, color: "#7c3aed", fontWeight: 800 }}>{p.category}</div>
                      <div className="bz-card-title" onClick={() => openProduct(p)}>{p.title}</div>
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        <span className="bz-rate">★ {p.rating || "4.5"}</span>
                        <span className="bz-reviews">({getReviews(p.id).toLocaleString("en-IN")} ratings)</span>
                      </div>
                      <div className="bz-price"><b>₹{Number(p.price).toLocaleString("en-IN")}</b>{p.mrp && <s>₹{Number(p.mrp).toLocaleString("en-IN")}</s>}{off > 0 && <em>{off}% off</em>}</div>
                      <div className="bz-card-actions">
                        <button className="bz-btn-cart" onClick={() => addToCart(p)}>ADD TO CART</button>
                        <button className="bz-btn-buy" onClick={() => handleBuy(p)}>BUY NOW</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ===== FEATURES - NOW BELOW PRODUCTS, LIKE BEFORE / LIKE YOUR SCREENSHOT ===== */}
          <div className="bz-features">
            <div className="bz-feature"><span className="bz-feature-icon">🚚</span><div><b>Free Delivery</b><small>On orders above ₹499</small></div></div>
            <div className="bz-feature"><span className="bz-feature-icon">↩️</span><div><b>Easy Return</b><small>7 Days Return Policy</small></div></div>
            <div className="bz-feature"><span className="bz-feature-icon">🛡️</span><div><b>100% Safe</b><small>Secure Shopping</small></div></div>
            <div className="bz-feature"><span className="bz-feature-icon">🪙</span><div><b>Earn Coins</b><small>Daily Claim + Cashback</small></div></div>
          </div>
        </main>

        {/* ===== FOOTER ===== */}
        <footer className="bz-footer">
          <div className="bz-footer-inner">
            <div>
              <div className="bz-logo"><b className="bz-logo-text" style={{ fontSize: 24 }}>BAZARU</b><span>Your Marketplace for Great Deals</span></div>
              <p style={{ fontSize: 12.5, color: "#94a3b8", marginTop: 12, lineHeight: 1.7 }}>India's best deals discovery platform. Save money on every online purchase with verified deals, exclusive offers and cashback.</p>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button className="bz-social">📘</button>
                <button className="bz-social">📸</button>
                <button className="bz-social">🐦</button>
                <button className="bz-social">▶️</button>
              </div>
            </div>
            <div><div className="bz-foot-title">COMPANY</div>
              <button className="bz-flink" onClick={() => setPage("about")}>About Us</button>
              <button className="bz-flink" onClick={() => setPage("contact")}>Contact Us</button>
              <button className="bz-flink" onClick={() => setPage("privacy")}>Privacy Policy</button>
              <button className="bz-flink" onClick={() => setPage("terms")}>Terms & Conditions</button>
            </div>
            <div><div className="bz-foot-title">SUPPORT</div>
              <button className="bz-flink" onClick={() => setPage("refund")}>Refund Policy</button>
              <button className="bz-flink" onClick={() => setPage("shipping")}>Shipping Policy</button>
              <button className="bz-flink" onClick={() => setPage("disclaimer")}>Affiliate Disclosure</button>
              <button className="bz-flink" onClick={() => setPage("disclaimer")}>Disclaimer</button>
            </div>
            <div><div className="bz-foot-title">TOP CATEGORIES</div>
              <button className="bz-flink" onClick={() => { setPage(null); setCat("Mobiles"); }}>📱 Mobiles</button>
              <button className="bz-flink" onClick={() => { setPage(null); setCat("Fashion"); }}>👗 Fashion</button>
              <button className="bz-flink" onClick={() => { setPage(null); setCat("Electronics"); }}>💻 Electronics</button>
              <button className="bz-flink" onClick={() => { setPage(null); setCat("Grocery"); }}>🛒 Grocery</button>
            </div>
            <div><div className="bz-foot-title">NEWSLETTER</div>
              <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.6 }}>Get best deals in your inbox daily.</p>
              <div className="bz-news"><input placeholder="Your email" /><button className="bz-primary" style={{ padding: "10px 16px", fontSize: 12 }}>Join</button></div>
            </div>
          </div>
          <div className="bz-foot-bottom"><span>© 2026 BAZARU. All rights reserved.</span><span>Made with ❤️ in India</span></div>
          <div className="bz-foot-note">Disclaimer: BAZARU is an affiliate website. When you click BUY NOW, you may be redirected to a third-party website. We may earn a small commission at no extra cost to you.</div>
          <DeveloperHire />
        
        </footer>
        

        {/* ===== SIDE MENU ===== */}
        {menuOpen && (
          <>
            <div className="bz-overlay" onClick={() => setMenuOpen(false)} />
            <div className="bz-drawer">
              <div className="bz-drawer-head"><h3>☰ Menu</h3><button className="bz-close" onClick={() => setMenuOpen(false)}>✕</button></div>
              <div className="bz-drawer-user" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <div className="bz-avatar">{user ? user.name.charAt(0).toUpperCase() : "?"}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{user ? `Hello, ${user.name}` : "Hello, Guest"}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{user ? user.email : "Login for the best experience"}</div>
                    {user && <div style={{ fontSize: 12, color: "#f59e0b", fontWeight: 800, marginTop: 2 }}>🪙 {coins} Coins • Wallet ₹{walletBalance}</div>}
                  </div>
                </div>
                {!user && <button className="bz-primary" style={{ padding: "8px 11px", fontSize: 12, whiteSpace: "nowrap" }} onClick={() => { setMenuOpen(false); setShowLogin(true); }}>Login / Signup</button>}
              </div>
              <div className="bz-menu-search">
                <span>🔎</span>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Menu se products search karein..." onKeyDown={e => { if (e.key === "Enter") { setMenuOpen(false); setPage(null); setCat("All"); window.scrollTo({ top: 0, behavior: "smooth" }); } }} />
                <button onClick={() => { setMenuOpen(false); setPage(null); setCat("All"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Search</button>
              </div>
              <a className="bz-menu-quiz" href="/quiz" style={{ margin: "0 14px 10px", justifyContent: "center" }}>🎯 Daily Quiz • Win +10</a>
              <div className="bz-drawer-title">Shop</div>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage(null); setCat("All"); }}>🏠 Home</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setShowCoinShop(true); }}>🪙 Coin Shop ({coins})</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setShowCart(true); }}>🛒 My Cart</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setShowWish(true); }}>❤️ My Wishlist</button>
              {user && <button className="bz-menu-link" onClick={() => { setMenuOpen(false); openDashboard(); }}>📊 My Dashboard</button>}
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); window.location.href = "/profile"; }}>👤 My Profile</button>
              {renderLivePollNotification()}
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); window.location.href = "/polls"; }}>📊 Opinion Poll</button>
              <div className="bz-drawer-title">Categories</div>
              {CATEGORIES.slice(1, 9).map(c => (
                <button key={c.name} className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage(null); setCat(c.name); }}>{c.icon} {c.name}</button>
              ))}
              <div className="bz-drawer-title">Help</div>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage("about"); }}>ℹ️ About Us</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage("contact"); }}>📞 Contact Us</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage("privacy"); }}>🔒 Privacy Policy</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage("terms"); }}>📜 Terms</button>
              <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setPage("disclaimer"); }}>⚠️ Disclaimer</button>
              <div className="bz-drawer-title">Account</div>
              {user ? (
                <>
                  {isAdmin && <button className="bz-menu-link" style={{ color: "#7c3aed" }} onClick={() => { setMenuOpen(false); handleAdminOpen(); }}>👑 Admin Panel</button>}
                  <button className="bz-menu-link" onClick={() => { setMenuOpen(false); setShowResetPassword(true); }}>🔑 Change Password</button>
                  <button className="bz-menu-link" style={{ color: "#dc2626" }} onClick={() => { setMenuOpen(false); logout(); }}>🚪 Logout</button>
                </>
              ) : null}
              {isAdmin && !user && <button className="bz-menu-link" style={{ color: "#7c3aed" }} onClick={() => { setMenuOpen(false); handleAdminOpen(); }}>👑 Admin Panel</button>}
            </div>
          </>
        )}

        {/* ===== CART DRAWER ===== */}
        {showCart && (
          <>
            <div className="bz-overlay" onClick={() => setShowCart(false)} />
            <div className="bz-drawer right">
              <div className="bz-drawer-head"><h3>🛒 My Cart ({cart.reduce((s, x) => s + x.qty, 0)})</h3><button className="bz-close" onClick={() => setShowCart(false)}>✕</button></div>
              {cart.length === 0 ? (
                <div className="bz-empty"><div>🛒</div><h4>Your cart is empty</h4><p>Add some amazing deals!</p><button className="bz-primary" onClick={() => setShowCart(false)}>Shop Now</button></div>
              ) : (
                <>
                  <div style={{ flex: 1, overflowY: "auto" }}>
                    {cart.map(item => (
                      <div className="bz-cart-item" key={item.id}>
                        <div className="bz-cart-thumb"><img src={item.image} alt={item.title} /></div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{item.title}</div>
                          <div style={{ fontSize: 13, fontWeight: 800, marginTop: 4 }}>₹{Number(item.price).toLocaleString("en-IN")}</div>
                          <div className="bz-qty">
                            <button onClick={() => changeQty(item.id, -1)}>−</button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <button style={{ color: "#dc2626", fontSize: 16, alignSelf: "flex-start" }} onClick={() => removeFromCart(item.id)}>✕</button>
                      </div>
                    ))}
                  </div>
                  <div className="bz-cart-foot">
                    <div className="bz-cart-row"><span>Total MRP</span><span>₹{cartMRP.toLocaleString("en-IN")}</span></div>
                    <div className="bz-cart-row" style={{ color: "#16a34a" }}><span>You Save</span><span>− ₹{youSave.toLocaleString("en-IN")}</span></div>
                    <div className="bz-cart-row bz-total"><span>To Pay</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
                    <button className="bz-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => { notify("Checkout via partner site - Click BUY NOW on product"); setShowCart(false); }}>PROCEED TO CHECKOUT</button>
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {/* ===== WISHLIST DRAWER ===== */}
        {showWish && (
          <>
            <div className="bz-overlay" onClick={() => setShowWish(false)} />
            <div className="bz-drawer right">
              <div className="bz-drawer-head"><h3>❤️ Wishlist ({wishlist.length})</h3><button className="bz-close" onClick={() => setShowWish(false)}>✕</button></div>
              {wishlist.length === 0 ? (
                <div className="bz-empty"><div>❤️</div><h4>No items in wishlist</h4><p>Tap heart on any product to save it here</p></div>
              ) : (
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {wishlist.map(item => (
                    <div className="bz-cart-item" key={item.id}>
                      <div className="bz-cart-thumb"><img src={item.image} alt={item.title} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{item.title}</div>
                        <div style={{ fontSize: 13, fontWeight: 800, marginTop: 4 }}>₹{Number(item.price).toLocaleString("en-IN")}</div>
                        <button className="bz-primary" style={{ padding: "7px 12px", fontSize: 11, marginTop: 6 }} onClick={() => handleBuy(item)}>BUY NOW</button>
                      </div>
                      <button style={{ color: "#dc2626", fontSize: 16, alignSelf: "flex-start" }} onClick={() => toggleWish(item)}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ===== PRODUCT DETAIL MODAL ===== */}
        {selected && (
          <div className="bz-modal" onClick={() => setSelected(null)}>
            <div className="bz-modal-card" onClick={e => e.stopPropagation()}>
              <div className="bz-modal-img"><img src={selected.image} alt={selected.title} /></div>
              <div style={{ padding: 22 }}>
                <h2 style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.4 }}>{selected.title}</h2>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                  <span className="bz-rate">★ {selected.rating || "4.5"}</span>
                  <span className="bz-reviews">({getReviews(selected.id).toLocaleString("en-IN")} ratings)</span>
                  <span style={{ fontSize: 12, background: "#eef2ff", color: "#4338ca", padding: "3px 8px", borderRadius: 999, fontWeight: 800 }}>{selected.category}</span>
                </div>
                <div className="bz-price" style={{ marginTop: 10 }}><b style={{ fontSize: 24 }}>₹{Number(selected.price).toLocaleString("en-IN")}</b>{selected.mrp && <s>₹{Number(selected.mrp).toLocaleString("en-IN")}</s>}</div>
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 10, lineHeight: 1.7 }}>Best price deal from verified partner. Click BUY NOW to buy from partner site. Delivery, return and refund will be handled by partner seller.</p>
                <div className="bz-modal-actions" style={{ marginTop: 16 }}>
                  <button className="bz-ghost" onClick={() => { addToCart(selected); setSelected(null); }}>ADD TO CART</button>
                  <button className="bz-primary" onClick={() => { handleBuy(selected); setSelected(null); }}>BUY NOW</button>
                </div>
                <button className="bz-ghost" style={{ width: "100%", marginTop: 10 }} onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* ===== LOGIN MODAL ===== */}
        {showLogin && (
          <div className="bz-modal" onClick={() => setShowLogin(false)}>
            <div className="bz-modal-card" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 28, textAlign: "center" }}>
                <div style={{ fontSize: 44 }}>🛍️</div>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>{authMode === "login" ? "Welcome Back!" : "Create Account"}</h2>
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{authMode === "login" ? "Login to earn coins & cashback" : "Signup to get 10 free coins"}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                  <button style={{ flex: 1, padding: "10px", borderRadius: 10, fontWeight: 800, fontSize: 13, background: authMode === "login" ? "#7c3aed" : "#f1f5f9", color: authMode === "login" ? "#fff" : "#333" }} onClick={() => setAuthMode("login")}>Login</button>
                  <button style={{ flex: 1, padding: "10px", borderRadius: 10, fontWeight: 800, fontSize: 13, background: authMode === "signup" ? "#7c3aed" : "#f1f5f9", color: authMode === "signup" ? "#fff" : "#333" }} onClick={() => setAuthMode("signup")}>Signup</button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16, textAlign: "left" }}>
                  <input className="bz-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" type="email" />
                  <input className="bz-input" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (6+ characters)" type="password" />
                  <button className="bz-primary" style={{ width: "100%" }} onClick={authMode === "login" ? handleAuthLogin : handleSignup} disabled={authLoading}>{authLoading ? "Please wait..." : authMode === "login" ? "LOGIN" : "CREATE ACCOUNT"}</button>
                  {authMode === "login" && <button className="bz-ghost" style={{ width: "100%", fontSize: 12 }} onClick={handleForgot}>Forgot Password? Send Reset Link</button>}
                  <button className="bz-ghost" style={{ width: "100%" }} onClick={() => setShowLogin(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===== RESET PASSWORD MODAL ===== */}
        {showResetPassword && (
          <div className="bz-modal" onClick={() => setShowResetPassword(false)}>
            <div className="bz-modal-card" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 28, textAlign: "center" }}>
                <div style={{ fontSize: 44 }}>🔑</div>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>Change Password</h2>
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Enter your new password below</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16, textAlign: "left" }}>
                  <input className="bz-input" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="New password (6+ characters)" type="password" />
                  <button className="bz-primary" style={{ width: "100%" }} onClick={handleResetPassword}>CHANGE PASSWORD</button>
                  <button className="bz-ghost" style={{ width: "100%" }} onClick={() => setShowResetPassword(false)}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ADMIN MODAL ================= */}
        {showAdmin && (
          <div className="bz-modal" onClick={() => setShowAdmin(false)}>
            <div className="bz-modal-card" style={{ maxWidth: 760 }} onClick={e => e.stopPropagation()}>
              <div className="bz-drawer-head">
                <h3>Admin Panel - {user?.email} {isSuperAdmin ? "👑" : adminRole === "full_admin" ? "🎯" : "🔒"}</h3>
                <button className="bz-close" onClick={() => setShowAdmin(false)}>✕</button>
              </div>
              <div style={{ padding: 22 }}>
                {!isAdmin ? (
                  <div style={{ textAlign: "center", padding: 20 }}>
                    <p style={{ fontSize: 14, fontWeight: 800 }}>Only Admin can open this!</p>
                    <p style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>Login with run4ravish@gmail.com first.</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                      <button onClick={() => { setAdminTab("overview"); loadAllUsers(); loadApprovals(); loadClicks(); loadActivityLog(); loadAdminCoinHistory(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "overview" ? "#7c3aed" : "#f1f5f9", color: adminTab === "overview" ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>Overview</button>
                      {["products", "users", "sliders", "clicks", "logins"].filter(t => canSee(t)).map(t => (
                        <button key={t} onClick={() => { setAdminTab(t); if (t === "users") loadAllUsers(); if (t === "clicks") loadClicks(); if (t === "logins") { loadAllUsers(); loadLoginHistory(); } }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === t ? "#7c3aed" : "#f1f5f9", color: adminTab === t ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>{t === "logins" ? "Logins" : t}</button>
                      ))}
                      {canSee("approvals") && (
                        <button onClick={() => { setAdminTab("approvals"); loadApprovals(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "approvals" ? "#7c3aed" : "#f1f5f9", color: adminTab === "approvals" ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>
                          Approvals {approvals.length > 0 ? `(${approvals.length})` : ""}
                        </button>
                      )}
                      <button onClick={() => { setAdminTab("charts"); loadClicks(); loadAdminCoinHistory(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "charts" ? "#16a34a" : "#f1f5f9", color: adminTab === "charts" ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>Charts</button>
                      <button onClick={() => { setAdminTab("coins"); loadAdminCoinHistory(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "coins" ? "#f59e0b" : "#f1f5f9", color: adminTab === "coins" ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>Coin History</button>
                      <button onClick={() => { setAdminTab("activity"); loadActivityLog(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "activity" ? "#0ea5e9" : "#f1f5f9", color: adminTab === "activity" ? "#fff" : "#333", fontWeight: 800, fontSize: 12, textTransform: "uppercase" }}>Activity Log</button>
                      {isSuperAdmin && (
                        <button onClick={() => { setAdminTab("settings"); loadBanList(); loadAllUsers(); }} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: adminTab === "settings" ? "#111827" : "#f1f5f9", color: adminTab === "settings" ? "#fff" : "#333", fontWeight: 800, fontSize: 12 }}>SETTINGS</button>
                      )}
                    </div>

                    {/* === OVERVIEW - 4 Boxes === */}
                    {adminTab === "overview" && (
                      <div>
                        <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Overview - Everything at a Glance</h4>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                          <div style={{ background: "linear-gradient(135deg,#eef2ff,#f5f3ff)", border: "1px solid #c7d2fe", borderRadius: 14, padding: 14, cursor: "pointer" }} onClick={() => setAdminTab("users")}>
                            <div style={{ fontSize: 11, fontWeight: 800, color: "#4338ca", textTransform: "uppercase", letterSpacing: 1 }}>Total Users</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: "#4338ca", marginTop: 4 }}>{totalUsersCount}</div>
                            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>Click to view Users →</div>
                          </div>
                          <div style={{ background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1px solid #bbf7d0", borderRadius: 14, padding: 14, cursor: "pointer" }} onClick={() => setAdminTab("products")}>
                            <div style={{ fontSize: 11, fontWeight: 800, color: "#166534", textTransform: "uppercase", letterSpacing: 1 }}>Total Products</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: "#16a34a", marginTop: 4 }}>{totalProductsCount}</div>
                            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{products.length} Active + {hiddenProducts.length} Hidden</div>
                          </div>
                          <div style={{ background: "linear-gradient(135deg,#fef3c7,#ffedd5)", border: "1px solid #fcd34d", borderRadius: 14, padding: 14, cursor: "pointer" }} onClick={() => setAdminTab("clicks")}>
                            <div style={{ fontSize: 11, fontWeight: 800, color: "#92400e", textTransform: "uppercase", letterSpacing: 1 }}>Today&apos;s Clicks</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: "#ea580c", marginTop: 4 }}>{todayClicksCount}</div>
                            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>Total Clicks: {clicks.length} →</div>
                          </div>
                          <div style={{ background: "linear-gradient(135deg,#fdf2f8,#fce7f3)", border: "1px solid #fbcfe8", borderRadius: 14, padding: 14, cursor: "pointer" }} onClick={() => setAdminTab("approvals")}>
                            <div style={{ fontSize: 11, fontWeight: 800, color: "#9d174d", textTransform: "uppercase", letterSpacing: 1 }}>Pending Approvals</div>
                            <div style={{ fontSize: 28, fontWeight: 900, color: "#db2777", marginTop: 4 }}>{pendingApprovalsCount}</div>
                            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{pendingApprovalsCount > 0 ? "Action needed →" : "All clear"}</div>
                          </div>
                        </div>
                        {/* Quiz page preview shortcut for Admin / Super Admin */}
                        <a href="/quiz" style={{ display: "block", background: "#fff", border: "2px solid #fde047", padding: 14, borderRadius: 14, textDecoration: "none", color: "#000", marginBottom: 12, transition: "transform .2s, box-shadow .2s" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 24px rgba(250,204,21,.22)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                          <b>🎯 Quiz Page Preview</b>
                          <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>User wala Quiz yaha se test karo — Daily 10 Questions</div>
                          <div style={{ marginTop: 8, background: "#0f172a", color: "#fff", padding: "10px", borderRadius: 10, textAlign: "center", fontWeight: 800 }}>Open Quiz Page →</div>
                        </a>
                        {/* === LEVEL 2: Export Buttons on Overview === */}
                        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, marginBottom: 12 }}>
                          <b style={{ fontSize: 13 }}>Export Data (Excel / CSV)</b>
                          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                            <button className="bz-ghost" style={{ padding: "8px 12px", fontSize: 12, background: "#fff" }} onClick={exportUsersCSV}>📥 Export Users</button>
                            <button className="bz-ghost" style={{ padding: "8px 12px", fontSize: 12, background: "#fff" }} onClick={exportClicksCSV}>📥 Export Clicks</button>
                            <button className="bz-ghost" style={{ padding: "8px 12px", fontSize: 12, background: "#fff" }} onClick={exportCoinsCSV}>📥 Export Coin History</button>
                            <button className="bz-ghost" style={{ padding: "8px 12px", fontSize: 12 }} onClick={() => { loadAllUsers(); loadApprovals(); loadClicks(); loadActivityLog(); loadAdminCoinHistory(); notify("Overview refreshed"); }}>Refresh All</button>
                          </div>
                        </div>
                        {/* === LEVEL 2: Top Products Mini Chart on Overview === */}
                        <h4 style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>🔥 Top 5 Products (By Clicks)</h4>
                        {getTopProductsChart().length === 0 ? <p style={{ fontSize: 12, color: "#94a3b8", background: "#f8fafc", padding: 12, borderRadius: 10, textAlign: "center" }}>No clicks yet. Jab user BUY NOW dabayega, yaha chart banega.</p> : (
                          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                            {getTopProductsChart().map((p, i) => {
                              const max = getTopProductsChart()[0]?.count || 1;
                              const pct = Math.round((p.count / max) * 100);
                              return (
                                <div key={p.title} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "8px 10px" }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}><span>#{i + 1} {p.title}</span><span style={{ color: "#7c3aed" }}>{p.count} clicks</span></div>
                                  <div style={{ background: "#f1f5f9", height: 8, borderRadius: 999, overflow: "hidden", marginTop: 6 }}><div style={{ width: `${pct}%`, height: "100%", background: i === 0 ? "linear-gradient(90deg,#f59e0b,#ea580c)" : "linear-gradient(90deg,#6366f1,#a855f7)", transition: "width .4s" }} /></div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                        <h4 style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Recent Activity (Last 5)</h4>
                        {activityLog.slice(0, 5).map((a, i) => (
                          <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "8px 10px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12, marginBottom: 6 }}>
                            <span><b>{a.action}</b> - {a.target}</span>
                            <span style={{ color: "#94a3b8" }}>{a.created_at ? new Date(a.created_at).toLocaleString("en-IN") : "-"}</span>
                          </div>
                        ))}
                        {activityLog.length === 0 && <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", padding: 12 }}>No activity yet.</p>}
                      </div>
                    )}

                    {/* === LEVEL 2: CHARTS TAB === */}
                    {adminTab === "charts" && (
                      <div>
                        <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
                          <button onClick={() => setChartFilter("daily")} style={{ flex: 1, padding: "9px", borderRadius: 9, background: chartFilter === "daily" ? "#16a34a" : "#f1f5f9", color: chartFilter === "daily" ? "#fff" : "#333", fontWeight: 800, fontSize: 12 }}>Last 7 Days</button>
                          <button onClick={() => setChartFilter("weekly")} style={{ flex: 1, padding: "9px", borderRadius: 9, background: chartFilter === "weekly" ? "#16a34a" : "#f1f5f9", color: chartFilter === "weekly" ? "#fff" : "#333", fontWeight: 800, fontSize: 12 }}>Last 14 Days</button>
                          <button onClick={() => setChartFilter("monthly")} style={{ flex: 1, padding: "9px", borderRadius: 9, background: chartFilter === "monthly" ? "#16a34a" : "#f1f5f9", color: chartFilter === "monthly" ? "#fff" : "#333", fontWeight: 800, fontSize: 12 }}>Last 30 Days</button>
                        </div>
                        <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>📊 Daily / Weekly Clicks Graph</h4>
                        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                          {getDailyClicksChart(chartFilter === "daily" ? 7 : chartFilter === "weekly" ? 14 : 30).map(d => {
                            const max = Math.max(1, ...getDailyClicksChart(chartFilter === "daily" ? 7 : chartFilter === "weekly" ? 14 : 30).map(x => x.count));
                            return (
                              <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                <span style={{ width: 60, fontSize: 11, fontWeight: 700, color: "#64748b" }}>{d.label}</span>
                                <div style={{ flex: 1, background: "#f1f5f9", height: 18, borderRadius: 999, overflow: "hidden" }}>
                                  <div style={{ width: `${Math.max(d.count > 0 ? 8 : 0, (d.count / max) * 100)}%`, height: "100%", background: "linear-gradient(90deg,#16a34a,#059669)", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 6, fontSize: 10, color: "#fff", fontWeight: 800 }}>{d.count > 0 ? d.count : ""}</div>
                                </div>
                                <span style={{ width: 30, fontSize: 11, fontWeight: 800, textAlign: "right" }}>{d.count}</span>
                              </div>
                            );
                          })}
                        </div>
                        <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>🏆 Top 5 Products Chart</h4>
                        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14 }}>
                          {getTopProductsChart().length === 0 ? <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", padding: 16 }}>No clicks yet.</p> : getTopProductsChart().map((p, i) => {
                            const max = getTopProductsChart()[0]?.count || 1;
                            return (
                              <div key={p.title} style={{ marginBottom: 12 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}><span>#{i + 1} {p.title}</span><span style={{ color: "#7c3aed" }}>{p.count} clicks</span></div>
                                <div style={{ background: "#f1f5f9", height: 14, borderRadius: 999, overflow: "hidden", marginTop: 4 }}><div style={{ width: `${(p.count / max) * 100}%`, height: "100%", background: i === 0 ? "linear-gradient(90deg,#f59e0b,#ea580c)" : i === 1 ? "linear-gradient(90deg,#6366f1,#a855f7)" : "linear-gradient(90deg,#0ea5e9,#6366f1)" }} /></div>
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                          <button className="bz-ghost" style={{ flex: 1, fontSize: 12 }} onClick={exportClicksCSV}>📥 Export Clicks CSV</button>
                          <button className="bz-ghost" style={{ flex: 1, fontSize: 12 }} onClick={loadClicks}>Refresh Charts</button>
                        </div>
                      </div>
                    )}

                    {/* === LEVEL 2: COIN HISTORY TAB (Admin) - UTR BOX KE SAATH === */}
{adminTab === "coins" && (
  <div>
    <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
      <input className="bz-input" style={{ flex: 1, minWidth: 160 }} value={coinHistorySearch} onChange={e => setCoinHistorySearch(e.target.value)} placeholder="Search by email / type / order id / UTR..." />
      <button className="bz-ghost" style={{ padding: "9px 14px", fontSize: 12 }} onClick={loadAdminCoinHistory}>Refresh</button>
      <button className="bz-ghost" style={{ padding: "9px 14px", fontSize: 12, background: "#dcfce7", color: "#16a34a" }} onClick={exportCoinsCSV}>📥 Export</button>
    </div>
    <p style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }}>Kis user ne kab claim / redeem / admin adjust kiya — sab kuch. Total: {adminCoinHistory.filter(h => !coinHistorySearch.trim() || `${h.email} ${h.type} ${h.order_id} ${h.note}`.toLowerCase().includes(coinHistorySearch.toLowerCase())).length} records</p>
    <div style={{ maxHeight: 380, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
      {adminCoinHistory.filter(h => !coinHistorySearch.trim() || `${h.email} ${h.type} ${h.order_id} ${h.note}`.toLowerCase().includes(coinHistorySearch.toLowerCase())).map(h => {
        const isRedeemPaid = h.type === "redeem_paid";
        const isRefund = h.type === "refund";
        const label = isRedeemPaid ? "💰 Redeem Paid ✅" : isRefund ? "↩️ Refund" : h.type === "redeem" ? "💰 Redeem" : (h.type || "").replace(/_/g, " ");
        return (
        <div key={h.id} style={{ border: isRedeemPaid ? "1.5px solid #bbf7d0" : "1px solid #e2e8f0", borderRadius: 12, padding: 12, background: isRedeemPaid ? "#f0fdf4" : "#fff", display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 160 }}>
            <b style={{ fontSize: 13 }}>{h.email}</b>
            <div style={{ fontSize: 12, color: "#334155", marginTop: 2, textTransform: "capitalize", fontWeight: 800 }}>{label} {h.order_id ? `• Order: ${h.order_id}` : ""}</div>
            {h.note && <div style={{ fontSize: 12, color: "#64748b", marginTop: 2, lineHeight: 1.5, wordBreak: "break-all" }}>{h.note}</div>}
            {/* UTR BOX - Sirf Redeem Paid me dikhega */}
            {isRedeemPaid && h.note && (
              <div style={{ marginTop: 6, background: "#fff", border: "1px solid #bbf7d0", borderRadius: 8, padding: "7px 10px", fontSize: 12 }}>
                <span style={{ color: "#16a34a", fontWeight: 900 }}>✅ Payment Successfully Sent! </span>
                <span style={{ color: "#334155" }}>UTR: <b>{h.note.includes("UTR") ? h.note.split("UTR")[1].replace(":", "").replace("No:", "").trim() : h.note}</b></span>
              </div>
            )}
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>{h.created_at ? new Date(h.created_at).toLocaleString("en-IN") : "-"}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 900, fontSize: 14, color: (h.coins_change || 0) >= 0 ? "#16a34a" : "#dc2626" }}>{(h.coins_change || 0) >= 0 ? "+" : ""}{h.coins_change} Coins</div>
            {h.amount > 0 && <div style={{ fontSize: 12, color: "#16a34a", fontWeight: 800 }}>₹{h.amount}</div>}
          </div>
        </div>
        );
      })}
      {adminCoinHistory.length === 0 && <p style={{ fontSize: 13, color: "#94a3b8", textAlign: "center", padding: 20 }}>No coin history yet. User jab claim / redeem karega, yaha dikhega.</p>}
    </div>
  </div>
)}

                    {/* === ACTIVITY LOG TAB === */}
                    {adminTab === "activity" && (
                      <div>
                        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                          <input className="bz-input" style={{ flex: 1, minWidth: 160 }} value={activitySearch} onChange={e => setActivitySearch(e.target.value)} placeholder="Search activity by admin, action, product..." />
                          <button className="bz-ghost" style={{ padding: "9px 14px", fontSize: 12 }} onClick={loadActivityLog}>Refresh</button>
                        </div>
                        <p style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }}>Shows who did what - Edit / Delete / Hide / Block / Coins / Cashback. Total: {activityLog.filter(a => !activitySearch.trim() || `${a.admin_email} ${a.action} ${a.target} ${a.details}`.toLowerCase().includes(activitySearch.toLowerCase())).length} records</p>
                        <div style={{ maxHeight: 380, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                          {activityLog.filter(a => !activitySearch.trim() || `${a.admin_email} ${a.action} ${a.target} ${a.details}`.toLowerCase().includes(activitySearch.toLowerCase())).map((a, i) => (
                            <div key={a.id || i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, background: "#fff" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                                <b style={{ fontSize: 13, color: a.action.includes("DELETE") || a.action.includes("BAN") || a.action.includes("BLOCK") ? "#dc2626" : a.action.includes("ADD") || a.action.includes("APPROVE") ? "#16a34a" : "#4338ca" }}>{a.action}</b>
                                <span style={{ fontSize: 11, color: "#94a3b8" }}>{a.created_at ? new Date(a.created_at).toLocaleString("en-IN") : "-"}</span>
                              </div>
                              <div style={{ fontSize: 12, color: "#334155", marginTop: 4 }}>By: <b>{a.admin_email}</b> • Target: <b>{a.target}</b></div>
                              {a.details && <div style={{ fontSize: 12, color: "#64748b", marginTop: 3, lineHeight: 1.5 }}>{a.details}</div>}
                            </div>
                          ))}
                          {activityLog.length === 0 && <p style={{ fontSize: 13, color: "#94a3b8", textAlign: "center", padding: 20 }}>No activity yet. Do any admin action and it will appear here.</p>}
                        </div>
                      </div>
                    )}

                    {isSuperAdmin && adminTab === "users" && (
                      <div style={{ background: "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1px solid #fcd34d", borderRadius: 12, padding: 12, marginBottom: 12 }}>
                        <b style={{ fontSize: 13, color: "#92400e" }}>Super Admin Coin Control</b>
                        <p style={{ fontSize: 12, color: "#78350f", marginTop: 3 }}>Click Manage Coins on any user to Add / Remove / Set / Reset coins with reason. Every change is saved in Coin History.</p>
                        <button className="bz-ghost" style={{ marginTop: 8, padding: "8px 12px", fontSize: 12, background: "#fff" }} onClick={exportUsersCSV}>📥 Export Users CSV</button>
                      </div>
                    )}

                    {/* === PRODUCTS TAB - 16 Categories + Search + Sort + Bulk === */}
                    {adminTab === "products" && canSee("products") && (
                      <div>
                        <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Add New Product</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                          <input className="bz-input" value={newProd.title} onChange={e => setNewProd({ ...newProd, title: e.target.value })} placeholder="Product title" />
                          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
                            <input className="bz-input" style={{ flex: 1, minWidth: 110 }} value={newProd.price} onChange={e => setNewProd({ ...newProd, price: e.target.value })} placeholder="Price Rs." type="number" />
                            <input className="bz-input" style={{ flex: 1, minWidth: 110 }} value={newProd.mrp} onChange={e => setNewProd({ ...newProd, mrp: e.target.value })} placeholder="MRP Rs." type="number" />
                            <select className="bz-select" value={newProd.category} onChange={e => setNewProd({ ...newProd, category: e.target.value })} style={{ flex: 1, minWidth: 140 }}>
                              {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                          </div>
                          <input className="bz-input" value={newProd.image} onChange={e => setNewProd({ ...newProd, image: e.target.value })} placeholder="Image URL" />
                          <input className="bz-input" value={newProd.affiliate_url} onChange={e => setNewProd({ ...newProd, affiliate_url: e.target.value })} placeholder="Affiliate link" />
                          <button className="bz-primary" onClick={addProduct}>+ ADD PRODUCT</button>
                        </div>

                        <div style={{ display: "flex", gap: 8, margin: "20px 0 10px", flexWrap: "wrap" }}>
                          <input className="bz-input" style={{ flex: 1, minWidth: 160 }} value={adminProductSearch} onChange={e => setAdminProductSearch(e.target.value)} placeholder="Search products by title / category..." />
                          <select className="bz-select" value={adminProductSort} onChange={e => setAdminProductSort(e.target.value)}>
                            <option value="newest">Sort: Newest</option>
                            <option value="oldest">Sort: Oldest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name">Name: A to Z</option>
                          </select>
                        </div>

                        {selectedProducts.length > 0 && (
                          <div style={{ background: "linear-gradient(135deg,#eef2ff,#f5f3ff)", border: "1px solid #c7d2fe", borderRadius: 12, padding: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                            <b style={{ fontSize: 13, color: "#4338ca" }}>{selectedProducts.length} Selected</b>
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                              {!showHiddenTab && <button style={{ background: "#fef3c7", color: "#92400e", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }} onClick={bulkHideProducts}>Bulk Hide</button>}
                              {showHiddenTab && <button style={{ background: "#dcfce7", color: "#16a34a", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }} onClick={bulkShowProducts}>Bulk Show</button>}
                              <button style={{ background: "#fee2e2", color: "#dc2626", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }} onClick={bulkDeleteProducts}>Bulk Delete</button>
                              <button style={{ background: "#f1f5f9", color: "#334155", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }} onClick={() => setSelectedProducts([])}>Clear</button>
                            </div>
                          </div>
                        )}

                        <div style={{ display: "flex", gap: 8, margin: "0 0 12px", flexWrap: "wrap" }}>
                          <button onClick={() => { setShowHiddenTab(false); setSelectedProducts([]); }} style={{ background: showHiddenTab ? "#f1f5f9" : "#4f46e5", color: showHiddenTab ? "#333" : "#fff", padding: "8px 14px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Active ({products.length})</button>
                          <button onClick={() => { setShowHiddenTab(true); setSelectedProducts([]); loadHiddenProducts(); }} style={{ background: showHiddenTab ? "#f59e0b" : "#f1f5f9", color: showHiddenTab ? "#fff" : "#333", padding: "8px 14px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Hidden ({hiddenProducts.length})</button>
                          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 800, background: "#f1f5f9", padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>
                            <input type="checkbox" checked={selectedProducts.length > 0 && selectedProducts.length === getFilteredAdminProducts(showHiddenTab ? hiddenProducts : products).length && getFilteredAdminProducts(showHiddenTab ? hiddenProducts : products).length > 0} onChange={(e) => { if (e.target.checked) setSelectedProducts(getFilteredAdminProducts(showHiddenTab ? hiddenProducts : products).map(p => p.id)); else setSelectedProducts([]); }} /> Select All
                          </label>
                        </div>
                        <div style={{ maxHeight: 340, overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: 12 }}>
                          {getFilteredAdminProducts(showHiddenTab ? hiddenProducts : products).map(p => (
                            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between", padding: "10px 12px", borderBottom: "1px solid #f1f5f9", flexWrap: "wrap", background: selectedProducts.includes(p.id) ? "#eef2ff" : "#fff" }}>
                              <input type="checkbox" checked={selectedProducts.includes(p.id)} onChange={() => toggleSelectProduct(p.id)} style={{ width: 18, height: 18, cursor: "pointer" }} />
                              <img src={p.image} alt={p.title} style={{ width: 38, height: 38, objectFit: "cover", borderRadius: 8 }} />
                              <span style={{ fontSize: 13, fontWeight: 700, flex: 1, minWidth: 100 }}>{p.title} — <b>₹{p.price}</b> <span style={{ fontSize: 11, color: "#7c3aed", background: "#eef2ff", padding: "2px 6px", borderRadius: 999 }}>{p.category}</span></span>
                              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                <button onClick={() => openEditProduct(p)} style={{ background: "#e0e7ff", color: "#4338ca", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Edit</button>
                                {showHiddenTab ? (
                                  <button onClick={() => showProduct(p)} style={{ background: "#dcfce7", color: "#16a34a", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Show</button>
                                ) : (
                                  <button onClick={() => hideProduct(p.id)} style={{ background: "#fef3c7", color: "#d97706", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Hide</button>
                                )}
                                <button onClick={() => deleteProduct(p)} style={{ background: "#fee2e2", color: "#dc2626", padding: "7px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Delete</button>
                              </div>
                            </div>
                          ))}
                          {getFilteredAdminProducts(showHiddenTab ? hiddenProducts : products).length === 0 && <p style={{ fontSize: 13, color: "#94a3b8", textAlign: "center", padding: 20 }}>No products found for this search.</p>}
                        </div>
                      </div>
                    )}

                    {/* === USERS TAB === */}
                    {adminTab === "users" && canSee("users") && (
                      <div>
                        <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                          <input className="bz-input" style={{ flex: 1, minWidth: 160 }} value={userSearch} onChange={e => setUserSearch(e.target.value)} placeholder="User search by email..." />
                          <select className="bz-select" value={userSort} onChange={e => setUserSort(e.target.value)}>
                            <option value="newest">Sort: Newest</option>
                            <option value="oldest">Sort: Oldest</option>
                            <option value="coins-high">Coins: High to Low</option>
                            <option value="coins-low">Coins: Low to High</option>
                            <option value="name">Email: A to Z</option>
                          </select>
                          <button className="bz-ghost" style={{ padding: "9px 12px", fontSize: 12 }} onClick={exportUsersCSV}>📥 Export</button>
                        </div>
                        {getFilteredUsers().map(u => (
                          <div key={u.id} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, marginBottom: 8 }}>
                            <div style={{ fontSize: 13, fontWeight: 800 }}>{u.email} {u.is_admin ? "👑 ADMIN" : ""} {u.is_blocked ? "BLOCKED" : ""} {u.email === user?.email ? " (YOU)" : ""}</div>
                            <div style={{ fontSize: 12, color: "#64748b" }}>Coins: {u.coins || 0} | Wallet: ₹{u.wallet_balance || 0} | Logins: {u.login_count || 0} | Dashboard: {u.dashboard_enabled === false ? "OFF" : "ON"} | Last Login: {u.last_login_at ? new Date(u.last_login_at).toLocaleString("en-IN") : "Never"} | Joined: {new Date(u.created_at).toLocaleDateString("en-IN")}</div>
                            {u.is_blocked && (
                              <div style={{ fontSize: 11.5, color: "#dc2626", marginTop: 4, background: "#fef2f2", padding: "5px 8px", borderRadius: 6, borderLeft: "3px solid #dc2626" }}>
                                {u.ban_reason && <span><b>Reason:</b> {u.ban_reason} </span>}
                                {u.banned_until && <span> • Until: {new Date(u.banned_until).toLocaleString("en-IN")}</span>}
                                {u.blocked_by === "super_admin" && <div style={{ marginTop: 3, fontWeight: 800 }}>Locked by Super Admin — Only Super Admin can Unblock</div>}
                              </div>
                            )}
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                              {u.is_blocked ? (
                                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                                  <span style={{ background: "#fee2e2", color: "#dc2626", padding: "5px 8px", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>INACTIVE</span>
                                  {canUnblockUser(u) ? (
                                    isSuperAdmin ? (
                                      <button onClick={() => unbanUser(u)} style={{ background: "#dcfce7", color: "#16a34a", padding: "7px 10px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Unblock</button>
                                    ) : (
                                      <button onClick={() => toggleBlock(u)} style={{ background: "#fef3c7", color: "#92400e", padding: "7px 10px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Send Unblock Request</button>
                                    )
                                  ) : (
                                    <span style={{ background: "#f1f5f9", color: "#64748b", padding: "7px 10px", borderRadius: 8, fontWeight: 800, fontSize: 11 }}>Only Super Admin can Unblock</span>
                                  )}
                                </div>
                              ) : (
                                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                  <button onClick={() => { if (isSuperAdmin) setBanTarget(u); else toggleBlock(u); }} style={{ background: "#fef3c7", color: "#d97706", padding: "7px 10px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>{isSuperAdmin ? "Block" : "Block Request"}</button>
                                  <button onClick={() => deleteUserProfile(u)} style={{ background: "#fee2e2", color: "#dc2626", padding: "7px 10px", borderRadius: 8, fontWeight: 800, fontSize: 12 }}>Delete</button>
                                </div>
                              )}
                              <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11 }} onClick={() => addCoinsToUser(u, 50)}>+50 Coins</button>
                              <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11 }} onClick={() => addCoinsToUser(u, -50)}>-50 Coins</button>
                              <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11 }} onClick={() => makeAdmin(u.email, !u.is_admin)}>{u.is_admin ? "Remove Admin" : "Make Admin"}</button>
                              {isSuperAdmin && (
                                <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11, background: "#fef3c7", borderColor: "#fcd34d", color: "#92400e" }} onClick={() => { setCoinAdjustTarget(u); setCoinAdjustAmount(""); setCoinAdjustReason(""); setCoinAdjustMode("add"); }}>Manage Coins</button>
                              )}
                              <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11, background: u.dashboard_enabled === false ? "#fee2e2" : "#dcfce7", color: u.dashboard_enabled === false ? "#dc2626" : "#16a34a" }} onClick={() => toggleUserDashboard(u, u.dashboard_enabled === false)}>{u.dashboard_enabled === false ? "Enable Dashboard" : "Disable Dashboard"}</button>
                              <button className="bz-ghost" style={{ padding: "6px 10px", fontSize: 11 }} onClick={() => { setCoinHistorySearch(u.email); setAdminTab("coins"); loadAdminCoinHistory(); }}>View Coin History</button>
                            </div>
                          </div>
                        ))}
                        {getFilteredUsers().length === 0 && <p style={{ fontSize: 13, color: "#64748b" }}>No users found.</p>}
                      </div>
                    )}

                    {/* === SLIDERS TAB === */}
                    {adminTab === "sliders" && canSee("sliders") && (
                      <div>
                        <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Add New Slider</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                          <input className="bz-input" value={newSlide.title} onChange={e => setNewSlide({ ...newSlide, title: e.target.value })} placeholder="Slider Title" />
                          <input className="bz-input" value={newSlide.sub} onChange={e => setNewSlide({ ...newSlide, sub: e.target.value })} placeholder="Subtitle" />
                          <div style={{ display: "flex", gap: 9 }}>
                            <input className="bz-input" value={newSlide.emoji} onChange={e => setNewSlide({ ...newSlide, emoji: e.target.value })} placeholder="Emoji" />
                            <input className="bz-input" value={newSlide.cta} onChange={e => setNewSlide({ ...newSlide, cta: e.target.value })} placeholder="Button text" />
                          </div>
                          <select className="bz-select" value={newSlide.bg} onChange={e => setNewSlide({ ...newSlide, bg: e.target.value })}>
                            <option value="linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)">Purple Pink</option>
                            <option value="linear-gradient(135deg,#0ea5e9 0%,#6366f1 50%,#a855f7 100%)">Blue Purple</option>
                            <option value="linear-gradient(135deg,#f97316 0%,#fb7185 50%,#ec4899 100%)">Orange Pink</option>
                            <option value="linear-gradient(135deg,#16a34a 0%,#059669 50%,#0d9488 100%)">Green</option>
                            <option value="linear-gradient(135deg,#dc2626 0%,#ea580c 50%,#f59e0b 100%)">Red Orange</option>
                          </select>
                          <button className="bz-primary" onClick={addSlider}>+ ADD SLIDER</button>
                        </div>
                        <div style={{ maxHeight: 220, overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: 12, marginTop: 10 }}>
                          {slides.map(s => (
                            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between", padding: "10px 12px", borderBottom: "1px solid #f1f5f9" }}>
                              <span style={{ fontSize: 18 }}>{s.emoji}</span>
                              <span style={{ fontSize: 13, fontWeight: 700, flex: 1 }}>{s.title}</span>
                              <button style={{ background: "#fee2e2", color: "#dc2626", padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 800 }} onClick={() => deleteSlider(s.id)}>Delete</button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* === LOGINS TAB === */}
                    {adminTab === "logins" && canSee("logins") && (
                      <div>
                        <div style={{ background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 12, padding: 12, marginBottom: 12 }}>
                          <div style={{ fontSize: 13, fontWeight: 800 }}>{user?.email}</div>
                          <div style={{ fontSize: 12, color: "#475569", marginTop: 4 }}>{isSuperAdmin ? "SUPER ADMIN" : adminRole === "full_admin" ? "FULL ADMIN" : "LIMITED ADMIN"} • Coins: {coins} • Wallet: ₹{walletBalance} • Logged in</div>
                        </div>
                        <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                          <input className="bz-input" style={{ flex: 1, minWidth: 160 }} value={loginSearch} onChange={e => setLoginSearch(e.target.value)} placeholder="Search by email..." />
                          <select className="bz-select" value={loginFilter} onChange={e => setLoginFilter(e.target.value)}>
                            <option value="all">All Users</option>
                            <option value="admin">Admin Only</option>
                            <option value="blocked">Blocked Only</option>
                            <option value="today">Today Login</option>
                          </select>
                          <button className="bz-ghost" style={{ padding: "9px 14px", fontSize: 12 }} onClick={() => { loadAllUsers(); loadLoginHistory(); }}>Refresh</button>
                        </div>
                        <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Users Status</h4>
                        <div style={{ maxHeight: 260, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                          {allUsers.filter(u => {
                            if (loginSearch && !u.email.toLowerCase().includes(loginSearch.toLowerCase())) return false;
                            if (loginFilter === "admin" && !u.is_admin) return false;
                            if (loginFilter === "blocked" && !u.is_blocked) return false;
                            if (loginFilter === "today" && (!u.last_login_at || new Date(u.last_login_at).toDateString() !== new Date().toDateString())) return false;
                            return true;
                          }).map(u => (
                            <div key={u.id} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, background: u.email === user?.email ? "#f5f3ff" : "#fff" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                                <b style={{ fontSize: 13 }}>{u.email} {u.email === user?.email ? "(YOU)" : ""}</b>
                                <span style={{ fontSize: 11, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: u.is_blocked ? "#fee2e2" : "#dcfce7", color: u.is_blocked ? "#dc2626" : "#16a34a" }}>{u.is_blocked ? "BLOCKED" : "ACTIVE"}</span>
                              </div>
                              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4, lineHeight: 1.6 }}>
                                {u.is_admin ? "ADMIN • " : "User • "} Coins: {u.coins || 0} • Wallet: ₹{u.wallet_balance || 0} • Logins: {u.login_count || 0}<br />
                                Last Login: {u.last_login_at ? new Date(u.last_login_at).toLocaleString("en-IN") : "Never"}<br />
                                Joined: {u.created_at ? new Date(u.created_at).toLocaleString("en-IN") : "-"}
                              </div>
                            </div>
                          ))}
                        </div>
                        <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Recent Logins ({loginHistory.length})</h4>
                        <div style={{ maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                          {loginHistory.filter(h => !loginSearch || (h.email || "").toLowerCase().includes(loginSearch.toLowerCase())).slice(0, 50).map((h, i) => (
                            <div key={h.id || i} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "8px 10px", background: "#f8fafc", borderRadius: 8, fontSize: 12 }}>
                              <span style={{ fontWeight: 700 }}>{h.email}</span>
                              <span style={{ color: "#64748b" }}>{h.created_at ? new Date(h.created_at).toLocaleString("en-IN") : "-"}</span>
                            </div>
                          ))}
                          {loginHistory.length === 0 && <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", padding: 16 }}>No login history yet.</p>}
                        </div>
                      </div>
                    )}

                    {/* === CLICKS TAB === */}
                    {adminTab === "clicks" && canSee("clicks") && (
                      <div>
                        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                          {[{ key: "daily", label: "Daily" }, { key: "weekly", label: "Weekly" }, { key: "monthly", label: "Monthly" }, { key: "yearly", label: "Yearly" }].map(f => (
                            <button key={f.key} onClick={() => setClickFilter(f.key)} style={{ flex: 1, minWidth: 80, padding: "9px", borderRadius: 9, background: clickFilter === f.key ? "#7c3aed" : "#f1f5f9", color: clickFilter === f.key ? "#fff" : "#333", fontWeight: 800, fontSize: 12 }}>{f.label}</button>
                          ))}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                          <div style={{ background: "linear-gradient(135deg,#eef2ff,#f5f3ff)", border: "1px solid #c7d2fe", borderRadius: 14, padding: 14 }}>
                            <div style={{ fontSize: 11, color: "#64748b", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1 }}>{clickFilter} Clicks</div>
                            <div style={{ fontSize: 26, fontWeight: 900, color: "#7c3aed", marginTop: 4 }}>{clicks.filter(c => isInPeriod(c.created_at, clickFilter)).length}</div>
                          </div>
                          <div style={{ background: "linear-gradient(135deg,#fef3c7,#ffedd5)", border: "1px solid #fcd34d", borderRadius: 14, padding: 14 }}>
                            <div style={{ fontSize: 11, color: "#92400e", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1 }}>All Time</div>
                            <div style={{ fontSize: 26, fontWeight: 900, color: "#ea580c", marginTop: 4 }}>{clicks.length}</div>
                          </div>
                        </div>
                        <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10, color: "#334155" }}>User-wise ({getUserWiseClicks(clickFilter).length})</h4>
                        {getUserWiseClicks(clickFilter).length === 0 ? (
                          <div style={{ textAlign: "center", padding: 40, background: "#f8fafc", borderRadius: 12 }}>
                            <div style={{ fontSize: 40, marginBottom: 8 }}>📭</div>
                            <p style={{ fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>No clicks in this period</p>
                          </div>
                        ) : (
                          <div style={{ maxHeight: 340, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                            {getUserWiseClicks(clickFilter).map((u, idx) => (
                              <div key={u.email} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, background: "#fff" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: idx < 3 ? "linear-gradient(135deg,#fbbf24,#ea580c)" : "linear-gradient(135deg,#6366f1,#a855f7)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>{idx + 1}</div>
                                    <b style={{ fontSize: 13 }}>{u.email}</b>
                                  </div>
                                  <span style={{ background: "linear-gradient(135deg,#16a34a,#15803d)", color: "#fff", padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>{u.count} clicks</span>
                                </div>
                                <div style={{ fontSize: 11.5, color: "#64748b" }}>
                                  {Object.entries(u.products).map(([p, c], i, arr) => (<span key={p}><b style={{ color: "#334155" }}>{p}</b> ({c}x){i < arr.length - 1 ? " • " : ""}</span>))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                          <button className="bz-ghost" style={{ flex: 1, fontSize: 12 }} onClick={exportClicksCSV}>📥 Export Clicks</button>
                          <button className="bz-ghost" style={{ flex: 1, fontSize: 12 }} onClick={loadClicks}>Refresh</button>
                        </div>
                      </div>
                    )}

// ===== 1. ADMIN - SIRF RECOMMEND KAREGA =====
const handleAdminRecommend = async (req, recommend) => {
  if (!confirm(`Super Admin ko ye bheju ki is request ko ${recommend === "accept" ? "ACCEPT" : "REJECT"} karna chahiye?`)) return;
  try {
    const { error } = await supabase.from("approvals").update({ admin_recommendation: recommend, admin_by: user?.email, admin_note: recommend === "accept" ? "Admin ne Accept karne ko bola hai" : "Admin ne Reject karne ko bola hai", status: "pending" }).eq("id", req.id);
    if (error) throw error;
    try { await supabase.from("notifications").insert([{ user_id: req.target_id, email: req.requested_by, title: "Admin Recommendation - Redeem", message: `Admin (${user?.email}) ne aapki ₹${req.amount} Redeem ko ${recommend === "accept" ? "ACCEPT" : "REJECT"} karne ko bola hai. Final Super Admin lega.`, type: "redeem_admin_recommend", is_read: false }]); } catch(e){}
    notify(`✅ Recommendation Super Admin ko bhej di!`);
    loadApprovals(); loadAllUsers();
  } catch(e) { notify("Error: " + e.message, "error"); }
};

// ===== 2. SUPER ADMIN - FINAL DECISION - EK HI FUNCTION =====
const handleSuperAdminFinal = async (req, action, utr = "") => {
  if (action === "approve" && !utr) return notify("UTR daalo pehle!", "error");
  if (!confirm(action === "approve" ? `₹${req.amount} Pay karke Approve karna hai? UTR: ${utr}` : `Final Reject karna hai? Coins wapas jayenge.`)) return;
  try {
    if (action === "approve") {
      await supabase.from("approvals").update({ status: "approved", screenshot_url: utr }).eq("id", req.id);
      const { data: prof } = await supabase.from("profiles").select("wallet_balance").eq("id", req.target_id).single();
      await supabase.from("profiles").update({ wallet_balance: (prof?.wallet_balance || 0) + Number(req.amount) }).eq("id", req.target_id);
      await supabase.from("coin_history").insert([{ user_id: req.target_id, email: req.requested_by, type: "redeem_paid", coins_change: 0, amount: Number(req.amount), note: `Redeem Paid ✅ UTR: ${utr} | Admin Recommendation: ${req.admin_recommendation || "none"}` }]);
      try { await supabase.from("notifications").insert([{ user_id: req.target_id, email: req.requested_by, title: "Payment Successfully Sent! ✅", message: `Aapke ₹${req.amount} bhej diye gaye hai. UTR No: ${utr}. Wallet check karo!`, type: "redeem_paid", is_read: false }]); } catch(e){}
      notify("✅ Payment Done + UTR Save ho gaya!");
    } else {
      let refundCoins = Math.round(Number(req.amount) * 20);
      try {
        const { data: hist } = await supabase.from("coin_history").select("*").eq("user_id", req.target_id).eq("type", "redeem").order("created_at", { ascending: false }).limit(5);
        const match = (hist || []).find(h => Number(h.amount) === Number(req.amount));
        if (match) refundCoins = Math.abs(match.coins_change);
        else if (hist && hist[0]) refundCoins = Math.abs(hist[0].coins_change);
      } catch(e){}
      await supabase.from("approvals").update({ status: "rejected" }).eq("id", req.id);
      const { data: prof } = await supabase.from("profiles").select("coins").eq("id", req.target_id).single();
      if (prof) {
        await supabase.from("profiles").update({ coins: (prof.coins || 0) + refundCoins }).eq("id", req.target_id);
        await supabase.from("coin_history").insert([{ user_id: req.target_id, email: req.requested_by, type: "refund", coins_change: refundCoins, amount: 0, note: `Redeem Rejected by Super Admin - ${refundCoins} Coins Refunded ✅` }]);
      }
      notify(`❌ Rejected + ${refundCoins} Coins Refund ho gaye!`);
    }
    loadApprovals(); loadAllUsers(); if (typeof loadAdminCoinHistory === "function") loadAdminCoinHistory();
  } catch(e) { notify("Error: " + e.message, "error"); }
};
{/* === APPROVALS TAB - PROFESSIONAL PAYMENT FLOW - ADMIN RECOMMEND + SUPER ADMIN FINAL === */}
{adminTab === "approvals" && canSee("approvals") && (
  <div>
    {approvals.length === 0 ? (
      <div style={{ padding: 30, textAlign: "center", background: "#fff", borderRadius: 16, border: "1px dashed #e2e8f0" }}>
        <div style={{ fontSize: 32 }}>🎉</div>
        <p style={{ fontWeight: 800, marginTop: 8 }}>No pending requests!</p>
        <p style={{ fontSize: 12, color: "#94a3b8" }}>Sab clear hai, koi Redeem pending nahi hai.</p>
      </div>
    ) : approvals.map(req => {
      const isRedeem = req.type === "cashback" && !req.screenshot_url && !req.order_id;
      const redeemCoins = isRedeem ? Math.round(Number(req.amount) * 20) : 0;
      return (
      <div key={req.id} style={{ background: "#fff", border: isRedeem ? "1.5px solid #fdba74" : "1px solid #e2e8f0", borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 22 }}>{isRedeem ? "💰" : req.type === "cashback" ? "🛒" : "📋"}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900 }}>{isRedeem ? "REDEEM REQUEST" : req.type.toUpperCase() + " REQUEST"}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>ID: {String(req.id).slice(0, 8)} • {req.created_at ? new Date(req.created_at).toLocaleString("en-IN") : ""}</div>
            </div>
          </div>
          <span style={{ background: "#fef3c7", color: "#92400e", fontSize: 11, fontWeight: 900, padding: "5px 10px", borderRadius: 20 }}>⏳ PENDING</span>
        </div>

        {isRedeem && req.admin_recommendation && (
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: req.admin_recommendation === "accept" ? "#f0fdf4" : "#fef2f2", border: req.admin_recommendation === "accept" ? "1px solid #bbf7d0" : "1px solid #fecaca", fontSize: 12 }}>
            📩 <b>Admin Recommendation:</b> {req.admin_recommendation === "accept" ? "👍 Accept karne ko bola hai" : "👎 Reject karne ko bola hai"}
            <span style={{ color: "#64748b" }}> — by {req.admin_by || "Admin"}</span>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>{req.admin_note || ""}</div>
          </div>
        )}
        {isRedeem && !req.admin_recommendation && !isSuperAdmin && (
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#fffbeb", border: "1px solid #fde68a", fontSize: 12, color: "#92400e" }}>💡 Aap Admin ho — Aap sirf Recommend kar sakte ho, Final Decision Super Admin lega.</div>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <div style={{ flex: 1, background: "#f8fafc", borderRadius: 12, padding: 12 }}>
            <div style={{ fontSize: 11, color: "#64748b", fontWeight: 700 }}>USER</div>
            <div style={{ fontSize: 13, fontWeight: 800, wordBreak: "break-all" }}>{req.requested_by}</div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>Target: {req.target_email}</div>
          </div>
          <div style={{ width: 130, background: "#111827", borderRadius: 12, padding: 12, textAlign: "center", color: "#fff" }}>
            <div style={{ fontSize: 11, opacity: 0.7 }}>PAY AMOUNT</div>
            <div style={{ fontSize: 20, fontWeight: 900 }}>₹{req.amount}</div>
            {isRedeem && <div style={{ fontSize: 10, color: "#fbbf24", fontWeight: 700 }}>{redeemCoins} Coins → ₹{req.amount}</div>}
          </div>
        </div>

        {req.type === 'cashback' && req.screenshot_url && !isRedeem && (
          <div style={{ marginTop: 10 }}>
            <a href={req.screenshot_url} target="_blank" rel="noopener noreferrer" style={{ background: "#e0e7ff", color: "#4338ca", padding: "8px 12px", borderRadius: 8, fontWeight: 800, fontSize: 12, display: "inline-block" }}>📸 View Order Screenshot</a>
          </div>
        )}

        {/* ===== NORMAL ADMIN - SIRF RECOMMEND ===== */}
        {isRedeem && !isSuperAdmin && (
          <div id={`btns-${req.id}`} style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: req.admin_recommendation === "accept" ? "#16a34a" : "#dcfce7", color: req.admin_recommendation === "accept" ? "#fff" : "#166534", fontWeight: 900, fontSize: 13, cursor: "pointer" }}
              onClick={() => handleAdminRecommend(req, "accept")}>
              {req.admin_recommendation === "accept" ? "✅ Recommended Accept ✓" : "👍 Recommend Accept"}
            </button>
            <button style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: req.admin_recommendation === "reject" ? "#dc2626" : "#fee2e2", color: req.admin_recommendation === "reject" ? "#fff" : "#dc2626", fontWeight: 900, fontSize: 13, cursor: "pointer" }}
              onClick={() => handleAdminRecommend(req, "reject")}>
              {req.admin_recommendation === "reject" ? "❌ Recommended Reject ✓" : "👎 Recommend Reject"}
            </button>
          </div>
        )}

        {/* ===== SUPER ADMIN - FINAL - BADLAV 1 PEHLE SE LAGA HUA HAI ✅ ===== */}
        {isRedeem && isSuperAdmin && (
          <div id={`btns-${req.id}`} style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button
              style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: "#16a34a", color: "#fff", fontWeight: 900, fontSize: 13, cursor: "pointer" }}
              onClick={() => {
                const box = document.getElementById(`paybox-${req.id}`);
                const btns = document.getElementById(`btns-${req.id}`);
                if (box) box.style.display = "block";
                if (btns) btns.style.display = "none";
              }}
            >✅ FINAL ACCEPT & PAY</button>
            <button
              style={{ padding: "12px 16px", borderRadius: 10, border: "none", background: "#fee2e2", color: "#dc2626", fontWeight: 900, fontSize: 13, cursor: "pointer" }}
              onClick={() => handleSuperAdminFinal(req, "reject")}
            >❌ Final Reject + Refund</button>
          </div>
        )}

        {/* ===== ORDER CASHBACK - PURANA WALA ===== */}
        {!isRedeem && (
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: "#16a34a", color: "#fff", fontWeight: 900, fontSize: 13, cursor: "pointer" }} onClick={() => approveRequest(req)}>Approve</button>
            <button style={{ padding: "12px 16px", borderRadius: 10, border: "none", background: "#fee2e2", color: "#dc2626", fontWeight: 900, fontSize: 13, cursor: "pointer" }} onClick={async () => { if (!confirm("Reject karna hai?")) return; await supabase.from("approvals").update({ status: "rejected" }).eq("id", req.id); notify("Rejected!"); loadApprovals(); }}>❌ Reject</button>
          </div>
        )}

        {/* ===== PAYBOX - BADLAV 2 PEHLE SE LAGA HUA HAI ✅ ===== */}
        {isRedeem && isSuperAdmin && (
          <div id={`paybox-${req.id}`} style={{ display: "none", marginTop: 12, background: "#fff7ed", border: "1.5px solid #fdba74", borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: "#9a3412" }}>💳 PAYMENT CONFIRM KARO — FINAL STEP</div>
            <div style={{ fontSize: 12, color: "#334155", marginTop: 6, lineHeight: 1.6 }}>
              <b>1.</b> Pehle PhonePe / GPay se <b>{req.requested_by}</b> ko <b>₹{req.amount}</b> bhejo.<br/>
              <b>2.</b> Fir neeche us payment ka <b>UTR / Transaction ID</b> daalo.
              {req.admin_recommendation && <><br/><b>3.</b> Admin ne bola hai: <b>{req.admin_recommendation === "accept" ? "👍 Accept karo" : "👎 Reject karo"}</b> — Final decision aapka hai.</>}
            </div>
            <input id={`utr-${req.id}`} placeholder="UTR daalo — Ex: 402938475612" autoComplete="off" style={{ width: "100%", padding: "12px", borderRadius: 10, border: "1.5px solid #e2e8f0", outline: "none", fontSize: 14, fontWeight: 700, marginTop: 10, background: "#fff", color: "#111" }} />
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>12-digit UTR PhonePe / GPay ke History me milta hai.</div>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button
                style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: "#16a34a", color: "#fff", fontWeight: 900, fontSize: 13, cursor: "pointer" }}
                onClick={() => {
                  const proof = document.getElementById(`utr-${req.id}`)?.value?.trim() || "";
                  if (!proof) return notify("Pehle UTR daalo!", "error");
                  if (proof.length < 6) return notify("Sahi UTR daalo, bahut chhota hai!", "error");
                  handleSuperAdminFinal(req, "approve", proof);
                }}
              >✅ PAYMENT DONE</button>
              <button style={{ padding: "12px 14px", borderRadius: 10, border: "none", background: "#f1f5f9", fontWeight: 800, cursor: "pointer" }}
                onClick={() => { const box = document.getElementById(`paybox-${req.id}`); const btns = document.getElementById(`btns-${req.id}`); if (box) box.style.display = "none"; if (btns) btns.style.display = "flex"; }}>Cancel</button>
            </div>
          </div>
        )}

        {!isSuperAdmin && isRedeem && <div style={{ fontSize: 12, color: "#f59e0b", marginTop: 10, fontWeight: 700 }}>⏳ Waiting for Super Admin Final Decision...</div>}
        {isSuperAdmin && isRedeem && <div style={{ fontSize: 12, color: "#16a34a", marginTop: 10, fontWeight: 700 }}>👑 Aap Super Admin ho — Final Decision aapka hai.</div>}
      </div>
      );
    })}
  </div>
)}
                                    {/* === SETTINGS TAB === */}
                    {adminTab === "settings" && isSuperAdmin && (
                      <div>
                        <div style={{ background: "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1px solid #fcd34d", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                          <h4 style={{ fontSize: 14, fontWeight: 800, color: "#92400e", marginBottom: 8 }}>Site Announcement</h4>
                          <p style={{ fontSize: 11.5, color: "#78350f", marginBottom: 8 }}>This message will show as a banner on top for all users. Leave empty to hide banner.</p>
                          <input className="bz-input" value={newAnnouncement} onChange={e => setNewAnnouncement(e.target.value)} placeholder="e.g. Big Sale Live — Today Only!" style={{ marginBottom: 8 }} />
                          <div style={{ display: "flex", gap: 8 }}>
                            <button className="bz-primary" style={{ flex: 1, padding: "10px", fontSize: 12 }} onClick={saveAnnouncement}>Save Announcement</button>
                            <button className="bz-ghost" style={{ padding: "10px 16px", fontSize: 12 }} onClick={() => { setNewAnnouncement(""); setAnnouncement(""); localStorage.removeItem("bazaru_announcement"); notify("Announcement removed", "error"); }}>Clear</button>
                          </div>
                        </div>

                        <div style={{ background: "linear-gradient(135deg,#eef2ff,#f5f3ff)", border: "1px solid #c7d2fe", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                          <h4 style={{ fontSize: 14, fontWeight: 800, color: "#4338ca", marginBottom: 4 }}>User Dashboard Control</h4>
                          <p style={{ fontSize: 11.5, color: "#4338ca", marginBottom: 10 }}>Control what users see in their Dashboard. Changes apply to all users. Individual user Dashboard can be turned ON/OFF from Users Tab.</p>
                          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                            <input type="checkbox" checked={dashboardConfig.enabled} onChange={e => saveDashboardConfig({ ...dashboardConfig, enabled: e.target.checked })} /> Enable User Dashboard for all users
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                            <input type="checkbox" checked={dashboardConfig.showWallet} onChange={e => saveDashboardConfig({ ...dashboardConfig, showWallet: e.target.checked })} /> Show Wallet Balance in Dashboard
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                            <input type="checkbox" checked={dashboardConfig.showCoinHistory} onChange={e => saveDashboardConfig({ ...dashboardConfig, showCoinHistory: e.target.checked })} /> Show Coin History in Dashboard
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                            <input type="checkbox" checked={dashboardConfig.showCashback} onChange={e => saveDashboardConfig({ ...dashboardConfig, showCashback: e.target.checked })} /> Show Cashback History in Dashboard
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                            <input type="checkbox" checked={dashboardConfig.showLevel} onChange={e => saveDashboardConfig({ ...dashboardConfig, showLevel: e.target.checked })} /> Show Member Level & Progress in Dashboard
                          </label>
                          <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginTop: 8, marginBottom: 4 }}>Welcome Message for Dashboard</label>
                          <input className="bz-input" value={dashboardConfig.welcomeMessage} onChange={e => setDashboardConfig({ ...dashboardConfig, welcomeMessage: e.target.value })} placeholder="Welcome message..." style={{ marginBottom: 8 }} />
                          <button className="bz-primary" style={{ width: "100%", padding: "10px", fontSize: 12 }} onClick={() => saveDashboardConfig(dashboardConfig)}>Save Dashboard Settings</button>
                        </div>

                        <div style={{ background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                          <h4 style={{ fontSize: 14, fontWeight: 800, color: "#4338ca", marginBottom: 4 }}>Admin Permissions</h4>
                          <p style={{ fontSize: 11.5, color: "#4338ca", marginBottom: 10 }}>Give tab-wise access to each admin. Super Admin always has full access.</p>
                          {allUsers.filter(u => u.is_admin && u.email !== ADMIN_EMAIL).length === 0 ? (
                            <p style={{ fontSize: 12, color: "#64748b", padding: 10, textAlign: "center" }}>No other admin yet. First make any user Admin.</p>
                          ) : allUsers.filter(u => u.is_admin && u.email !== ADMIN_EMAIL).map(admin => {
                            const perms = admin.admin_perms ? (typeof admin.admin_perms === "string" ? JSON.parse(admin.admin_perms) : admin.admin_perms) : { products: true, users: true, sliders: true, clicks: true, logins: true, approvals: true };
                            const role = admin.admin_role || "full_admin";
                            return (
                              <div key={admin.id} style={{ background: "#fff", border: "1px solid #c7d2fe", borderRadius: 10, padding: 12, marginBottom: 8 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                                  <b style={{ fontSize: 13, color: "#1e293b" }}>{admin.email}</b>
                                  <select className="bz-select" value={role} onChange={(e) => saveAdminPerms(admin.id, e.target.value, perms)} style={{ fontSize: 11, padding: "5px 8px" }}>
                                    <option value="full_admin">Full Admin</option>
                                    <option value="limited_admin">Limited Admin</option>
                                  </select>
                                </div>
                                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                  {["products", "users", "sliders", "clicks", "logins", "approvals"].map(tab => (
                                    <label key={tab} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 700, background: perms[tab] ? "#dcfce7" : "#f1f5f9", padding: "4px 8px", borderRadius: 6, cursor: role === "full_admin" ? "not-allowed" : "pointer", opacity: role === "full_admin" ? 0.5 : 1 }}>
                                      <input type="checkbox" checked={perms[tab] !== false} disabled={role === "full_admin"} onChange={(e) => { const newPerms = { ...perms, [tab]: e.target.checked }; saveAdminPerms(admin.id, role, newPerms); }} />
                                      {tab}
                                    </label>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 6 }}>
                            <h4 style={{ fontSize: 14, fontWeight: 800, color: "#991b1b" }}>Banned Users ({banList.length})</h4>
                            <button className="bz-ghost" style={{ padding: "6px 12px", fontSize: 11 }} onClick={loadBanList}>Refresh</button>
                          </div>
                          {banList.length === 0 ? (
                            <p style={{ fontSize: 12, color: "#64748b", textAlign: "center", padding: 16 }}>No banned user.</p>
                          ) : (
                            <div style={{ maxHeight: 260, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                              {banList.map(u => (
                                <div key={u.id} style={{ background: "#fff", border: "1px solid #fecaca", borderRadius: 8, padding: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                  <div style={{ flex: 1, minWidth: 120 }}>
                                    <b style={{ fontSize: 12.5, color: "#1e293b" }}>{u.email}</b>
                                    {u.ban_reason && <div style={{ fontSize: 11, color: "#dc2626", marginTop: 2 }}>Reason: {u.ban_reason}</div>}
                                    {u.banned_until && <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>Until: {new Date(u.banned_until).toLocaleString("en-IN")}</div>}
                                    {u.blocked_by === "super_admin" && <div style={{ fontSize: 11, color: "#991b1b", fontWeight: 800, marginTop: 2 }}>Only Super Admin can Unblock</div>}
                                  </div>
                                  {isSuperAdmin ? (
                                    <button onClick={() => unbanUser(u)} style={{ background: "#dcfce7", color: "#16a34a", padding: "6px 12px", borderRadius: 8, fontWeight: 800, fontSize: 11 }}>Unban</button>
                                  ) : (
                                    <span style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>Super Admin Only</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= SUPER ADMIN COIN ADJUST MODAL ================= */}
        {coinAdjustTarget && (
          <div className="bz-modal" onClick={() => setCoinAdjustTarget(null)}>
            <div className="bz-modal-card" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <h2 style={{ fontSize: 19, fontWeight: 800 }}>Manage Coins — Super Admin</h2>
                  <button className="bz-close" style={{ background: "#f1f5f9", color: "#333" }} onClick={() => setCoinAdjustTarget(null)}>✕</button>
                </div>
                <p style={{ fontSize: 12.5, color: "#64748b", marginBottom: 14 }}>User: <b>{coinAdjustTarget.email}</b> • Current Coins: <b style={{ color: "#f59e0b" }}>{coinAdjustTarget.coins || 0}</b></p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <select className="bz-select" value={coinAdjustMode} onChange={e => setCoinAdjustMode(e.target.value)}>
                    <option value="add">Add Coins (+)</option>
                    <option value="remove">Remove Coins (-)</option>
                    <option value="set">Set Coins To Exact Value</option>
                    <option value="reset">Reset Coins To 0</option>
                  </select>
                  {coinAdjustMode !== "reset" && (
                    <input className="bz-input" value={coinAdjustAmount} onChange={e => setCoinAdjustAmount(e.target.value)} placeholder={coinAdjustMode === "set" ? "Enter final coin value, e.g. 200" : "Enter coin amount, e.g. 100"} type="number" />
                  )}
                  <input className="bz-input" value={coinAdjustReason} onChange={e => setCoinAdjustReason(e.target.value)} placeholder="Reason (e.g. Fraud coins, Bonus, Correction)" />
                  <p style={{ fontSize: 11.5, color: "#92400e", background: "#fef3c7", padding: "8px 10px", borderRadius: 8 }}>Every change is saved in Coin History with reason. User can see it in Dashboard.</p>
                  <button className="bz-primary" style={{ width: "100%" }} onClick={adjustCoinsBySuperAdmin}>{coinAdjustMode === "reset" ? "RESET COINS TO 0" : "APPLY COIN CHANGE"}</button>
                  <button className="bz-ghost" style={{ width: "100%" }} onClick={() => setCoinAdjustTarget(null)}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}
{/* ================= USER DASHBOARD MODAL - STYLISH + UTR + REDEEM RECORDS + EDITABLE REDEEM ================= */}
{showDashboard && (
  <div className="bz-modal" onClick={() => setShowDashboard(false)}>
    <style>{`
      @keyframes dashPop { 0% { transform: scale(.92) translateY(20px); opacity: 0; } 100% { transform: scale(1) translateY(0); opacity: 1; } }
      @keyframes dashShine { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
      @keyframes utrGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(22,163,74,.35); } 50% { box-shadow: 0 0 0 6px rgba(22,163,74,0); } }
      .dash-card { animation: dashPop .35s ease both; }
      .dash-utr { animation: utrGlow 2s infinite; }
      .dash-btn-hover { transition: transform .2s, box-shadow .2s !important; }
      .dash-btn-hover:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 8px 18px rgba(0,0,0,.15) !important; }
      .dash-btn-hover:active { transform: scale(.97); }
    `}</style>
    <div className="bz-modal-card dash-card" style={{ maxWidth: 620 }} onClick={e => e.stopPropagation()}>
      <div className="bz-drawer-head" style={{ background: "linear-gradient(90deg,#7c3aed,#db2777,#f59e0b)", backgroundSize: "200% 100%", animation: "dashShine 4s linear infinite" }}>
        <h3>My Dashboard — {user?.name}</h3>
        <button className="bz-close" onClick={() => { try { new Audio("https://cdn.pixabay.com/audio/2022/03/10/audio_2c8c7b3a6b.mp3").play().catch(()=>{}); } catch(e){} setShowDashboard(false); }}>✕</button>
      </div>
      <div style={{ padding: 22 }}>
        <div style={{ background: "linear-gradient(135deg,#eef2ff,#f5f3ff)", border: "1px solid #c7d2fe", borderRadius: 12, padding: 14, marginBottom: 14 }}>
          <p style={{ fontSize: 13, color: "#4338ca", lineHeight: 1.6 }}>{dashboardConfig.welcomeMessage}</p>
          <p style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>{user?.email}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
          <div className="dash-btn-hover" style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 12, textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#92400e" }}>COINS</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#f59e0b" }}>{coins}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Total Earned: {totalEarnedCoins}</div>
          </div>
          {dashboardConfig.showWallet && (
            <div className="dash-btn-hover" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: 12, textAlign: "center" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#166534" }}>WALLET</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#16a34a" }}>₹{walletBalance}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Cashback Earned: ₹{totalCashbackEarned}</div>
            </div>
          )}
          <div className="dash-btn-hover" style={{ background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 12, padding: 12, textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4338ca" }}>PENDING</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#7c3aed" }}>₹{pendingCashback}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Waiting for approval</div>
          </div>
        </div>

        {/* ===== REDEEM BOX - EDITABLE - MIN 800 LOCK ===== */}
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 14, padding: 14, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div>
              <b style={{ fontSize: 15 }}>🎁 Redeem Coins</b>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                Aapke paas <b style={{ color: "#f59e0b" }}>{coins} Coins</b> hai • 20 Coins = ₹1 • Min 800 Coins
              </div>
            </div>
            <button
              onClick={() => { setShowEditProfile(true); setEditName(user?.name || ""); setEditPhone(user?.phone || ""); setEditUpi(user?.upi_id || ""); }}
              style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "8px 12px", borderRadius: 10, fontWeight: 800, fontSize: 12, cursor: "pointer" }}
            >
              ✏️ Edit Profile
            </button>
          </div>

          {/* COINS LIKHNE WALA BOX - 800 SE NEECHE LOCK */}
          <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "stretch" }}>
            <div style={{ flex: 1, background: "#fff", border: "1.5px solid #bbf7d0", borderRadius: 12, padding: "8px 12px" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#166534" }}>KITNE COINS REDEEM KARNE HAI? (MIN 800)</div>
              <input
                type="number" min="800" max={coins}
                value={redeemCoinsInput}
                onChange={e => {
                  const v = e.target.value;
                  if (v === "") return setRedeemCoinsInput("");
                  const n = Number(v);
                  if (n > coins) return setRedeemCoinsInput(coins);
                  setRedeemCoinsInput(v);
                }}
                onBlur={() => {
                  // Box se hat-te hi agar 800 se kam hai to auto 800 kar do - Type hi nahi hoga neeche
                  if (redeemCoinsInput === "" || Number(redeemCoinsInput) < 800) setRedeemCoinsInput(800);
                }}
                placeholder="Ex: 910"
                style={{ width: "100%", border: "none", outline: "none", fontSize: 22, fontWeight: 900, color: "#111", background: "transparent", padding: "2px 0" }}
              />
              {Number(redeemCoinsInput) < 800 && redeemCoinsInput !== "" && (
                <div style={{ fontSize: 11, color: "#dc2626", fontWeight: 800 }}>⚠️ Min 800 Coins chahiye! 800 se neeche Redeem nahi hoga.</div>
              )}
            </div>
            <div style={{ width: 110, background: "#111827", borderRadius: 12, padding: "10px", textAlign: "center", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 11, opacity: 0.7 }}>MILEGA</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#4ade80" }}>₹{Math.floor(Number(redeemCoinsInput || 0) / 20)}</div>
              <div style={{ fontSize: 10, opacity: 0.7 }}>{redeemCoinsInput || 0} Coins</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            {[800, 1000, 1500].map(v => (
              <button key={v} onClick={() => setRedeemCoinsInput(v)} style={{ flex: 1, padding: "7px", borderRadius: 8, border: "1px solid #bbf7d0", background: Number(redeemCoinsInput) === v ? "#16a34a" : "#fff", color: Number(redeemCoinsInput) === v ? "#fff" : "#166534", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>{v} Coins</button>
            ))}
            <button onClick={() => setRedeemCoinsInput(coins)} style={{ flex: 1, padding: "7px", borderRadius: 8, border: "1px solid #fde68a", background: "#fef3c7", color: "#92400e", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>MAX ({coins})</button>
          </div>

          {redeemCoinsInput === "" || Number(redeemCoinsInput) < 800 ? (
            <button disabled style={{ width: "100%", marginTop: 12, background: "#e2e8f0", color: "#94a3b8", padding: "13px", borderRadius: 12, fontWeight: 900, fontSize: 14, border: "none" }}>
              🔒 REDEEM — Min 800 Coins Chahiye
            </button>
          ) : Number(redeemCoinsInput) > coins ? (
            <button disabled style={{ width: "100%", marginTop: 12, background: "#fee2e2", color: "#dc2626", padding: "13px", borderRadius: 12, fontWeight: 900, fontSize: 14, border: "none" }}>
              ⚠️ Itne Coins Hai Hi Nahi! Aapke paas {coins} hai
            </button>
          ) : (
            <button
              className="dash-btn-hover"
              onClick={() => { try { new Audio("https://cdn.pixabay.com/audio/2022/03/10/audio_2c8c7b3a6b.mp3").play().catch(()=>{}); } catch(e){} handleRedeemCustom(Number(redeemCoinsInput)); }}
              style={{ width: "100%", marginTop: 12, background: "linear-gradient(135deg,#16a34a,#15803d)", color: "#fff", padding: "13px", borderRadius: 12, fontWeight: 900, fontSize: 14, border: "none", cursor: "pointer" }}
            >
              🎉 REDEEM ₹{Math.floor(Number(redeemCoinsInput) / 20)} — {redeemCoinsInput} Coins
            </button>
          )}
          <div style={{ fontSize: 11, color: "#94a3b8", textAlign: "center", marginTop: 6 }}>
            Redeem pe utne hi Coins katenge jitne aapne likhe hai, ₹ Admin Approval ke baad Wallet me aayega
          </div>
        </div>

        {/* Daily Advance Quiz - Earn more coins */}
        <a href="/quiz" style={{ display: "block", background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff", padding: 16, borderRadius: 16, textDecoration: "none", marginBottom: 12, boxShadow: "0 8px 20px rgba(30,58,138,.18)", transition: "transform .2s, box-shadow .2s" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 26px rgba(30,58,138,.25)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(30,58,138,.18)"; }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <div><b style={{ fontSize: 16 }}>🎯 Daily Advance Quiz</b><div style={{ fontSize: 12, opacity: .8, marginTop: 4 }}>10 Questions • 10 Min • 70%+ = +10 Coins</div></div>
            <span style={{ background: "#fde047", color: "#000", padding: "8px 14px", borderRadius: 999, fontWeight: 900, fontSize: 12, flexShrink: 0 }}>Play →</span>
          </div>
        </a>
        {/* 🔥 Dashboard shortcuts - Profile + Opinion Poll */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, margin: "10px 0" }}>
          <button className="dash-btn-hover" onClick={() => window.location.href = "/profile"} style={{ background: "#eef2ff", border: "1px solid #ddd6fe", borderRadius: 12, padding: 10, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>👤 My Profile</button>
          <div>{renderLivePollNotification()}<button className="dash-btn-hover" onClick={() => window.location.href = "/polls"} style={{ background: "#fefce8", border: "1px solid #fde68a", borderRadius: 12, padding: 10, fontWeight: 800, fontSize: 13, width: "100%", cursor: "pointer" }}>📊 Opinion Poll</button></div>
        </div>

        {dashboardConfig.showLevel && (
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <b style={{ fontSize: 14 }}>Your Level: {userLevel}</b>
              {nextLevelCoins ? <span style={{ fontSize: 12, color: "#64748b" }}>{nextLevelCoins - coins} coins to next level</span> : <span style={{ fontSize: 12, color: "#16a34a", fontWeight: 800 }}>Max Level Reached</span>}
            </div>
            <div style={{ background: "#f1f5f9", borderRadius: 999, height: 10, overflow: "hidden", marginTop: 10 }}>
              <div style={{ width: `${progressToNext}%`, height: "100%", background: "linear-gradient(90deg,#6366f1,#a855f7,#ec4899)", transition: "width .4s" }} />
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
              <button className="bz-primary dash-btn-hover" style={{ flex: 1, padding: "10px", fontSize: 12 }} onClick={() => { setShowDashboard(false); setShowCoinShop(true); }}>Claim / Redeem Coins</button>
              <button className="bz-ghost dash-btn-hover" style={{ flex: 1, padding: "10px", fontSize: 12 }} onClick={() => { loadCoinHistory(); loadCashbackHistory(); }}>Refresh</button>
            </div>
          </div>
        )}

        {dashboardConfig.showCashback && (
          <div style={{ marginBottom: 14 }}>
            <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Cashback Requests</h4>
            {cashbackHistory.length === 0 ? (
              <p style={{ fontSize: 12, color: "#94a3b8", background: "#f8fafc", padding: 12, borderRadius: 10, textAlign: "center" }}>No cashback request yet. Shop from BAZARU link, enter Order ID and redeem coins.</p>
            ) : (
              <div style={{ maxHeight: 180, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                {cashbackHistory.map(h => (
                  <div key={h.id} style={{ padding: "10px 12px", background: h.status === 'approved' && h.screenshot_url ? "#f0fdf4" : "#f8fafc", border: h.status === 'approved' && h.screenshot_url ? "1px solid #bbf7d0" : "1px solid #f1f5f9", borderRadius: 10, fontSize: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                      <span>Order: <b>{h.target_email}</b> • ₹{h.amount}</span>
                      <span style={{ fontWeight: 800, padding: "2px 8px", borderRadius: 999, background: h.status === 'approved' ? "#dcfce7" : h.status === 'rejected' ? "#fee2e2" : "#fef3c7", color: h.status === 'approved' ? "#16a34a" : h.status === 'rejected' ? "#dc2626" : "#92400e" }}>{h.status.toUpperCase()}</span>
                    </div>
                    {h.status === 'approved' && h.screenshot_url && (
                      <div className="dash-utr" style={{ marginTop: 8, background: "#fff", border: "1px solid #bbf7d0", borderRadius: 8, padding: "8px 10px" }}>
                        <div style={{ color: "#16a34a", fontWeight: 900, fontSize: 12 }}>✅ Payment Successfully Sent!</div>
                        <div style={{ color: "#334155", marginTop: 2, fontSize: 12 }}>UTR No: <b style={{ fontSize: 13, letterSpacing: 0.5 }}>{h.screenshot_url}</b></div>
                        <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>₹{h.amount} aapke Wallet me aa gaya hai. UTR ko copy karke rakh lo.</div>
                        <button onClick={() => { try { navigator.clipboard.writeText(h.screenshot_url); notify("UTR Copy ho gaya ✅"); } catch(e){} }} style={{ marginTop: 6, background: "#16a34a", color: "#fff", border: "none", borderRadius: 7, padding: "5px 10px", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>📋 Copy UTR</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== REDEEM RECORDS - 3 TABS - NAYA ===== */}
        <div style={{ marginBottom: 14, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
            <h4 style={{ fontSize: 14, fontWeight: 900 }}>🎁 Redeem Records</h4>
            <span style={{ fontSize: 11, background: "#f1f5f9", padding: "4px 9px", borderRadius: 20, fontWeight: 800 }}>
              Total Redeem: {coinHistory.filter(h => h.type === "redeem" || h.type === "redeem_paid" || h.type === "refund").length}
            </span>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
            {[
              { id: "request", label: `📩 Request (${cashbackHistory.filter(h => h.status === "pending").length})`, bg: "#fef3c7", color: "#92400e", border: "#fde68a" },
              { id: "reject", label: `❌ Reject (${cashbackHistory.filter(h => h.status === "rejected").length})`, bg: "#fee2e2", color: "#dc2626", border: "#fecaca" },
              { id: "success", label: `✅ Success (${cashbackHistory.filter(h => h.status === "approved").length})`, bg: "#dcfce7", color: "#16a34a", border: "#bbf7d0" },
            ].map(t => (
              <button key={t.id} onClick={() => { try { new Audio("https://cdn.pixabay.com/audio/2022/03/10/audio_2c8c7b3a6b.mp3").play().catch(()=>{}); } catch(e){} setRedeemTab(t.id); }}
                style={{ flex: 1, padding: "9px 6px", borderRadius: 10, fontSize: 12, fontWeight: 900, cursor: "pointer", background: redeemTab === t.id ? t.bg : "#f8fafc", color: redeemTab === t.id ? t.color : "#64748b", border: redeemTab === t.id ? `1.5px solid ${t.border}` : "1px solid #e2e8f0", transform: redeemTab === t.id ? "scale(1.03)" : "scale(1)", transition: "all .2s" }}>{t.label}</button>
            ))}
          </div>
          <div style={{ marginTop: 10, maxHeight: 200, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
            {cashbackHistory.filter(h => redeemTab === "request" ? h.status === "pending" : redeemTab === "reject" ? h.status === "rejected" : h.status === "approved").length === 0 ? (
              <p style={{ fontSize: 12, color: "#94a3b8", background: "#f8fafc", padding: 14, borderRadius: 10, textAlign: "center" }}>
                {redeemTab === "request" ? "📩 Koi Redeem Request pending nahi hai." : redeemTab === "reject" ? "❌ Koi Redeem Reject nahi hua. Good!" : "✅ Abhi tak koi Redeem Success nahi hua. 800+ Coins karke Redeem karo!"}
              </p>
            ) : cashbackHistory.filter(h => redeemTab === "request" ? h.status === "pending" : redeemTab === "reject" ? h.status === "rejected" : h.status === "approved").map(h => (
              <div key={h.id} style={{ border: redeemTab === "success" ? "1.5px solid #bbf7d0" : redeemTab === "reject" ? "1px solid #fecaca" : "1px solid #fde68a", background: redeemTab === "success" ? "#f0fdf4" : redeemTab === "reject" ? "#fef2f2" : "#fffbeb", borderRadius: 12, padding: 11 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <div style={{ fontSize: 12 }}>
                    <b>{redeemTab === "request" ? "📩 Redeem Request" : redeemTab === "reject" ? "❌ Redeem Rejected" : "✅ Redeem Success"}</b>
                    <div style={{ color: "#64748b", marginTop: 2 }}>₹{h.amount} • {h.created_at ? new Date(h.created_at).toLocaleString("en-IN") : ""}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 900, padding: "4px 9px", borderRadius: 20, background: redeemTab === "success" ? "#16a34a" : redeemTab === "reject" ? "#dc2626" : "#f59e0b", color: "#fff" }}>{redeemTab === "request" ? "PENDING" : redeemTab === "reject" ? "REJECTED" : "PAID"}</span>
                </div>
                {redeemTab === "reject" && (
                  <div style={{ marginTop: 7, fontSize: 12, background: "#fff", border: "1px solid #fecaca", borderRadius: 8, padding: "7px 10px" }}>↩️ Coins wapas mil gaye hai. Dobara Redeem kar sakte ho.</div>
                )}
                {redeemTab === "success" && h.screenshot_url && (
                  <div style={{ marginTop: 7, background: "#fff", border: "1px solid #bbf7d0", borderRadius: 8, padding: "8px 10px", fontSize: 12 }}>
                    <div style={{ color: "#16a34a", fontWeight: 900 }}>✅ Payment Successfully Sent!</div>
                    <div style={{ marginTop: 2 }}>UTR No: <b style={{ fontSize: 13 }}>{h.screenshot_url}</b></div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>₹{h.amount} Wallet me aa gaya hai.</div>
                    <button onClick={() => { try { navigator.clipboard.writeText(h.screenshot_url); notify("UTR Copy ho gaya ✅"); } catch(e){} }} style={{ marginTop: 6, background: "#16a34a", color: "#fff", border: "none", borderRadius: 7, padding: "5px 10px", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>📋 Copy UTR</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {dashboardConfig.showCoinHistory && (
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Coin History — Full Record</h4>
            {coinHistory.length === 0 ? (
              <p style={{ fontSize: 12, color: "#94a3b8", background: "#f8fafc", padding: 12, borderRadius: 10, textAlign: "center" }}>No coin activity yet. Claim daily +10 coins to start.</p>
            ) : (
              <div style={{ maxHeight: 240, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                {coinHistory.map(h => {
                  const isPaid = h.type === "redeem_paid";
                  const label = isPaid ? "💰 Redeem Paid ✅" : h.type === "refund" ? "↩️ Refund" : h.type === "redeem" ? "💰 Redeem" : h.type.replace(/_/g, " ");
                  return (
                  <div key={h.id} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "10px 12px", background: isPaid ? "#f0fdf4" : "#fff", border: isPaid ? "1.5px solid #bbf7d0" : "1px solid #e2e8f0", borderRadius: 10, fontSize: 12, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <b style={{ textTransform: "capitalize" }}>{label}</b>
                      {h.note && <div style={{ color: "#64748b", marginTop: 2, lineHeight: 1.5, wordBreak: "break-all" }}>{h.note}</div>}
                      {isPaid && h.note && h.note.includes("UTR") && (
                        <div style={{ marginTop: 6, background: "#fff", border: "1px solid #bbf7d0", borderRadius: 7, padding: "6px 8px", fontSize: 11 }}>
                          <span style={{ color: "#16a34a", fontWeight: 900 }}>✅ Payment Sent • </span>
                          <span style={{ color: "#334155" }}>UTR: <b>{h.note.split("UTR")[1].replace(":","").replace("No:","").trim()}</b></span>
                        </div>
                      )}
                      {h.order_id && <div style={{ color: "#64748b", marginTop: 2 }}>Order ID: {h.order_id}</div>}
                      <div style={{ color: "#94a3b8", marginTop: 2 }}>{h.created_at ? new Date(h.created_at).toLocaleString("en-IN") : "-"}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 900, color: (h.coins_change || 0) >= 0 ? "#16a34a" : "#dc2626" }}>{(h.coins_change || 0) >= 0 ? "+" : ""}{h.coins_change} Coins</div>
                      {h.amount > 0 && <div style={{ fontSize: 11, color: "#16a34a", fontWeight: 800 }}>₹{h.amount} Cashback</div>}
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        <button className="bz-ghost dash-btn-hover" style={{ width: "100%", marginTop: 14 }} onClick={() => setShowDashboard(false)}>Close Dashboard</button>
      </div>
    </div>
  </div>
)}

{showEditProfile && (
  <div className="bz-modal">
    <div className="bz-modal-card" style={{ padding: 20 }} onClick={(e) => e.stopPropagation()}>
      <h3>✏️ Edit Profile</h3>
      <p style={{ fontSize: 12, color: "#64748b", margin: "6px 0 14px" }}>Galat save ho gaya ho to yahan se sahi kar lo</p>
      <input className="bz-input" placeholder="Full Name" value={editName} onChange={(e) => setEditName(e.target.value)} style={{ marginBottom: 10 }} />
      <input className="bz-input" placeholder="Phone - 9876543210" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} style={{ marginBottom: 10 }} />
      <input className="bz-input" placeholder="UPI ID - name@okhdfc" value={editUpi} onChange={(e) => setEditUpi(e.target.value)} style={{ marginBottom: 14 }} />
      <div style={{ display: "flex", gap: 10 }}>
        <button className="bz-primary dash-btn-hover" style={{ flex: 1 }} onClick={handleSaveProfile}>Save Profile</button>
        <button className="bz-ghost dash-btn-hover" onClick={() => setShowEditProfile(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}

        {/* ================= EDIT PRODUCT MODAL - 16 Categories ================= */}
        {editingProduct && (
          <div className="bz-modal" onClick={() => setEditingProduct(null)}>
            <div className="bz-modal-card" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <h2 style={{ fontSize: 19, fontWeight: 800 }}>Edit Product</h2>
                  <button className="bz-close" style={{ background: "#f1f5f9", color: "#333" }} onClick={() => setEditingProduct(null)}>✕</button>
                </div>
                <p style={{ fontSize: 12.5, color: "#64748b", marginBottom: 14 }}>
                  Editing: <b>{editingProduct.title}</b>
                  {!isSuperAdmin && <span style={{ color: "#f59e0b", fontWeight: 800 }}> • Approval needed</span>}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <input className="bz-input" value={editProd.title} onChange={e => setEditProd({ ...editProd, title: e.target.value })} placeholder="Product title" />
                  <div style={{ display: "flex", gap: 9 }}>
                    <input className="bz-input" value={editProd.price} onChange={e => setEditProd({ ...editProd, price: e.target.value })} placeholder="Price Rs." type="number" />
                    <input className="bz-input" value={editProd.mrp} onChange={e => setEditProd({ ...editProd, mrp: e.target.value })} placeholder="MRP Rs." type="number" />
                  </div>
                  <select className="bz-select" value={editProd.category} onChange={e => setEditProd({ ...editProd, category: e.target.value })}>
                    {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input className="bz-input" value={editProd.image} onChange={e => setEditProd({ ...editProd, image: e.target.value })} placeholder="Image URL" />
                  <input className="bz-input" value={editProd.affiliate_url} onChange={e => setEditProd({ ...editProd, affiliate_url: e.target.value })} placeholder="Affiliate link" />
                  <button className="bz-primary" style={{ width: "100%" }} onClick={saveEditProduct}>{isSuperAdmin ? "SAVE CHANGES" : "SEND FOR APPROVAL"}</button>
                  <button className="bz-ghost" style={{ width: "100%" }} onClick={() => setEditingProduct(null)}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= BAN MODAL ================= */}
        {banTarget && (
          <div className="bz-modal" onClick={() => { setBanTarget(null); setBanReason(""); setBanDays("7"); }}>
            <div className="bz-modal-card" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <h2 style={{ fontSize: 19, fontWeight: 800, color: "#dc2626" }}>Ban User</h2>
                  <button className="bz-close" style={{ background: "#f1f5f9", color: "#333" }} onClick={() => { setBanTarget(null); setBanReason(""); setBanDays("7"); }}>✕</button>
                </div>
                <p style={{ fontSize: 12.5, color: "#64748b", marginBottom: 14 }}>Banning: <b>{banTarget.email}</b></p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <input className="bz-input" value={banReason} onChange={e => setBanReason(e.target.value)} placeholder="Reason (e.g. spam, abuse, fake account)" />
                  <select className="bz-select" value={banDays} onChange={e => setBanDays(e.target.value)}>
                    <option value="1">1 Day</option>
                    <option value="3">3 Days</option>
                    <option value="7">7 Days</option>
                    <option value="15">15 Days</option>
                    <option value="30">30 Days</option>
                    <option value="90">90 Days</option>
                    <option value="365">1 Year</option>
                    <option value="3650">10 Years (Permanent)</option>
                  </select>
                  <button className="bz-primary" style={{ width: "100%", background: "linear-gradient(135deg,#dc2626,#991b1b)" }} onClick={banUser}>CONFIRM BAN</button>
                  <button className="bz-ghost" style={{ width: "100%" }} onClick={() => { setBanTarget(null); setBanReason(""); setBanDays("7"); }}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= COIN SHOP MODAL - ImgBazar + Screenshot Fix ================= */}
        {showCoinShop && (
          <div className="bz-modal" onClick={() => setShowCoinShop(false)}>
            <div className="bz-modal-card" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 48 }}>🪙</div>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>Coin Shop</h2>
                <p style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}>You have <b style={{ color: "#f59e0b", fontSize: 16 }}>{coins} Coins</b> • Wallet: <b style={{ color: "#16a34a", fontSize: 16 }}>₹{walletBalance}</b></p>
                {/* 🔥 PROFILE + POLL BUTTON - Coin Shop / Claim Coins area */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 0" }}>
                  <button onClick={() => window.location.href = "/profile"} style={{ background: "#fff", border: "1px solid #e8ecf3", borderRadius: 14, padding: 14, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                    <div style={{ fontSize: 26 }}>👤</div>
                    <b style={{ fontSize: 13 }}>My Profile</b>
                    <div style={{ fontSize: 11, color: "#64748b" }}>Mobile + UPI • Redeem ke liye</div>
                  </button>
                  <div>{renderLivePollNotification()}<button onClick={() => window.location.href = "/polls"} style={{ background: "#fff", border: "1px solid #e8ecf3", borderRadius: 14, padding: 14, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", width: "100%" }}>
                    <div style={{ fontSize: 26 }}>📊</div>
                    <b style={{ fontSize: 13 }}>Opinion Poll</b>
                    <div style={{ fontSize: 11, color: "#64748b" }}>Vote & Earn • Live %</div>
                  </button></div>
                </div>
                <button className="bz-primary" style={{ width: "100%", margin: "0 0 6px" }} onClick={claimCoins}>Claim Today&apos;s +10 Coin</button>
                <p style={{ fontSize: 11, color: "#94a3b8" }}>Once per day</p>

                <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 12, padding: 12, marginTop: 14, textAlign: "left" }}>
                  <b style={{ fontSize: 12.5, color: "#92400e" }}>Important — Please Read</b>
                  <p style={{ fontSize: 12, color: "#92400e", marginTop: 4, lineHeight: 1.6 }}>
                    Amazon / Flipkart do not accept BAZARU coupons.<br />
                    So you will get <b>Cashback</b> here. Buy from BAZARU link → Enter Order ID → After delivery, money will come to Wallet.
                  </p>
                </div>

                <div style={{ textAlign: "left", marginTop: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 800 }}>Enter Your Order ID:</label>
                  <input className="bz-input" value={orderIdInput} onChange={e => setOrderIdInput(e.target.value)} placeholder="Ex: 402-1234567-1234567" style={{ marginTop: 6 }} />
                  <p style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>You will find it in Amazon App → Your Orders. Redeem will not work without Order ID.</p>
                </div>

                <div style={{ textAlign: "left", marginTop: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 800 }}>Order Screenshot Link (Optional but Recommended):</label>
                  <input className="bz-input" value={orderScreenshot} onChange={e => setOrderScreenshot(e.target.value)} placeholder="Paste ImgBazar link of order screenshot" style={{ marginTop: 6 }} />
                  <p style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>Upload screenshot to ImgBazar and paste link here. Admin will verify faster.</p>
                  <button type="button" onClick={openImgBazar} style={{ width: "100%", marginTop: 8, padding: "11px", borderRadius: 11, background: "linear-gradient(135deg,#0ea5e9,#6366f1)", color: "#fff", fontWeight: 800, fontSize: 13 }}>
                    📸 Upload Screenshot on ImgBazar
                  </button>
                  <p style={{ fontSize: 11, color: "#64748b", marginTop: 6, textAlign: "center" }}>ImgBazar will open in new tab → Upload screenshot → Copy link → Paste above. No need to type link manually.</p>
                  {orderScreenshot && (
                    <a href={orderScreenshot} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 8, fontSize: 12, color: "#4338ca", fontWeight: 700, wordBreak: "break-all", background: "#eef2ff", padding: "8px 10px", borderRadius: 8 }}>Preview Screenshot →</a>
                  )}
                </div>

                <div style={{ textAlign: "left", marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fffbeb", border: "1px solid #fde68a", padding: 12, borderRadius: 12 }}>
                    <div><b style={{ fontSize: 14 }}>100 Coins</b><div style={{ fontSize: 12, color: "#64748b" }}>₹5 Cashback</div></div>
                    <button className="bz-primary" style={{ padding: "8px 14px", fontSize: 12 }} onClick={() => redeemCoins(100, "₹5 Cashback")}>Redeem</button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f0fdf4", border: "1px solid #bbf7d0", padding: 12, borderRadius: 12 }}>
                    <div><b style={{ fontSize: 14 }}>250 Coins</b><div style={{ fontSize: 12, color: "#64748b" }}>₹12 Cashback</div></div>
                    <button className="bz-primary" style={{ padding: "8px 14px", fontSize: 12 }} onClick={() => redeemCoins(250, "₹12 Cashback")}>Redeem</button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#eef2ff", border: "1px solid #c7d2fe", padding: 12, borderRadius: 12 }}>
                    <div><b style={{ fontSize: 14 }}>500 Coins</b><div style={{ fontSize: 12, color: "#64748b" }}>₹25 Cashback</div></div>
                    <button className="bz-primary" style={{ padding: "8px 14px", fontSize: 12 }} onClick={() => redeemCoins(500, "₹25 Cashback")}>Redeem</button>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 10 }}>Redeem button itself saves Order ID + Screenshot Link. No separate Save button needed.</p>
                <button className="bz-ghost" style={{ width: "100%", marginTop: 10 }} onClick={() => setShowCoinShop(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* ================= TOAST ================= */}
        {toast && (
          <div key={toast.id} className={`bz-toast ${toast.type}`}>
            <span>{toast.type === "error" ? "⚠️" : "✅"}</span>
            {toast.msg}
          </div>
        )}
      </div>
    </>
  );
}
