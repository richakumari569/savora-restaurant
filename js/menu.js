const dishes = [
  {id:1,name:"Truffle Mushroom",category:"Starters",price:420,rating:"4.9",tag:"SIGNATURE",desc:"Wild mushrooms, toasted sourdough, truffle cream.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Burrata & Tomato",category:"Starters",price:480,rating:"4.8",tag:"FRESH",desc:"Creamy burrata, heirloom tomatoes, basil oil.",image:"https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Charred Prawn",category:"Starters",price:560,rating:"4.9",tag:"CHEF'S PICK",desc:"Fire-charred prawns, citrus butter, garden herbs.",image:"https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Wild Mushroom Pasta",category:"Main Course",price:590,rating:"4.9",tag:"POPULAR",desc:"Hand-cut pasta, forest mushrooms, parmesan.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Herb Roast Chicken",category:"Main Course",price:680,rating:"4.8",tag:"",desc:"Free-range chicken, roasted vegetables, jus.",image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Garden Risotto",category:"Main Course",price:520,rating:"4.7",tag:"VEGETARIAN",desc:"Arborio rice, seasonal vegetables, aged parmesan.",image:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"SAVORA Margherita",category:"Pizza",price:520,rating:"4.9",tag:"CLASSIC",desc:"San Marzano tomato, mozzarella, basil, olive oil.",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Smoked Pepperoni",category:"Pizza",price:620,rating:"4.8",tag:"POPULAR",desc:"Spiced pepperoni, smoked mozzarella, chilli honey.",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85"},
  {id:9,name:"Classic Cheeseburger",category:"Burgers",price:560,rating:"4.8",tag:"",desc:"Aged cheddar, caramelised onion, house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"},
  {id:10,name:"Dark Chocolate Tart",category:"Desserts",price:390,rating:"4.9",tag:"SIGNATURE",desc:"70% dark chocolate, sea salt, vanilla cream.",image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85"},
  {id:11,name:"Burnt Cheesecake",category:"Desserts",price:360,rating:"4.8",tag:"POPULAR",desc:"Silky baked cheesecake, berry compote.",image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85"},
  {id:12,name:"Citrus Fizz",category:"Drinks",price:220,rating:"4.7",tag:"",desc:"Fresh citrus, mint, soda and a touch of ginger.",image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85"}
];

const categoryContainer=document.getElementById("categories");
const grid=document.getElementById("menuGrid");
const search=document.getElementById("menuSearch");
const empty=document.getElementById("emptyMenu");
let activeCategory="All";

const categories=["All",...new Set(dishes.map(d=>d.category))];
categoryContainer.innerHTML=categories.map(c=>`<button class="category-btn ${c==="All"?"active":""}" data-category="${c}">${c}</button>`).join("");

function renderMenu(){
  const term=search.value.trim().toLowerCase();
  const filtered=dishes.filter(d=>
    (activeCategory==="All"||d.category===activeCategory) &&
    (!term||`${d.name} ${d.description||""} ${d.category} ${d.desc}`.toLowerCase().includes(term))
  );
  grid.innerHTML=filtered.map(d=>`
    <article class="menu-card">
      <div class="menu-image-wrap">
        <img class="menu-image" src="${d.image}" alt="${d.name}" loading="lazy">
        ${d.tag?`<span class="menu-tag">${d.tag}</span>`:""}
      </div>
      <div class="menu-info">
        <div class="menu-name-row"><h2 class="menu-name">${d.name}</h2><span class="menu-price">₹${d.price}</span></div>
        <p class="menu-desc">${d.desc}</p>
        <div class="menu-bottom"><span class="rating">★★★★★ ${d.rating}</span><button class="add-btn" data-add="${d.id}">Add to cart</button></div>
      </div>
    </article>`).join("");
  empty.hidden=filtered.length!==0;
}
categoryContainer.addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");
  if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".category-btn").forEach(b=>b.classList.toggle("active",b===btn));
  renderMenu();
});
search.addEventListener("input",renderMenu);

grid.addEventListener("click",e=>{
  const btn=e.target.closest("[data-add]");
  if(!btn)return;
  const dish=dishes.find(d=>d.id===Number(btn.dataset.add));
  let cart=window.savora.getCart();
  const existing=cart.find(i=>i.id===dish.id);
  if(existing) existing.quantity+=1;
  else cart.push({id:dish.id,name:dish.name,price:dish.price,image:dish.image,quantity:1});
  localStorage.setItem("savoraCart",JSON.stringify(cart));
  window.savora.updateCartCount();
  window.savora.showToast(`${dish.name} added to your cart`);
});
renderMenu();
