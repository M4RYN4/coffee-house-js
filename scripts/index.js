// 1. burger
let burgerMenu = document.querySelector(".burger-menu");
let burgerMenuOpen = document.querySelector('.burger-menu-open');
let navItems = document.querySelectorAll(".nav-item");
// 1. slider
let slides = document.querySelectorAll(".slide-content");
let controls = document.getElementsByClassName("control");
let slideIndex = 0;
let timeOut = 0;//->start auto slides
let autoOn = true;

//1. Burger start ------------------------------------------------------------->
burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    burgerMenuOpen.classList.toggle('active');
    document.body.style.overflow = burgerMenuOpen.classList.contains('active') ? 'hidden' : 'auto';//3. add overflow hidden to prevent header scroll
})
//2.Burger links -> clicking on any link & the burger menu hides
navItems.forEach(el => el.addEventListener("click", function(e) {
    burgerMenu.classList.remove('active');
    burgerMenuOpen.classList.remove('active');
    document.body.style.overflow = 'auto';
  }));
//3.Burger: to resize browser after burger disappear/size increase >768px
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        burgerMenu.classList.remove('active');
        burgerMenuOpen.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

//2. Favorite coffee section start ------------------------------------------------------------->
//2.1. call auto slide func by default
autoSlides();

function autoSlides() {
    timeOut = timeOut - 5;

    if (timeOut < 0 && autoOn === true) {
        nextSlide();
    }
    //setTimeout(functionRef, delay)
    setTimeout(autoSlides, 20);
}

//1. next btn
function nextSlide() {
    timeOut = 900;
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        controls[i].classList.remove("active-control");
    }
    slideIndex++;
    //for i = 3 [0,1,2] => i becomes 1
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // if (slideIndex == 1){
    //     //active 1
    //     slides[0].style.display = "block";
    //     controls[0].classList.add("active-control");
    //     slides[0].style.transform = "translateX(50%)";
    //     slides[0].style.transition = "all 4s";

    //     slides[1].style.display = "none";
    //     slides[2].style.display = "none";
    // }
    // else if (slideIndex == 2){
    //     //active 2
    //     alert(" hi 2")
    //     slides[0].style.transform = "translateX(-100%)";
    //     slides[0].style.display = "none";
    //     controls[0].classList.remove("active-control");
        

    //     slides[1].style.color = "red";
    //     slides[1].style.display = "block";
    //     controls[1].classList.add("active-control");
    //     slides[1].style.transition = "all 4s";
    //     slides[1].style.transform = "translateX(80%)";
    //     slides[1].style.color = "red";

    //     slides[2].style.display = "none";
    // }else{//3
    //    //active 3
    //    alert(" hi 3")
    //     slides[1].style.display = "none";
    //     controls[1].classList.remove("active-control");
    //     slides[1].style.transform = "translateX(-50%)";

    //     slides[2].style.display = "block";
    //     controls[2].classList.add("active-control");
    //     slides[2].style.transform = "translateX(50%)";
    //     slides[2].style.transition ="all 4s";

    //     slides[0].style.display = "none";
    // }
    //slide with current i=>block & control active
    slides[slideIndex - 1].style.display = "block";
    controls[slideIndex - 1].classList.add("active-control");
    
    // slides[slideIndex - 1].style.transform = "translateX(50%)";
    // slides[slideIndex - 1].style.transition =" all 6s";
}
//2. prev btn
function prevSlide() {
    timeOut = 900;
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        controls[i].classList.remove("active-control");
    }
    slideIndex--;
    //for i = 3 [0,1,2] => i becomes 1
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    //for i = 0 [0,1,2] => i becomes 2
    if (slideIndex == 0) {
        slideIndex = 3;
    }
    //slide with current i=>block & control active
    slides[slideIndex - 1].style.display = "block";
    controls[slideIndex - 1].classList.add("active-control");
    // slides[slideIndex - 1].style.transform += "translateX(217%)";
    // slides[slideIndex - 1].style.transition +=" all 2s";
}