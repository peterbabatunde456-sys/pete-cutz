document.documentElement.classList.add("js");

// ---- Edit these ----
var PHONE = "2347047207829"; // WhatsApp number, country code first, no + or spaces
var OPEN = 10;               // opens at 10am (24-hour clock)
var CLOSE = 18;              // closes at 6pm
// --------------------

// Fade items in as they scroll into view
function reveal(el){
  el.classList.add("in");
  setTimeout(function(){ el.style.transitionDelay = "0s"; }, 1200); // so hover effects aren't delayed
}
if ("IntersectionObserver" in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){ reveal(e.target); io.unobserve(e.target); }
    });
  }, {threshold: 0.15});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
} else {
  document.querySelectorAll(".reveal").forEach(reveal);
}

// Current hour in Nigeria, whatever the visitor's own time zone is
function lagosHour(d){
  var parts = new Intl.DateTimeFormat("en-US", {timeZone:"Africa/Lagos", hour:"numeric", hour12:false}).formatToParts(d);
  return parseInt(parts.filter(function(p){return p.type==="hour"})[0].value, 10) % 24;
}
function h12(h){ return (h % 12 || 12) + (h < 12 ? "am" : "pm"); }

// Open-now badge
var hourNow = lagosHour(new Date());
var isOpen = hourNow >= OPEN && hourNow < CLOSE;
var status = document.getElementById("status");
document.getElementById("statusText").textContent = isOpen ? "Open now, until " + h12(CLOSE) : "Closed right now";
if (isOpen) status.classList.add("open");

// Day and time pickers: next 7 days, today only if there are slots left
var daySel = document.getElementById("day");
var timeSel = document.getElementById("time");
for (var i = 0; i < 7; i++){
  if (i === 0 && hourNow + 1 >= CLOSE) continue;
  var d = new Date(Date.now() + i * 864e5);
  var label = (i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-NG", {weekday:"long", timeZone:"Africa/Lagos"})) +
    ", " + d.toLocaleDateString("en-NG", {day:"numeric", month:"short", timeZone:"Africa/Lagos"});
  var o = document.createElement("option");
  o.textContent = label;
  o.dataset.today = i === 0 ? "1" : "0";
  daySel.appendChild(o);
}
function fillTimes(){
  timeSel.innerHTML = "";
  var isToday = daySel.options[daySel.selectedIndex].dataset.today === "1";
  var start = isToday ? Math.max(OPEN, lagosHour(new Date()) + 1) : OPEN;
  for (var h = start; h < CLOSE; h++){
    var o = document.createElement("option");
    o.textContent = h12(h);
    timeSel.appendChild(o);
  }
}
daySel.addEventListener("change", fillTimes);
fillTimes();

// "Book this" on a service card picks that service in the form
var serviceSel = document.getElementById("service");
document.querySelectorAll("[data-service]").forEach(function(a){
  a.addEventListener("click", function(){ serviceSel.value = a.dataset.service; });
});

// WhatsApp
function wa(text){ return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }
document.getElementById("waTop").href = wa("Hi Pete Cutz, I'd like to book.");
document.getElementById("bf").addEventListener("submit", function(e){
  e.preventDefault();
  var msg = "Hi Pete Cutz, I'd like to book.\n" +
    "Name: " + document.getElementById("name").value + "\n" +
    "Service: " + serviceSel.value + "\n" +
    "When: " + daySel.value + " at " + timeSel.value;
  window.open(wa(msg), "_blank", "noopener");
});

// Gallery: show the photos, mark missing ones, open the big view
var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
var lb = document.getElementById("lightbox");
var lbImg = document.getElementById("lbImg");
var lbCap = document.getElementById("lbCap");
var current = 0;

tiles.forEach(function(t, i){
  var probe = new Image();
  probe.onload = function(){ t.style.setProperty("--photo", "url('" + t.dataset.img + "')"); };
  probe.onerror = function(){ t.classList.add("empty"); };
  probe.src = t.dataset.img;
  t.addEventListener("click", function(){
    if (!t.classList.contains("empty")) showPhoto(i);
  });
});

function showPhoto(i){
  current = i;
  lbImg.src = tiles[i].dataset.img;
  lbImg.alt = tiles[i].dataset.alt;
  lbCap.textContent = tiles[i].dataset.alt;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}
function step(dir){
  var n = tiles.length, i = current;
  for (var k = 0; k < n; k++){
    i = (i + dir + n) % n;
    if (!tiles[i].classList.contains("empty")) return showPhoto(i);
  }
}
function closePhoto(){ lb.hidden = true; document.body.style.overflow = ""; }

document.querySelector(".lb-close").addEventListener("click", closePhoto);
document.querySelector(".lb-nav.prev").addEventListener("click", function(){ step(-1); });
document.querySelector(".lb-nav.next").addEventListener("click", function(){ step(1); });
lb.addEventListener("click", function(e){ if (e.target === lb) closePhoto(); });
document.addEventListener("keydown", function(e){
  if (lb.hidden) return;
  if (e.key === "Escape") closePhoto();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});