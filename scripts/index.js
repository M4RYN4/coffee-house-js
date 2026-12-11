// 1. burger
let burgerMenu = document.querySelector(".burger-menu");
let burgerMenuOpen = document.querySelector('.burger-menu-open');
let navItems = document.querySelectorAll(".nav-item");
// 1. slider
let slides = document.querySelectorAll(".slide-content");
let controls = document.getElementsByClassName("control");
let slideIndex = 0;
let countDown = 0;//->start auto slides timeOut
let autoOn = true;
const AUTO_SLIDE_DELAY = 3600;//3600 ms per slide=3.6 sec
const TICK_MS = 20;//20 ms per tick
const STEP = 5;//-5 countdown decrement per tick
const UNITS_PER_SECOND = (1000 / TICK_MS) * STEP;//250=1000/20*5: 1000ms/20ms per tick= 50 ticks per second & 50 ticks × 5 decrement per tick = 250 units per second
const RESET_VALUE = (AUTO_SLIDE_DELAY / 1000) * UNITS_PER_SECOND;//900
//1. Burger start ------------------------------------------------------------->
burgerMenu.addEventListener('click', () => {
	burgerMenu.classList.toggle('active');
	burgerMenuOpen.classList.toggle('active');
	document.body.style.overflow = burgerMenuOpen.classList.contains('active') ? 'hidden' : 'auto';//3. add overflow hidden to prevent header scroll
});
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
// 2.0 Initialize slider: show first slide, then start auto-play(add if as to remove error in console -2nd page)
if (document.querySelector(".slide-content")) {
  initSlider();
}

function initSlider() {
	// Hide ALL slides
	for (let i = 0; i < slides.length; i++) {
			slides[i].style.display = "none";
			controls[i].classList.remove("active-control");
	}
	//show 1st slide
	slides[0].style.display = "block";
  controls[0].getBoundingClientRect();
	controls[0].classList.add("active-control");

	countDown = RESET_VALUE;
	autoSlides();//2.1. call auto slide func by default
}

function autoSlides() {
	countDown = countDown - STEP;//5

	if (countDown < 0 && autoOn === true) {
			nextSlide();
	}
	//setTimeout(functionRef, delay=20)
	setTimeout(autoSlides, TICK_MS);
}

//1. next btn
function nextSlide() {
	countDown = RESET_VALUE;
	//1.1. Hide - all 3 hidden
	for (let i = 0; i < slides.length; i++) {
		slides[i].style.display = "none";
		controls[i].classList.remove("active-control");
	}
	//1.2.(AS let slideIndex = 0;) slideIndex = (1st: 0-> 1)
	slideIndex++;
	//1.3. (1st:false-> skip body)
	if (slideIndex >= slides.length) {
		slideIndex = 0;
	}
	//1.4. show current slide (1st: slides[1]-> 2nd)
	slides[slideIndex].style.display = "block";
	//(for act pagination) the browser must have an up-to-date layout to return accurate coordinates
  controls[slideIndex].getBoundingClientRect();
	controls[slideIndex].classList.add("active-control");
}
//2. prev btn
function prevSlide() {
	countDown = RESET_VALUE;
	for (let i = 0; i < slides.length; i++) {
		slides[i].style.display = "none";
		controls[i].classList.remove("active-control");
	}
	slideIndex--;
	
	if (slideIndex < 0) {
		slideIndex = slides.length - 1;
	}

	slides[slideIndex].style.display = "block";
	controls[slideIndex].classList.add("active-control");
}