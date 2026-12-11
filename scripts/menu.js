// Menu radio start-------------------------------------------------------->
let refreshBtn = document.querySelector(".refresh-btn");
let radioBtnOptions = document.querySelectorAll(".radio-btn");
let radioBtnSize= document.querySelectorAll(".radio-btn-size");
let checkboxBtnSize= document.querySelectorAll(".checkbox-btn-size");
let activeCategoryId = "coffee-radio";
let activeSizeId = "coffee-size-s";
//1. to make Coffee category active by default & display coffee options:
document.getElementById("coffee-radio").classList.add("radio-btn-checked");
document.getElementById("menu-coffee").style.display = "flex";
document.getElementById("menu-tea").style.display = "none";
document.getElementById("menu-desserts").style.display = "none";

//4. to make MODAL btn active by default:???incor -UPD TO CLASS????? s
document.getElementById("coffee-size-s").classList.add("btn-checked");
//5.0 JSON -for Modal
let jsonData;
//loading JSON using fetch API
fetch("./json/products.json")
	.then(resp => {
		if (!resp.ok) {
			throw new Error(`HTTP error! status: ${resp.status}`);
		}
		return resp.json();
	})
	.then(data => {
		jsonData = data;
		console.log("Data loaded successfully:", jsonData);
	})
	.catch(error => {
		console.error("Error loading the JSON file:", error);
});

//5. Modal-for each ITEM on the 2nd page:
let modalCTD = document.getElementById("modal-c-t-d");
//let btnModalCTD = document.getElementById("modal-btn-c-t-d");//button that opens the modal
let menuBorderItem = document.querySelectorAll(".menu-border-item");//(FOR EACH item)- to be clickable
let isModalOpen = false;
let openItemId = "";
let totalPriceNumber;//JS only for calc/math

//5.1. Modal: to resize browser after modal disappear/size increase >768px
window.addEventListener('resize', () => {
	if (window.innerWidth > 768) {
		document.body.style.overflow = (modalCTD.style.display == "block") ? 'hidden' : 'auto';//->To dissallow scrollable background (modal opened)
	}
});
//5.2. item (each menu card) -> on click -> open modal (info from JSON filled):
menuBorderItem.forEach(function(e) {
	e.addEventListener("click", function() {
		//Wait until JSON is loaded
		if (!jsonData) {
			console.log("Please wait, data is still loading...");
			return; 
		}
		if (!isModalOpen){//Enter here if modal clicked & not open yet
			openItemId = this.id;//remember which item is clicked
			isModalOpen = true;//Lock the modal so it doesn't re-open/re-populate!!!!
			//alert(jsonData[this.id].additives[2].name)
			//alert(jsonData[this.id].sizes.s.size)
			document.body.style.overflow = 'hidden';//prevents the page from scrolling -if modal opened
			document.getElementById("item-image").src = "./images/" + this.id + ".jpg";
			document.getElementById("menu-title").innerHTML = jsonData[this.id].name;
			document.getElementById("menu-description").innerHTML = jsonData[this.id].description;
			document.getElementById("small").innerHTML = jsonData[this.id].sizes.s.size;
			document.getElementById("medium").innerHTML = jsonData[this.id].sizes.m.size;
			document.getElementById("large").innerHTML = jsonData[this.id].sizes.l.size;
			document.getElementById("add-1").innerHTML = jsonData[this.id].additives[0].name;
			document.getElementById("add-2").innerHTML = jsonData[this.id].additives[1].name;
			document.getElementById("add-3").innerHTML = jsonData[this.id].additives[2].name;

			// document.getElementById("total-price").innerHTML = jsonData[this.id].price;//HTML displ
			// totalPriceNumber = +jsonData[this.id].price;
			calculateAndDisplayItemTotal();

			modalCTD.style.display = "block";
		}
	});
});
//5.3.(BRD does not have a close/cross on modal - to close it, but if did):
//let span = document.getElementsByClassName("close")[0];
// document.getElementById("close").addEventListener("click", function() {
// 	closeModal();
// });

