/* KOVA store engine — cart, checkout, payment placeholders.
   Payment config: fill keys later; until then checkout creates a PENDING order, never a fake paid one. */
const KOVA_CONFIG={paystackPublicKey:"",stripePublishableKey:"",bank:{bankName:"",accountName:"",accountNumber:""},deliveryFee:5,freeDeliveryOver:150,currency:"$"};
const PRODUCTS=[
{id:"sport-sweatsuits",name:"Sport Sweatsuits",cat:"Men",price:96,img:"https://i.pinimg.com/736x/da/4e/64/da4e64fccd2ab6473a1654c78c60f2a5.jpg"},
{id:"sport-bags",name:"Sport Bags",cat:"Accessories",price:33,img:"https://i.pinimg.com/736x/84/ec/ac/84ecac7089c55bf158b260bc1b06d3dc.jpg"},
{id:"sport-boots",name:"Sport Boots",cat:"Shoes",price:25,img:"https://i.pinimg.com/736x/ad/2d/45/ad2d455f5cc13217313c7b722b9f1f46.jpg"},
{id:"beige-casual",name:"Women's Casual Beige",cat:"Women",price:64,img:"https://i.pinimg.com/736x/0e/3e/5e/0e3e5ef30e2bedd915dba3271f72d4d5.jpg"},
{id:"manfinity",name:"Manfinity Casual Wears",cat:"Men",price:76,img:"https://i.pinimg.com/736x/0a/7f/86/0a7f86b0ef350c9019b5a47e5077814d.jpg"},
{id:"crew-neck",name:"Crew Neck T-shirts",cat:"Men",price:92,img:"https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000&auto=format&fit=crop&q=60"},
{id:"unisex-tops",name:"Stylish Unisex Tops",cat:"Women",price:95,img:"https://i.pinimg.com/736x/9d/e3/3d/9de33d222061812452a76f8569015f25.jpg"},
{id:"vans-knu",name:"Vans KNU Skool Noir",cat:"Shoes",price:150,img:"https://i.pinimg.com/736x/57/bf/4e/57bf4e97b84d2e2c00e3b2b54cc2d529.jpg"},
{id:"eco-heels",name:"Eco Solid Heels",cat:"Shoes",price:125,img:"https://i.pinimg.com/736x/a5/db/67/a5db6775913f3e633fcecbc9351aa58a.jpg"},
{id:"wyatt-loafer",name:"Wyatt Loafer",cat:"Shoes",price:120,img:"https://i.pinimg.com/736x/44/6e/e6/446ee64223f8f0048cd76c0cb5f60691.jpg"},
{id:"unisex-snickers",name:"Unisex Snickers",cat:"Shoes",price:80,img:"https://i.pinimg.com/736x/44/a1/32/44a132b69544058f90c65d4173a93537.jpg"},
{id:"roundcross-hat",name:"Roundcross Hat",cat:"Accessories",price:96,img:"https://i.pinimg.com/736x/2a/be/fe/2abefe8f2474d493dd02fbb2f4a636a1.jpg"},
{id:"leather-loafer",name:"Black Leather Loafer",cat:"Shoes",price:33,img:"https://i.pinimg.com/736x/e3/78/23/e37823d5b4396239a7324c2db863d238.jpg"},
{id:"hoob-top",name:"Hoob Design Top",cat:"Women",price:25,img:"https://i.pinimg.com/736x/69/53/5d/69535dee69e1ca455e53b3eb8567e259.jpg"},
{id:"sweatvest",name:"Cotton Sweatvest",cat:"Men",price:80,img:"https://i.pinimg.com/736x/04/d1/40/04d140a7f194fd83c37c8e6ea129e223.jpg"},
{id:"black-agbada",name:"Black Agbada Style",cat:"Men",price:96,img:"https://i.pinimg.com/736x/90/54/5f/90545f468c109675c6d474ffc7114efc.jpg"},
{id:"light-jacket",name:"Black Light Jacket",cat:"Men",price:33,img:"https://i.pinimg.com/736x/2a/12/83/2a128368326ef429ce83a35f4222736b.jpg"},
{id:"silk-trouser",name:"Silk Black Trouser",cat:"Women",price:25,img:"https://i.pinimg.com/736x/d2/83/29/d28329666b30d611a760b97ef579cb0d.jpg"},
{id:"leather-backpack",name:"Black Leather Backpack",cat:"Accessories",price:80,img:"https://i.pinimg.com/736x/d3/a3/85/d3a3854ca3367486c35a9f6edfff8c0d.jpg"},
{id:"heart-bracelet",name:"Diamond Heart Bracelet",cat:"Accessories",price:96,img:"https://i.pinimg.com/736x/6d/e6/88/6de6883fd21cb04289422c912a417d4b.jpg"},
{id:"green-snickers",name:"White & Green Snickers",cat:"Shoes",price:33,img:"https://i.pinimg.com/736x/17/c1/0e/17c10e59348998b9680fb0c1524fd19f.jpg"},
{id:"gold-bracelet",name:"Gold Luxury Bracelet Set",cat:"Accessories",price:25,img:"https://i.pinimg.com/736x/07/f7/44/07f744a523dcdd750c0e15ea9c29b5af.jpg"},
{id:"leather-belt",name:"Black Leather Belt",cat:"Accessories",price:80,img:"https://i.pinimg.com/736x/8b/d5/86/8bd586994e1d6b82447eaa289df3c234.jpg"},
{id:"frenzy-gown",name:"Black Frenzy Crust Gown",cat:"Women",price:125,img:"https://i.pinimg.com/736x/57/4a/89/574a895a6c9e51143f08e00b784cb85b.jpg"},
{id:"fashion-jacket",name:"Men's Fashion Jacket",cat:"Men",price:139,img:"https://i.pinimg.com/736x/04/a4/0b/04a40b4c1cf1c6dec040da0c12a77147.jpg"}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>KOVA_CONFIG.currency+n.toFixed(2);
const ICON={bag:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
search:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
menu:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
trash:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2m-8 0 1 13h8l1-13"/></svg>',
check:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
truck:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
shield:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 5 5.5v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10v-5L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>',
refresh:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/></svg>',
spark:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>',
card:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/></svg>',
bank:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m3 9 9-5 9 5M5 10v8m4.5-8v8m5-8v8M19 10v8M3 20h18"/></svg>'};
/* Cart */
const Cart={key:"kova_cart_v2",read(){try{return JSON.parse(localStorage.getItem(this.key))||[]}catch{return[]}},write(c){localStorage.setItem(this.key,JSON.stringify(c));renderBadge()},
add(id,size="M",qty=1){const c=this.read(),k=id+"|"+size,f=c.find(i=>i.k===k);f?f.qty+=qty:c.push({k,id,size,qty});this.write(c);toast("Added to bag");openDrawer()},
setQty(k,q){let c=this.read();c=q<=0?c.filter(i=>i.k!==k):c.map(i=>i.k===k?{...i,qty:Math.min(q,20)}:i);this.write(c)},
clear(){this.write([])},
lines(){return this.read().map(i=>({...i,p:PRODUCTS.find(p=>p.id===i.id)})).filter(i=>i.p)},
totals(){const sub=this.lines().reduce((s,i)=>s+i.p.price*i.qty,0);const del=sub===0||sub>=KOVA_CONFIG.freeDeliveryOver?0:KOVA_CONFIG.deliveryFee;return{sub,del,total:sub+del,count:this.lines().reduce((s,i)=>s+i.qty,0)}}};
function toast(msg){if(typeof document==="undefined"||!document.createElement)return;let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.append(t)}t.innerHTML=ICON.check+msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2600)}
function renderBadge(){const n=Cart.totals().count;$$(".cart-count").forEach(b=>{b.textContent=n;b.style.display=n?"grid":"none"})}
function lineHTML(i){return `<div class="line"><img src="${i.p.img}" alt="${i.p.name}"><div><b>${i.p.name}</b><div style="color:var(--muted);font-size:.88rem">Size ${i.size} · ${money(i.p.price)}</div><div class="qty"><button onclick="Cart.setQty('${i.k}',${i.qty-1});refreshCart()">−</button>${i.qty}<button onclick="Cart.setQty('${i.k}',${i.qty+1});refreshCart()">+</button></div></div><div style="text-align:right"><b>${money(i.p.price*i.qty)}</b><br><button class="iconbtn" style="width:36px;height:36px;margin-top:8px" aria-label="Remove" onclick="Cart.setQty('${i.k}',0);refreshCart()">${ICON.trash}</button></div></div>`}
function summaryHTML(){const t=Cart.totals();return `<div class="sumrow"><span>Subtotal</span><span>${money(t.sub)}</span></div><div class="sumrow"><span>Delivery ${t.del===0&&t.sub?"(free over "+money(KOVA_CONFIG.freeDeliveryOver)+")":""}</span><span>${t.del?money(t.del):"FREE"}</span></div><div class="sumrow total"><span>Total</span><span>${money(t.total)}</span></div>`}
function refreshCart(){renderBadge();const d=$("#drawer-items");if(d){const L=Cart.lines();d.innerHTML=L.length?L.map(lineHTML).join(""):`<div class="empty">${ICON.bag}<h3>Your bag is empty</h3><p>Beautiful pieces are waiting in the shop.</p><a class="btn" href="shop.html">Shop now</a></div>`;$("#drawer-summary").innerHTML=L.length?summaryHTML()+`<a class="btn" style="width:100%;justify-content:center;margin-top:14px" href="checkout.html">Checkout securely</a><a class="btn ghost" style="width:100%;justify-content:center;margin-top:9px" href="cart.html">View bag</a>`:""}
const c=$("#cart-items");if(c){const L=Cart.lines();c.innerHTML=L.length?L.map(lineHTML).join(""):`<div class="empty">${ICON.bag}<h3>Your bag is empty</h3><p>Add something you love from the shop.</p><a class="btn" href="shop.html">Continue shopping</a></div>`;$("#cart-summary").innerHTML=L.length?summaryHTML()+`<a class="btn" style="width:100%;justify-content:center;margin-top:14px" href="checkout.html">Proceed to checkout</a>`:""}}
function openDrawer(){if(typeof document==="undefined")return;$(".drawer")?.classList.add("open");refreshCart()}function closeDrawer(){$(".drawer")?.classList.remove("open")}
function cardHTML(p){return `<article class="card"><a href="product.html?id=${p.id}"><div class="ph"><img loading="lazy" src="${p.img}" alt="${p.name}"></div></a><div class="body"><span class="cat">${p.cat}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="row"><span class="price">${money(p.price)}</span><button class="add" onclick="Cart.add('${p.id}')">${ICON.bag} Add</button></div></div></article>`}
function skeleton(n=8){return Array.from({length:n},()=>`<div class="skel"><div class="a"></div><div class="b"></div><div class="c"></div></div>`).join("")}
function mountChrome(active=""){document.body.insertAdjacentHTML("afterbegin",`<div class="topbar">Free delivery on orders over ${money(KOVA_CONFIG.freeDeliveryOver)} · New pieces weekly</div><header><div class="nav"><a class="logo" href="index.html"><img src="images/white-logo.jpg" alt="KOVA logo">KOVA</a><nav id="mainnav">${[["Home","index.html"],["Shop","shop.html"],["About","about.html"],["Blog","blogs.html"],["Orders","orders.html"]].map(([t,h])=>`<a class="${active===t?"active":""}" href="${h}">${t}</a>`).join("")}</nav><button class="iconbtn" aria-label="Search" onclick="location.href='shop.html#search'">${ICON.search}</button><button class="iconbtn" aria-label="Open bag" onclick="openDrawer()">${ICON.bag}<span class="badge cart-count">0</span></button><button class="iconbtn" aria-label="Menu" onclick="document.getElementById('mainnav').classList.toggle('open')">${ICON.menu}</button></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<div class="drawer"><div class="scrim" onclick="closeDrawer()"></div><aside class="panel"><header><h3 style="margin:0">Your bag</h3><button class="iconbtn" aria-label="Close bag" onclick="closeDrawer()">${ICON.x}</button></header><div class="items" id="drawer-items"></div><footer id="drawer-summary"></footer></aside></div>
<footer class="site"><div class="wrap"><div class="cols4"><div><a class="logo" href="index.html" style="color:#fff"><img src="images/white-logo.jpg" alt="KOVA logo">KOVA</a><p style="color:#cbbfb2;line-height:1.7">Fashion pieces chosen to make you feel confident, every day.</p></div><div><h4>Shop</h4><a href="shop.html">All products</a><a href="shop.html?cat=Women">Women</a><a href="shop.html?cat=Men">Men</a><a href="shop.html?cat=Shoes">Shoes</a></div><div><h4>Help</h4><a href="cart.html">Your bag</a><a href="checkout.html">Checkout</a><a href="orders.html">Your orders</a><a href="about.html">About KOVA</a></div><div><h4>Payments</h4><p style="color:#cbbfb2;line-height:1.7">Paystack · Bank transfer · Stripe<br>Secure checkout, honest order status.</p></div></div><p style="color:#8d8175;margin-top:34px">© ${new Date().getFullYear()} KOVA. All rights reserved.</p></div></footer>`);renderBadge();refreshCart()}
/* Checkout */
function validateCheckout(f){const v=n=>f.elements[n].value.trim();const errs={};
if(v("name").length<3)errs.name="Enter your full name";
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")))errs.email="Enter a valid email";
if(v("phone").replace(/\D/g,"").length<10)errs.phone="Enter a valid phone number";
if(v("address").length<8)errs.address="Enter your delivery address";
if(v("city").length<2)errs.city="Enter your city";
return errs}
function placeOrder(method){const f=$("#checkout-form"),errs=validateCheckout(f);
$$(".field").forEach(el=>el.classList.remove("bad"));
Object.keys(errs).forEach(k=>{const el=f.elements[k].closest(".field");el.classList.add("bad");el.querySelector(".err").textContent=errs[k]});
if(Object.keys(errs).length){toast("Please fix the highlighted fields");return}
if(!Cart.lines().length){toast("Your bag is empty");return}
const btn=$("#place-order");btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Creating order…';
setTimeout(()=>{const t=Cart.totals();const order={ref:"KOVA-"+Date.now().toString(36).toUpperCase(),date:new Date().toISOString(),method,status:"pending_payment",customer:Object.fromEntries(new FormData(f)),items:Cart.lines().map(i=>({name:i.p.name,size:i.size,qty:i.qty,price:i.p.price})),...t};
const orders=JSON.parse(localStorage.getItem("kova_orders")||"[]");orders.unshift(order);localStorage.setItem("kova_orders",JSON.stringify(orders));Cart.clear();
$("#checkout-main").innerHTML=`<div class="box" style="text-align:center;padding:48px 28px"><div style="color:var(--brand2)">${ICON.check}</div><h2>Order created — payment pending</h2><p class="lead">Reference <b>${order.ref}</b> · Total <b>${money(order.total)}</b><br>${method==="bank"?"Transfer to the bank details shown at checkout, then send your receipt with this reference.":method==="paystack"?"Paystack is not connected yet — add your public key in kova.js to enable live payment. Your order is saved as pending, not paid.":"Stripe is not connected yet — add your publishable key in kova.js to enable live card payment. Your order is saved as pending, not paid."}</p><a class="btn" href="orders.html">View my orders</a> <a class="btn ghost" href="shop.html">Continue shopping</a></div>`;window.scrollTo({top:0,behavior:"smooth"})},900)}
if(typeof module!=="undefined")module.exports={PRODUCTS,Cart,validateCheckout,KOVA_CONFIG};
