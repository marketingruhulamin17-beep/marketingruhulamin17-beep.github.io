
const menuButton=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.navlinks');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const notice=form.querySelector('.notice');if(notice){notice.style.display='block';notice.textContent='Thanks! This demo form is working on the page, but it is not connected to email yet. Connect a backend or form service before publishing for real enquiries.';}form.reset();}));