//5.3. close the modal:
// via clicks outside
window.onclick = function(event) {
  if (event.target === modalCTD) {
    closeModal();
    document.body.style.overflow = 'auto';
  }
}
//via ESC key
window.addEventListener('keydown', function(event) {
	if (event.key === "Escape" || event.key === "Esc") {
		if (modalCTD.style.display === "block") {
			closeModal();
			document.body.style.overflow = 'auto';
		}
	}
});
//via 'close' button
document.getElementById("close-button").addEventListener("click", function() {
	closeModal();
	document.body.style.overflow = 'auto';
});

//6.
function closeModal(){
	modalCTD.style.display = "none";
	isModalOpen = false;
	openItemId = "";
	activeSizeId = "coffee-size-s";
	document.getElementById("coffee-size-s").classList.add("btn-checked");
	document.getElementById("coffee-size-m").classList.remove("btn-checked");
	document.getElementById("coffee-size-l").classList.remove("btn-checked");
	document.getElementById("additive-0").classList.remove("btn-checked");
	document.getElementById("additive-1").classList.remove("btn-checked");
	document.getElementById("additive-2").classList.remove("btn-checked");
}

//7.1. connect each radio option (COFFEE/TEA/DESERT) with menu options-->
radioBtnOptions.forEach(function(e) {
	e.addEventListener("click", function() {
		if (activeCategoryId !== this.id) {//To remove dclck: EX. select dessert-radio: dessert-radio !== coffee-radio ->(true)->run the code below
			activeCategoryId = this.id;
			openMenuRadioOptions(this.id);
		}
	});
});
//8. connect each radio option (S/M/L) with modal options-->
radioBtnSize.forEach(function(e) {
	e.addEventListener("click", function() {
		if (activeSizeId !== this.id){//To remove dclck: EX: modal (has small by def) select M: m !== s ->(true)->run the code below
			activeSizeId = this.id;
			document.getElementById("coffee-size-s").classList.remove("btn-checked");
			document.getElementById("coffee-size-m").classList.remove("btn-checked");
			document.getElementById("coffee-size-l").classList.remove("btn-checked");
			document.getElementById(this.id).classList.add("btn-checked");
			//updateOrder(jsonData[openItemId].sizes[this.id.slice(-1)]["add-price"]);
			calculateAndDisplayItemTotal();
		}
	});
});
//9. connect each checkbox option (additives) with modal options-->
let checkboxOne = document.getElementById("additive-0");
let checkboxTwo = document.getElementById("additive-1");
let checkboxThree = document.getElementById("additive-2");
//9.1. for Coffee->additive-0 = sugar
checkboxOne.addEventListener("click", function() {
	document.getElementById(this.id).classList.contains("btn-checked")?
	document.getElementById(this.id).classList.remove("btn-checked"):
	document.getElementById(this.id).classList.add("btn-checked");
	//document.getElementById(this.id).classList.contains("btn-checked")?
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],true):
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],false);
	calculateAndDisplayItemTotal();
});
//9.1. for Coffee-> additive-1 = cinnamon
checkboxTwo.addEventListener("click", function() {
	document.getElementById(this.id).classList.contains("btn-checked")?
	document.getElementById(this.id).classList.remove("btn-checked"):
	document.getElementById(this.id).classList.add("btn-checked");
	//document.getElementById(this.id).classList.contains("btn-checked")?
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],true):
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],false);
	calculateAndDisplayItemTotal();
});
//9.1.for Coffee-> additive-2 = syrup
checkboxThree.addEventListener("click", function() {
	document.getElementById(this.id).classList.contains("btn-checked")?
	document.getElementById(this.id).classList.remove("btn-checked"):
	document.getElementById(this.id).classList.add("btn-checked");
	//document.getElementById(this.id).classList.contains("btn-checked")?
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],true):
	//updatePriceWithAdditives(jsonData[openItemId].additives[this.id.slice(-1)]["add-price"],false);
	calculateAndDisplayItemTotal();
});

