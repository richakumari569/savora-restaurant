const form=document.getElementById("reservationForm");
const dateInput=document.getElementById("bookingDate");
const formMessage=document.getElementById("formMessage");
const modal=document.getElementById("confirmationModal");
const confirmationInfo=document.getElementById("confirmationInfo");
const mySection=document.getElementById("myReservationSection");
const myReservation=document.getElementById("myReservation");

function localDateString(){
  const d=new Date();
  const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}
dateInput.min=localDateString();

function getReservation(){
  try{return JSON.parse(localStorage.getItem("savoraReservation"))||null}catch{return null}
}
function setMessage(text){
  formMessage.textContent=text;
  formMessage.classList.add("show");
}
function clearMessage(){formMessage.textContent="";formMessage.classList.remove("show")}
function generateId(){
  return "SVR"+Math.floor(1000+Math.random()*9000);
}
function formatDate(value){
  return new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long",year:"numeric"}).format(new Date(value+"T00:00:00"));
}
function saveReservation(data){localStorage.setItem("savoraReservation",JSON.stringify(data));}
function openModal(data){
  confirmationInfo.innerHTML=`
    <div><strong>Date</strong>${formatDate(data.date)}</div>
    <div><strong>Time</strong>${data.time}</div>
    <div><strong>Guests</strong>${data.guests}</div>`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");renderReservation();}
function renderReservation(){
  const r=getReservation();
  if(!r){mySection.hidden=true;return}
  mySection.hidden=false;
  myReservation.innerHTML=`
    <div class="reservation-card">
      <div>
        <p class="eyebrow">MY RESERVATION</p>
        <span class="reservation-id">${r.id}</span>
        <h2>${r.name}, your table is booked.</h2>
        <div class="reservation-meta">
          <div><strong>Date</strong>${formatDate(r.date)}</div>
          <div><strong>Time</strong>${r.time}</div>
          <div><strong>Guests</strong>${r.guests}</div>
          <div><strong>Phone</strong>${r.phone}</div>
        </div>
      </div>
      <button class="cancel-btn" id="cancelReservation">Cancel reservation</button>
    </div>`;
}
form.addEventListener("submit",e=>{
  e.preventDefault();clearMessage();
  const name=document.getElementById("guestName").value.trim();
  const phone=document.getElementById("guestPhone").value.trim();
  const email=document.getElementById("guestEmail").value.trim();
  const date=document.getElementById("bookingDate").value;
  const time=document.getElementById("bookingTime").value;
  const guests=document.getElementById("guestCount").value;
  const special=document.getElementById("specialRequest").value.trim();

  if(name.length<2)return setMessage("Please enter your full name.");
  if(!/^[+]?[\d\s()-]{10,18}$/.test(phone))return setMessage("Please enter a valid phone number.");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return setMessage("Please enter a valid email address.");
  if(!date)return setMessage("Please select a date.");
  if(date<localDateString())return setMessage("Please choose a future date.");
  if(!time)return setMessage("Please select a dining time.");
  if(!guests)return setMessage("Please select the number of guests.");

  const data={id:generateId(),name,phone,email,date,time,guests:Number(guests),special,createdAt:new Date().toISOString()};
  saveReservation(data);
  form.reset();dateInput.min=localDateString();
  openModal(data);
});
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeModal));
document.getElementById("modalDone").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeModal()});
myReservation.addEventListener("click",e=>{
  if(e.target.id!=="cancelReservation")return;
  if(confirm("Cancel your SAVORA reservation?")){
    localStorage.removeItem("savoraReservation");
    renderReservation();
    window.savora.showToast("Reservation cancelled");
  }
});
renderReservation();
