const menu = document.getElementById('menu');
const nav = document.getElementById('hide');

let isOpen = true;
menu.addEventListener('click', () =>{
    nav.classList.toggle('hide');
})