//10. per selected modal item-> calculate & display total price (base + size + additives)
function calculateAndDisplayItemTotal(){
	let add1 = document.getElementById("additive-0").classList.contains("btn-checked")?
	jsonData[openItemId].additives[0]["add-price"]:"";
	let add2 = document.getElementById("additive-1").classList.contains("btn-checked")?
	jsonData[openItemId].additives[1]["add-price"]:"";
	let add3 = document.getElementById("additive-2").classList.contains("btn-checked")?
	jsonData[openItemId].additives[2]["add-price"]:"";
	let size1 = document.getElementById("coffee-size-s").classList.contains("btn-checked")?
	jsonData[openItemId].sizes.s["add-price"]:"";
	let size2 = document.getElementById("coffee-size-m").classList.contains("btn-checked")?
	jsonData[openItemId].sizes.m["add-price"]:"";
	let size3 =document.getElementById("coffee-size-l").classList.contains("btn-checked")?
	jsonData[openItemId].sizes.l["add-price"]:"";
	
	totalPriceNumber = +jsonData[openItemId].price + +size1 + +size2 + +size3 + +add1 + +add2 + +add3;

	document.getElementById("total-price").innerHTML = totalPriceNumber.toFixed(2);//Display in HTML (overwrite the previous value)
}

//2. func for displaying radio options (COFFEE/TEA/DESSERTS) if selected:
const row2TabletHidden = document.querySelectorAll(".row-2-tablet-hidden");//->to hide refresh btn

//7.2. once one of radio selected -> display available options of related category
function openMenuRadioOptions(target){
  //target === radio btn
	//On desktop: show everything & NO refresh button (CSS: hidden)
	if (target === "coffee-radio") {
		document.getElementById("menu-coffee").style.display = "flex";
		document.getElementById("coffee-radio").classList.add("radio-btn-checked");

		document.getElementById("tea-radio").classList.remove("radio-btn-checked");
		document.getElementById("dessert-radio").classList.remove("radio-btn-checked");
		document.getElementById("menu-tea").style.display = "none";
		document.getElementById("menu-desserts").style.display = "none";

	} else if (target === "tea-radio") {
		document.getElementById("menu-tea").style.display = "flex";
		document.getElementById("tea-radio").classList.add("radio-btn-checked");

		document.getElementById("dessert-radio").classList.remove("radio-btn-checked");
		document.getElementById("coffee-radio").classList.remove("radio-btn-checked");
		document.getElementById("menu-coffee").style.display = "none";
		document.getElementById("menu-desserts").style.display = "none";
	} else if (target === "dessert-radio") {
		document.getElementById("menu-desserts").style.display = "flex";
		document.getElementById("dessert-radio").classList.add("radio-btn-checked");

		document.getElementById("tea-radio").classList.remove("radio-btn-checked");
		document.getElementById("coffee-radio").classList.remove("radio-btn-checked");
		document.getElementById("menu-coffee").style.display = "none";
		document.getElementById("menu-tea").style.display = "none";
	}

  //On tablet/mobile: Row-2 & Refresh button behavior:
	if (window.innerWidth <= 768) {
		//if target=radio = "tea-radio", then NO row-2 & DO NOT show refresh btn
    row2TabletHidden[0].style.display = "none";
    row2TabletHidden[1].style.display = "none";
		//refresh btn: if tea-> always 'none', if coffee/dessert-> ---> 'flex'
    refreshBtn.style.display = target === "tea-radio" ? "none" : "flex";
  } else {
		//rem row-2 (only for coffee and desserts) & DO NOT show refresh btn
    row2TabletHidden[0].style.display = "flex";
    row2TabletHidden[1].style.display = "flex";
    refreshBtn.style.display = "none";
  }
}

//3. On small screens-> On click "REFRESH"-> display options--------------->
refreshBtn.addEventListener('click', () => {
  row2TabletHidden[0].style.display = "flex";
	row2TabletHidden[1].style.display = "flex";

	refreshBtn.style.display = "none";
});