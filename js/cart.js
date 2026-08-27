const cartLayout=document.getElementById("cartLayout");
function renderCart(){
  const cart=window.savora.getCart();
  if(!cart.length){
    cartLayout.innerHTML=`<div class="empty-cart"><div class="icon">✦</div><h2>Your cart is waiting.</h2><p>Add something delicious from our menu.</p><a class="btn" href="menu.html">Explore menu <span>↗</span></a></div>`;
    return;
  }
  const subtotal=cart.reduce((s,i)=>s+i.price*i.quantity,0);
  const service=Math.round(subtotal*.05);
  const total=subtotal+service;
  cartLayout.innerHTML=`<div class="cart-items">${cart.map(i=>`
    <article class="cart-item">
      <img src="${i.image}" alt="${i.name}">
      <div><h3>${i.name}</h3><p>₹${i.price} each</p>
        <div class="quantity"><button data-dec="${i.id}" aria-label="Decrease">−</button><span>${i.quantity}</span><button data-inc="${i.id}" aria-label="Increase">+</button></div>
        <br><button class="remove" data-remove="${i.id}">Remove</button>
      </div>
      <span class="cart-price">₹${i.price*i.quantity}</span>
    </article>`).join("")}</div>
    <aside class="summary"><p class="eyebrow">ORDER SUMMARY</p><h2>Almost there.</h2>
      <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
      <div class="summary-row"><span>Service charge</span><span>₹${service}</span></div>
      <div class="summary-row summary-total"><span>Total</span><span>₹${total}</span></div>
      <a class="btn" href="reservation.html">Continue <span>→</span></a>
      <a class="text-link" style="margin-top:22px" href="menu.html">Add more dishes <span>→</span></a>
    </aside>`;
}
cartLayout.addEventListener("click",e=>{
  const cart=window.savora.getCart();
  const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-remove]");
  if(inc){const x=cart.find(i=>i.id===Number(inc.dataset.inc));x.quantity++}
  if(dec){const x=cart.find(i=>i.id===Number(dec.dataset.dec));x.quantity--;if(x.quantity<1)cart.splice(cart.indexOf(x),1)}
  if(rem){const idx=cart.findIndex(i=>i.id===Number(rem.dataset.remove));cart.splice(idx,1)}
  if(inc||dec||rem){localStorage.setItem("savoraCart",JSON.stringify(cart));window.savora.updateCartCount();renderCart();}
});
renderCart();
