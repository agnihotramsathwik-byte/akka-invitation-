const weddingDate = new Date(2027, 1, 11, 0, 0, 0);
const calendar = document.getElementById("calendar");
const weekdays = ["Su","Mo","Tu","We","Th","Fr","Sa"];
weekdays.forEach(d => { const el=document.createElement("div"); el.className="weekday"; el.textContent=d; calendar.appendChild(el); });
const firstDay = new Date(2027,1,1).getDay();
const daysInMonth = new Date(2027,2,0).getDate();
for(let i=0;i<firstDay;i++) calendar.appendChild(document.createElement("div"));
for(let d=1;d<=daysInMonth;d++){
  const el=document.createElement("div"); el.textContent=d;
  if(d===11) el.className="wedding-day";
  calendar.appendChild(el);
}
function updateCountdown(){
 const now=new Date(); const diff=weddingDate-now;
 const out=document.getElementById("countdown");
 if(diff<=0){out.textContent="The celebration day is here!";return;}
 const days=Math.floor(diff/86400000), hours=Math.floor(diff/3600000)%24, mins=Math.floor(diff/60000)%60, secs=Math.floor(diff/1000)%60;
 out.textContent=`${days} days · ${hours} hours · ${mins} minutes · ${secs} seconds to go`;
}
updateCountdown(); setInterval(updateCountdown,1000);
document.getElementById("enterInvite").addEventListener("click",()=>document.getElementById("our-invitation").scrollIntoView({behavior:"smooth"}));
const petals=document.querySelector(".petals");
function makePetal(){
 const p=document.createElement("span"); p.className="petal"; p.textContent=["✿","❀","✽"][Math.floor(Math.random()*3)];
 p.style.left=Math.random()*100+"%"; p.style.animationDuration=(5+Math.random()*5)+"s"; p.style.fontSize=(12+Math.random()*14)+"px";
 petals.appendChild(p); setTimeout(()=>p.remove(),10500);
}
setInterval(makePetal,650);
document.getElementById("addCalendar").addEventListener("click",()=>{
 const start="20270211", end="20270212";
 const ics=`BEGIN:VCALENDAR\\nVERSION:2.0\\nBEGIN:VEVENT\\nDTSTART;VALUE=DATE:${start}\\nDTEND;VALUE=DATE:${end}\\nSUMMARY:Dharani and Nikhil Wedding\\nLOCATION:M Convention, Tenali, Andhra Pradesh\\nEND:VEVENT\\nEND:VCALENDAR`;
 const blob=new Blob([ics],{type:"text/calendar"}), url=URL.createObjectURL(blob), a=document.createElement("a");
 a.href=url;a.download="Dharani-Nikhil-Wedding.ics";a.click();URL.revokeObjectURL(url);
});
document.getElementById("rsvpForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("guestName").value.trim();
 const attendance=document.getElementById("attendance").value;
 const count=document.getElementById("guestCount").value;
 const message=`Wedding RSVP for Dharani & Nikhil%0AName: ${encodeURIComponent(name)}%0AResponse: ${encodeURIComponent(attendance)}%0AGuests: ${encodeURIComponent(count)}`;
 document.getElementById("rsvpMessage").textContent="Opening WhatsApp with your RSVP…";
 window.open(`https://wa.me/?text=${message}`,"_blank","noopener");
});
const music=document.getElementById("weddingMusic");
const musicToggle=document.getElementById("musicToggle");
musicToggle.addEventListener("click",async()=>{
 if(!music.src){alert("To add music, place a royalty-free MP3 named wedding-music.mp3 in this folder and set its source in script.js.");return;}
 if(music.paused){try{await music.play();musicToggle.innerHTML="Ⅱ <span>Pause</span>";}catch(e){alert("Music could not be played.");}}
 else{music.pause();musicToggle.innerHTML="♫ <span>Music</span>";}
});
// Optional local music file: uncomment the next line after adding wedding-music.mp3.
// music.src = "wedding-music.mp3";
