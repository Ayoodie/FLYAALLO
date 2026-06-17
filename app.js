// ==========================
// PRODUCTS
// ==========================
const products = [
  {id:0,name:"All Stonewash",price:20400,image:"images/f..jpg"},
  {id:1,name:"FLY BASIC BAGGY BANTS SS25",price:15325,image:"images/o.jpg"},
  {id:2,name:"FLY BASIC BAGGY BANTS SS25",price:15325,image:"images/r.jpg"},
  {id:3,name:"FLY BASIC BAGGY BANTS SS25",price:15325,image:"images/w.jpg"},
  {id:4,name:"FLY BASIC BAGGY BANTS SS25",price:15325,image:"images/y.jpg"},
  {id:5,name:"FLY BASIC BAGGY BANTS SS25",price:15325,image:"images/z.jpg"},
  {id:6,name:"FLY BADDIE",price:15325,image:"images/55.jpg"},
  {id:7,name:"FLY BADDIE",price:15325,image:"images/77.jpg"},
  {id:8,name:"FLY STONEWASH",price:25000,image:"images/99.jpg"},
  {id:9,name:"FLY STONEWASH",price:25000,image:"images/98.jpg"},
  {id:10,name:"FIREFLY SCARFS",price:10250,image:"images/66.jpg"},
  {id:11,name:"FIREFLY SCARFS",price:10250,image:"images/67.jpg"},
  {id:12,name:"FLY SPLASH TEES",price:15325,image:"images/200.jpg"},
   {id:13,name:"FLY SPLASH TEES",price:15325,image:"images/56.jpg"},
  {id:14,name:"BAGGY HOODIES",price:20400,image:"images/93.jpg"},
  {id:15,name:"BAGGY HOODIES",price:20400,image:"images/94.jpg"},
  {id:16,name:"BAGGY HOODIES",price:20400,image:"images/95.jpg"},
   {id:17,name:"FLY BADDIE",price:10250,image:"images/45.jpg"},
   {id:18,name:"FLY BADDIE TOP",price:10250,image:"images/44.jpg"},
   {id:19,name:"FLY TRUCKER CAP",price:6250,image:"images/cap.jpg"}



];

// ==========================
// CART
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ==========================
// LOAD PRODUCTS
// ==========================
function loadProducts(){
  let box = document.getElementById("products");
  if(!box) return;

  let html = "";

  products.forEach(p=>{
    html += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₦${p.price}</p>
        <button onclick="viewProduct(${p.id})" class="btn">View</button>
      </div>
    `;
  });

  box.innerHTML = html;
}

// ==========================
// VIEW PRODUCT
// ==========================
function viewProduct(id){
  localStorage.setItem("p", id);
  window.location = "product.html";
}

// ==========================
// LOAD SINGLE PRODUCT
// ==========================
if(document.getElementById("product-img")){
  let id = localStorage.getItem("p");
  let p = products[id];

  if(p){
    document.getElementById("product-img").src = p.image;
    document.getElementById("product-name").innerText = p.name;
    document.getElementById("product-price").innerText = "₦" + p.price;
  }
}

// ==========================
// ADD TO CART
// ==========================
function addToCart(){
  let id = localStorage.getItem("p");

  if(id === null){
    alert("No product selected");
    return;
  }

  let product = products[id];
  let sizeEl = document.getElementById("size");
  let size = sizeEl ? sizeEl.value : "M";

  let existing = cart.find(item => item.id == id && item.size == size);

  if(existing){
    existing.qty += 1;
  } else {
    cart.push({
      id: id,
      name: product.name,
      price: product.price,
      size: size,
      qty: 1
    });
  }

  saveCart();
  alert("Added to cart ✅");
}

// ==========================
// CART OPEN/CLOSE
// ==========================
function openCart(){
  let cartEl = document.getElementById("cart");
  if(cartEl){
    cartEl.classList.add("active");
    renderCart();
  }
}

function closeCart(){
  let cartEl = document.getElementById("cart");
  if(cartEl){
    cartEl.classList.remove("active");
  }
}

// ==========================
// RENDER CART
// ==========================
function renderCart(){
  let box = document.getElementById("cart-items");
  if(!box) return;

  let html = "";
  let total = 0;

  cart.forEach((item, index)=>{
    total += item.price * item.qty;

    html += `
      <div class="cart-item">
        <img src="${products[item.id].image}">
        
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>Size: ${item.size}</p>

          <div class="qty">
            <button onclick="changeQty(${index}, 'dec')">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index}, 'inc')">+</button>
          </div>

          <p>₦${item.price * item.qty}</p>
        </div>

        <button class="remove" onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });

  box.innerHTML = html;

  let totalEl = document.getElementById("total");
 const deliveryFee = 5000;

