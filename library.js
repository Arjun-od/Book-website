const bookCard = document.querySelectorAll('.slide-card');
const forwardBtn = document.getElementById('button-forward');
const backwardBtn = document.getElementById('button-backward');
const slider = document.querySelector('.slide');
const parentSlider = document.querySelector('.slide-ctn');
const prevBtn = document.getElementById('btn-backward');
const nextBtn = document.getElementById('btn-forward');
const novelSlider = document.querySelector('.novel-cards');
const novelCard = document.querySelectorAll('.novel-card');
const roller = document.getElementById('roller');
const rollerParent = document.getElementById('switch-mode');



let index = 0;
const totalCards = bookCard.length;
let isSliding = false;

forwardBtn.addEventListener('click', () =>{
    index++;
    if(index >= totalCards) index = 0;
    
    slider.parentElement.classList.add('slide-right');

    if(isSliding) return;
    isSliding = true;
   
    setTimeout(() =>{
    const firstCard = slider.firstElementChild;
    slider.appendChild(firstCard);
    slider.parentElement.classList.remove('slide-right');
    isSliding = false;
    },300)

    console.log('next slide', index)

})

backwardBtn.addEventListener('click', () =>{
    
    index--;
    if(index < 0) index = totalCards - 1;

    if(isSliding) return;
    isSliding = true;
    slider.parentElement.classList.add('slide-left')

    setTimeout(() => {
        const lastChild = slider.lastElementChild;
        slider.insertBefore(lastChild, slider.firstElementChild)
        slider.parentElement.classList.remove('slide-left')
        isSliding = false;
    }, 300);
    
    console.log('back slide', index)
})


// Auto slide region  //

const totalNovelCards = novelCard.length;
let currentIndex = 0;
let autoSlide;

function startAutoSlide(){
    if (autoSlide) return;

    autoSlide = setInterval(() =>(
        slideForward()
    ), 3000)
}

function slideForward(){
    currentIndex++;
    if(currentIndex > totalNovelCards -1) currentIndex = 0;

    const firstNovelCard = novelSlider.firstElementChild;
    novelSlider.appendChild(firstNovelCard);

}

function stopAutoSlide(){
        clearInterval(autoSlide)
        autoSlide = null;
}

nextBtn.addEventListener('click',() =>{
    stopAutoSlide();
    currentIndex++;
    if(currentIndex >= totalNovelCards) currentIndex = 0;
    console.log('next index:', currentIndex);

    novelSlider.parentElement.classList.add('slide-right');

    if(isSliding) return;
    isSliding = true;

    setTimeout(() =>{
    const firstNovel = novelSlider.firstElementChild;
    novelSlider.appendChild(firstNovel);
    novelSlider.parentElement.classList.remove('slide-right');
    isSliding = false;
    },300)
    
    setTimeout(startAutoSlide, 5000);
})

prevBtn.addEventListener('click', () =>{
    stopAutoSlide();
    currentIndex--;
    if(currentIndex < 0) currentIndex = totalNovelCards - 1;
    console.log('prev index:', currentIndex);

    novelSlider.parentElement.classList.add('slide-left');

    if(isSliding)return;
    isSliding = true;

    setTimeout(() =>{
    const lastNovel = novelSlider.lastElementChild;
    novelSlider.insertBefore(lastNovel, novelSlider.firstElementChild);
    novelSlider.parentElement.classList.remove('slide-left');
    isSliding = false;
    }, 300)

    setTimeout(startAutoSlide, 5000);
})

novelSlider.addEventListener('mouseenter', stopAutoSlide);
novelSlider.addEventListener('mouseleave', startAutoSlide);
novelSlider.addEventListener('touchstart', stopAutoSlide);
novelSlider.addEventListener('touchend', startAutoSlide);

document.addEventListener('DOMContentLoaded', () =>{
    startAutoSlide();
})

let isLeft = true;

roller.addEventListener('click', () =>{
    roller.classList.toggle('roller-animate');
    console.log('hi');
    rollerParentClass();
    darkModeOn();
})

let isDark = true; 
function rollerParentClass(){
    if(isDark){
        rollerParent.style.backgroundColor = 'white';
        console.log('removed');
        return isDark = false;
    }
    else{
        rollerParent.style.backgroundColor = 'black';
        isDark = true;
        console.log('added');
    }
    
}

const darkModeOn = () =>{
    document.body.classList.toggle('dark-mode');
}