const designers = [
  {name:"Maya Kapoor",role:"Brand & Visual Designer",category:"Branding",location:"New Delhi, India",rate:"₹2,500",rating:"4.9",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&h=600&fit=crop",available:true},
  {name:"Arjun Mehta",role:"Fashion & Textile Designer",category:"Fashion",location:"Mumbai, India",rate:"₹3,000",rating:"5.0",image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&h=600&fit=crop",available:true},
  {name:"Sara Thomas",role:"Interior & Space Designer",category:"Interior",location:"Bengaluru, India",rate:"₹3,500",rating:"4.8",image:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=700&h=600&fit=crop",available:false},
  {name:"Kabir Sethi",role:"Digital Product Designer",category:"Digital",location:"Pune, India",rate:"₹2,800",rating:"4.9",image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&h=600&fit=crop",available:true},
  {name:"Ira Sharma",role:"Fashion & Costume Designer",category:"Fashion",location:"Jaipur, India",rate:"₹2,200",rating:"4.7",image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&h=600&fit=crop",available:true},
  {name:"Dev Malhotra",role:"Brand Identity Designer",category:"Branding",location:"Gurugram, India",rate:"₹3,200",rating:"4.9",image:"https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=700&h=600&fit=crop",available:false}
];
const products = [
  // CLOTHING
  {name:"The Everyday Form Shirt",maker:"Studio Nōva",category:"Clothing",price:"₹2,499",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700&h=850&fit=crop"},
  {name:"Soft Structure Jacket",maker:"Studio Nōva",category:"Clothing",price:"₹4,299",tag:"EDITOR'S PICK",image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&h=850&fit=crop"},
  {name:"Minimal Linen Set",maker:"The Sunday Label",category:"Clothing",price:"₹3,199",tag:"NEW IN",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&h=850&fit=crop"},
  {name:"Relaxed Everyday Tee",maker:"Form & Thread",category:"Clothing",price:"₹1,299",tag:"EASY LAYERS",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&h=850&fit=crop"},
  {name:"Classic Denim Edit",maker:"North Studio",category:"Clothing",price:"₹2,899",tag:"COMMUNITY FAVE",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&h=850&fit=crop"},
  {name:"Modern Tailored Blazer",maker:"Studio Nōva",category:"Clothing",price:"₹5,499",tag:"LIMITED",image:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=700&h=850&fit=crop"},

  // ACCESSORIES
  {name:"Sculpted Mini Bag",maker:"Object & Form",category:"Accessories",price:"₹1,899",tag:"LIMITED",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&h=850&fit=crop"},
  {name:"Everyday Gold Hoops",maker:"Mira Objects",category:"Accessories",price:"₹1,299",tag:"HAND FINISHED",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&h=850&fit=crop"},
  {name:"The Weekend Tote",maker:"Carry Studio",category:"Accessories",price:"₹1,599",tag:"MADE TO CARRY",image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&h=850&fit=crop"},
  {name:"Minimal Wrist Watch",maker:"Object & Form",category:"Accessories",price:"₹2,799",tag:"TIMELESS",image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&h=850&fit=crop"},
  {name:"Everyday Sunglasses",maker:"Mira Objects",category:"Accessories",price:"₹1,499",tag:"SUN READY",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&h=850&fit=crop"},
  {name:"Classic Leather Wallet",maker:"Carry Studio",category:"Accessories",price:"₹1,199",tag:"DAILY ESSENTIAL",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=700&h=850&fit=crop"},

  // FOOTWEAR
  {name:"Sunday Ease Sneakers",maker:"Common Ground",category:"Footwear",price:"₹3,799",tag:"NEW IN",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&h=850&fit=crop"},
  {name:"Retro Court Low",maker:"Common Ground",category:"Footwear",price:"₹3,299",tag:"COMMUNITY FAVE",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&h=850&fit=crop"},
  {name:"Everyday White Trainers",maker:"North Studio",category:"Footwear",price:"₹2,999",tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700&h=850&fit=crop"},
  {name:"Classic Street Sneakers",maker:"Common Ground",category:"Footwear",price:"₹3,499",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&h=850&fit=crop"},
  {name:"Minimal Leather Loafers",maker:"Form & Thread",category:"Footwear",price:"₹4,199",tag:"SMART CASUAL",image:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700&h=850&fit=crop"},
  {name:"Weekend Canvas Shoes",maker:"North Studio",category:"Footwear",price:"₹2,499",tag:"LIGHTWEIGHT",image:"https://images.unsplash.com/photo-1520256862855-398228c41684?w=700&h=850&fit=crop"}
];

const designerGrid = document.getElementById("designerGrid");
const productGrid = document.getElementById("productGrid");
const designerEmpty = document.getElementById("designerEmpty");
let activeDesignerFilter = "All";
let activeProductFilter = "All";

function renderDesigners() {
  const term = document.getElementById("designerSearch").value.trim().toLowerCase();
  const filtered = designers.filter(d => (activeDesignerFilter === "All" || d.category === activeDesignerFilter) &&
    `${d.name} ${d.role} ${d.location}`.toLowerCase().includes(term));
  designerGrid.innerHTML = filtered.map(d => `
    <article class="designer-card">
      <div class="designer-photo"><img src="${d.image}" alt="${d.name}, ${d.role}" loading="lazy">
        <span class="availability">${d.available ? "Available for work" : "Booked this month"}</span></div>
      <div class="designer-info">
        <div class="designer-top"><h3>${d.name}</h3><span class="rating">★ ${d.rating}</span></div>
        <p class="designer-role">${d.role} · ${d.location}</p>
        <div class="designer-bottom"><span>From <strong>${d.rate}</strong> / project</span>
          <button class="small-link contact-designer" data-name="${d.name}">Contact ↗</button></div>
      </div>
    </article>`).join("");
  designerEmpty.hidden = filtered.length !== 0;
}
function renderProducts() {
  const filtered = products.filter(p => activeProductFilter === "All" || p.category === activeProductFilter);
  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span><button class="product-heart" aria-label="Add ${p.name} to wishlist">♡</button></div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.maker}</p></div><span class="product-price">${p.price}</span></div>
    </article>`).join("");
}
renderDesigners(); renderProducts();

document.getElementById("designerFilters").addEventListener("click", e => {
  const btn = e.target.closest("button[data-filter]"); if (!btn) return;
  activeDesignerFilter = btn.dataset.filter;
  document.querySelectorAll("#designerFilters .filter-chip").forEach(b => b.classList.toggle("selected", b === btn));
  renderDesigners();
});
document.getElementById("designerSearch").addEventListener("input", renderDesigners);
document.getElementById("productFilters").addEventListener("click", e => {
  const btn = e.target.closest("button[data-filter]"); if (!btn) return;
  activeProductFilter = btn.dataset.filter;
  document.querySelectorAll("#productFilters .category-btn").forEach(b => b.classList.toggle("active", b === btn));
  renderProducts();
});

const modal = document.getElementById("contactModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
function openContact(name = "") {
  modalTitle.textContent = name ? `Connect with ${name}.` : "Say hello.";
  modalDescription.textContent = name ? `Send ${name} a message about your project.` : "Tell us a little about what you're looking for.";
  document.getElementById("formMessage").textContent = "";
  modal.showModal();
}
designerGrid.addEventListener("click", e => {
  const btn = e.target.closest(".contact-designer"); if (btn) openContact(btn.dataset.name);
});
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formMessage").textContent = "Thanks! Your inquiry has been prepared. This demo does not send data to a server.";
  e.target.reset();
});
document.getElementById("modalClose").addEventListener("click", () => modal.close());
document.getElementById("loginBtn").addEventListener("click", () => openContact("the Dribble team"));
productGrid.addEventListener("click", e => {
  const btn = e.target.closest(".product-heart"); if (!btn) return;
  btn.classList.toggle("liked"); btn.textContent = btn.classList.contains("liked") ? "♥" : "♡";
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