if(totalEl){
  totalEl.innerText = total + deliveryFee;
}
}

// ==========================
// CHANGE QTY
// ==========================
function changeQty(index, type){
  if(type === "inc"){
    cart[index].qty++;
  } else {
    cart[index].qty--;
    if(cart[index].qty <= 0){
      cart.splice(index,1);
    }
  }

  saveCart();
  renderCart();
}

// ==========================
// REMOVE ITEM
// ==========================
function removeItem(index){
  cart.splice(index,1);
  saveCart();
  renderCart();
}

// ==========================
// GO TO CHECKOUT
// ==========================
function payNow(){
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location = "checkout.html";
}

// ==========================
// CHECKOUT SUMMARY
// ==========================
if(document.getElementById("summary")){
  let cartData = JSON.parse(localStorage.getItem("cart")) || [];

  let html = "<h3>Order Summary</h3>";
  let total = 0;

  cartData.forEach(item=>{
    total += item.price * item.qty;
    html += `<p>${item.name} (${item.qty}) - ₦${item.price * item.qty}</p>`;
  });

  const deliveryFee = 5000;
const finalTotal = total + deliveryFee;

html += `
<p>Delivery Fee: ₦${deliveryFee}</p>
<h4>Total: ₦${finalTotal}</h4>
`;
  document.getElementById("summary").innerHTML = html;
}

// ==========================
// WHATSAPP FUNCTION
// ==========================
function sendOrderToWhatsApp(order){

  let message = "🛒 *NEW ORDER* %0A%0A";

  message += "👤 Name: " + order.name + "%0A";
  message += "📞 Phone: " + order.phone + "%0A";
  message += "📍 Address: " + order.address + "%0A%0A";

  message += "📦 Items:%0A";

  order.cart.forEach(item=>{
    message += `- ${item.name} x${item.qty} (Size: ${item.size}) - ₦${item.price * item.qty}%0A`;
  });

  message += "%0A🚚 Delivery Fee: ₦5,000";
message += "%0A💰 Total: ₦" + order.total;

  let phone = "2347039972218"; // 🔥 PUT YOUR NUMBER HERE

  let url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
}

// ==========================
// PAYSTACK PAYMENT
// ==========================
function proceedPayment(){

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  let cartData = JSON.parse(localStorage.getItem("cart")) || [];

 let total = 0;

cartData.forEach(item=>{
  total += item.price * item.qty;
});

const deliveryFee = 5000;
total += deliveryFee;

  if(!name || !phone || !address){
    alert("Fill all details");
    return;
  }

  var handler = PaystackPop.setup({
    key: "pk_live_a9ac390557ec608fdbb1481a64e75164c333282c",
    email: "adewoyinjjo@gmail.com",
    amount: total * 100,
    currency: "NGN",

    callback: function(response){

      let order = {
        name: name,
        phone: phone,
        address: address,
        cart: cartData,
        total: total
      };

      // 🔥 SEND TO WHATSAPP
      sendOrderToWhatsApp(order);

      alert("Payment successful ✅");
    },

    onClose: function(){
      alert("Payment cancelled");
    }
  });

  handler.openIframe();
}

// ==========================
// DARK MODE
// ==========================
function toggleDark(){
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

if(localStorage.getItem("darkMode") === "true"){
  document.body.classList.add("dark");
}

// ==========================
// HERO SLIDER
// ==========================
let heroImages = [
  "images/51.jpg",
  "images/hero2.jpg",
  "images/hero3.jpg"
];

let heroIndex = 0;

function changeHero(){
  let img = document.getElementById("slide");
  if(!img) return;

  heroIndex = (heroIndex + 1) % heroImages.length;
  img.src = heroImages[heroIndex];
}

setInterval(changeHero, 3000);

// ==========================
// INIT
// ==========================
window.onload = loadProducts;

function orderWhatsApp(){

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  let cartData = JSON.parse(localStorage.getItem("cart")) || [];

  if(cartData.length === 0){
    alert("Your cart is empty");
    return;
  }

  let total = 0;

  let message = "🛒 *FLYAALLO ORDER* %0A%0A";

  message += "👤 Name: " + name + "%0A";
  message += "📞 Phone: " + phone + "%0A";
  message += "📍 Address: " + address + "%0A%0A";

  message += "📦 Items:%0A";

  cartData.forEach(item=>{
    total += item.price * item.qty;

    message += `• ${item.name} x${item.qty} (Size: ${item.size}) - ₦${item.price * item.qty}%0A`;
  });

  total += 5000;

  message += "%0A🚚 Delivery Fee: ₦5,000";
  message += "%0A💰 Total: ₦" + total;

  let businessPhone = "2347039972218";

  window.location.href =
    `https://wa.me/${businessPhone}?text=${message}`;
}
