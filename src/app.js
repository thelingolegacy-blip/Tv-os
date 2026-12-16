const statusLine=document.getElementById("status");
const destinations=document.querySelectorAll("[data-destination]");
for(const tile of destinations){tile.addEventListener("click",()=>{const destination=tile.dataset.destination;statusLine.textContent=destination+" is part of the LINGO Legacy experience. Service connection is not enabled in this preview.";});}
document.addEventListener("keydown",(event)=>{if(event.key==="Backspace"||event.key==="Escape"){event.preventDefault();statusLine.textContent="You are at the LINGO Legacy TV home screen.";}});