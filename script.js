const menuButton=document.querySelector('.menu-btn');const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const search=document.getElementById('articleSearch');
if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();document.querySelectorAll('#articleResults .card').forEach(card=>{card.style.display=card.innerText.toLowerCase().includes(q)?'flex':'none';});});}
