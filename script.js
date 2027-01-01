const products = [
  {id:1,name:"Wireless Headphones",category:"Electronics",price:1499,oldPrice:1999,rating:"★★★★★",badge:"Bestseller",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80"},
  {id:2,name:"Everyday Sneakers",category:"Fashion",price:1899,oldPrice:2499,rating:"★★★★☆",badge:"Popular",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=80"},
  {id:3,name:"Minimal Desk Lamp",category:"Home",price:999,oldPrice:1299,rating:"★★★★★",badge:"New",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&auto=format&fit=crop&q=80"},
  {id:4,name:"Classic Backpack",category:"Lifestyle",price:1299,oldPrice:1699,rating:"★★★★☆",badge:"Deal",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=80"},
  {id:5,name:"Smart Watch",category:"Electronics",price:2299,oldPrice:2999,rating:"★★★★★",badge:"Trending",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80"},
  {id:6,name:"Everyday Sunglasses",category:"Fashion",price:799,oldPrice:1099,rating:"★★★★☆",badge:"Limited",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&auto=format&fit=crop&q=80"},
  {id:7,name:"Ceramic Coffee Mug",category:"Home",price:399,oldPrice:549,rating:"★★★★★",badge:"Value pick",image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700&auto=format&fit=crop&q=80"},
  {id:8,name:"Portable Speaker",category:"Electronics",price:1199,oldPrice:1599,rating:"★★★★☆",badge:"Popular",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&auto=format&fit=crop&q=80"}
];

let cart = [];
let activeCategory = "All";
let searchTerm = "";

const grid = document.getElementById("productGrid");
const money = amount => "₹" + amount.toLocaleString("en-IN");

function renderProducts(){
  let shown = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm))
  );
  const sort = document.getElementById("sortSelect").value;
  if(sort === "low") shown.sort((a,b)=>a.price-b.price);
  if(sort === "high") shown.sort((a,b)=>b.price-a.price);
  grid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.badge}</span></div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="rating">${p.rating} <span style="color:#87938b">(${Math.floor(p.id*17+24)} reviews)</span></div>
        <div class="price-row"><div><span class="price">${money(p.price)}</span><span class="old-price">${money(p.oldPrice)}</span></div>
        <button class="add-button" data-add="${p.id}">+ Add</button></div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = shown.length !== 0;
  document.getElementById("resultMessage").textContent = `${shown.length} product${shown.length===1?"":"s"} ${activeCategory==="All"?"available": "in "+activeCategory}`;
}

function updateCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(cart.reduce((sum,item)=>sum+item.price*item.qty,0));
  const container = document.getElementById("cartItems");
  if(!cart.length){container.innerHTML='<p class="cart-empty">Your cart is empty.</p>';return;}
  container.innerHTML = cart.map(item=>`
    <div class="cart-item"><div><strong>${item.name}</strong><small>${money(item.price)} each</small></div>
    <div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>`).join("");
}

function showToast(message){
  const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}

grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");if(!button)return;
  const product=products.find(p=>p.id===Number(button.dataset.add));
  const existing=cart.find(item=>item.id===product.id);
  if(existing)existing.qty++;else cart.push({...product,qty:1});
  updateCart();showToast(`${product.name} added to cart`);
});

document.getElementById("cartItems").addEventListener("click",event=>{
  const button=event.target.closest("[data-qty]");if(!button)return;
  const item=cart.find(p=>p.id===Number(button.dataset.qty));item.qty+=Number(button.dataset.change);
  if(item.qty<=0)cart=cart.filter(p=>p.id!==item.id);
  updateCart();
});

document.getElementById("searchForm").addEventListener("submit",event=>{
  event.preventDefault();searchTerm=document.getElementById("searchInput").value.trim().toLowerCase();activeCategory="All";renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{
  activeCategory=button.dataset.category;searchTerm="";document.getElementById("searchInput").value="";renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}));
document.querySelectorAll("[data-category-link]").forEach(link=>link.addEventListener("click",()=>{
  activeCategory=link.dataset.categoryLink;searchTerm="";renderProducts();
}));
document.querySelector('.nav a[href="#products"]').addEventListener("click",()=>{activeCategory="All";searchTerm="";renderProducts();});

const overlay=document.getElementById("cartOverlay");
document.getElementById("cartButton").addEventListener("click",()=>overlay.hidden=false);
document.getElementById("closeCart").addEventListener("click",()=>overlay.hidden=true);
overlay.addEventListener("click",event=>{if(event.target===overlay)overlay.hidden=true;});
document.addEventListener("keydown",event=>{if(event.key==="Escape")overlay.hidden=true;});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("Your cart is empty");return;}
  showToast("Demo checkout — no payment is collected");
});
document.getElementById("newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();document.getElementById("newsletterMessage").textContent="Thanks for subscribing! This is a demo form.";
  event.target.reset();
});

renderProducts();updateCart();
