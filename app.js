/* ============================================================
   Cart Wellness — shared product data + cart logic
   Replace `image` / `images` values with your real product photo
   paths (e.g. "images/wellcore-tango-1.jpg") once you have them.
   ============================================================ */

const PRODUCTS = [
  {
    id: 1,
    groupId: "wellcore-creatine",
    name: "Wellcore - Pure Micronised Creatine Monohydrate (307g, 83 Servings)",
    subheading: "Lab Tested | Supports Athletic Performance and Power",
    servings: 83,
    flavor: "Tropical Tango",
    price: 749,
    image: "images/wellcore-tropical-tango-1.png",
    images: [
      "images/wellcore-tropical-tango-1.png",
      "images/wellcore-tropical-tango-marketing.png",
      "images/wellcore-fill-level.png",
      "images/wellcore-nutrition-facts.png"
    ],
    aboutImage: "images/wellcore-tropical-tango-marketing.png",
    description: "Our signature mango and orange zest blend. Tap into maximum muscle potential for a more focused performance with absolute zero bloating.",
    benefits: ["Helps Build Muscle & Strength", "Recover From Workouts Faster", "Premium Quality", "Certified By Trustified"]
  },
  {
    id: 2,
    groupId: "wellcore-creatine",
    name: "Wellcore - Pure Micronised Creatine Monohydrate (307g, 83 Servings)",
    subheading: "Lab Tested | Supports Athletic Performance and Power",
    servings: 83,
    flavor: "Fruit Fusion",
    price: 749,
    image: "images/wellcore-fruit-fusion-1.png",
    images: [
      "images/wellcore-fruit-fusion-1.png",
      "images/wellcore-fill-level.png",
      "images/wellcore-nutrition-facts.png",
      ""
    ],
    aboutImage: "images/wellcore-fill-level.png",
    description: "An explosive guava, green apple, and pineapple blend. Tap into maximum muscle potential for a more focused performance with rapid absorption.",
    benefits: ["Helps Build Muscle & Strength", "Recover From Workouts Faster", "Premium Quality", "Certified By Trustified"]
  },
  {
    id: 3,
    groupId: "mb-creatine",
    name: "MuscleBlaze Creatine Monohydrate CreAMP",
    subheading: "Citrus Blast • 320 g",
    servings: 106,
    flavor: "Citrus Blast",
    price: 799,
    image: "images/mb-creamp-citrus-blast-1.png",
    images: ["images/mb-creamp-citrus-blast-1.png", "", "", ""],
    description: "Each serving provides 3g of micronised creatine monohydrate for faster mixing, smoother digestion, and rapid absorption — supporting longer training endurance and quicker recovery.",
    benefits: ["Improves Workout Performance", "Superior Absorption Blend", "Reduces Creatine Deterioration", "Supports Brain Function", "Micronised For Better Mixability"]
  },
  {
    id: 4,
    groupId: "mb-creatine",
    name: "MuscleBlaze Creatine Monohydrate CreAMP",
    subheading: "Watermelon Kool Aid • 320 g",
    servings: 106,
    flavor: "Watermelon Kool Aid",
    price: 799,
    image: "images/mb-creamp-watermelon-1.png",
    images: ["images/mb-creamp-watermelon-1.png", "", "", ""],
    description: "Each serving provides 3g of micronised creatine monohydrate for faster mixing, smoother digestion, and rapid absorption — supporting longer training endurance and quicker recovery.",
    benefits: ["Improves Workout Performance", "Superior Absorption Blend", "Reduces Creatine Deterioration", "Supports Brain Function", "Micronised For Better Mixability"]
  },
  {
    id: 5,
    groupId: "mb-wrathx",
    name: "MuscleBlaze Pre Workout WrathX",
    subheading: "Fruit Fury • 340 g",
    servings: 20,
    flavor: "Fruit Fury",
    price: 899,
    image: "images/mb-wrathx-fruit-fury-1.png",
    images: ["images/mb-wrathx-fruit-fury-1.png", "", "", ""],
    description: "Fuel your workout with a potent dose of 200mg caffeine for a sustained energy boost that helps you power through your toughest sets and reps.",
    benefits: ["Explosive Energy", "Unwavering Focus", "Increased Endurance", "Massive Muscular Pumps", "Faster Recovery"]
  }
];

const CART_KEY = "cartWellness_cart";

function getCart(){
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function setCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}
function cartItemKey(id, flavor){ return `${id}::${flavor}`; }

function addToCart(product, qty = 1){
  const cart = getCart();
  const key = cartItemKey(product.id, product.flavor);
  const existing = cart.find(i => i.cartItemKey === key);
  if(existing){ existing.quantity += qty; }
  else {
    cart.push({
      cartItemKey: key,
      id: product.id,
      name: product.name,
      flavor: product.flavor,
      price: product.price,
      image: product.image,
      quantity: qty
    });
  }
  setCart(cart);
}
function updateQuantity(key, quantity){
  let cart = getCart();
  if(quantity <= 0){ cart = cart.filter(i => i.cartItemKey !== key); }
  else { cart = cart.map(i => i.cartItemKey === key ? { ...i, quantity } : i); }
  setCart(cart);
}
function removeFromCart(key){
  setCart(getCart().filter(i => i.cartItemKey !== key));
}
function cartCount(){ return getCart().reduce((s,i) => s + i.quantity, 0); }
function cartTotal(){ return getCart().reduce((s,i) => s + i.price * i.quantity, 0); }
function clearCart(){ setCart([]); }

function renderCartCount(){
  document.querySelectorAll('.cart-badge').forEach(el => { el.textContent = cartCount(); });
}

/* ---------- shared UI helpers ---------- */
function mediaMarkup(src, alt){
  if(src){ return `<img src="${src}" alt="${alt}">`; }
  return `
    <div class="product-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 3v4h6V3"/></svg>
      <span>Add product photo</span>
    </div>`;
}

function showToast(msg, isError = false){
  const wrap = document.getElementById('toastWrap');
  if(!wrap) return;
  const toast = document.createElement('div');
  toast.className = 'toast' + (isError ? ' error' : '');
  const icon = isError
    ? `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-11a1 1 0 112 0v4a1 1 0 11-2 0V7zm1 8a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/></svg>`
    : `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>`;
  toast.innerHTML = `${icon}<span>${msg}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = 'opacity .3s, transform .3s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

document.addEventListener('DOMContentLoaded', renderCartCount);
