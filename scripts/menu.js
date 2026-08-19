// Menu radio start-------------------------------------------------------->
let result;
let refreshBtn = document.querySelector(".refresh-btn");
let radioBtnOptions = document.querySelectorAll(".radio-btn");
let radioBtnSize= document.querySelectorAll(".radio-btn-size");
let checkboxBtnSize= document.querySelectorAll(".checkbox-btn-size");
let clickedId = "coffee-radio";
let sizeClicked = "coffee-size-s";
//1. to make Coffee category active by default:
document.getElementById("coffee-radio").classList.add("radio-btn-checked");

//5. to make MODAL btn active by default:
document.getElementById("coffee-size-s").classList.add("radio-btn-size-checked");
//5. Modal
let jsonData;
function readTextFile(file, callback) {
    var rawFile = new XMLHttpRequest();
    rawFile.overrideMimeType("application/json");
    rawFile.open("GET", file, true);
    rawFile.onreadystatechange = function() {
        if (rawFile.readyState === 4 && rawFile.status == "200") {
            callback(rawFile.responseText);
        }
    }
    rawFile.send(null);
}

//usage:
readTextFile("./json/products.json", function(text){
    jsonData = JSON.parse(text);
    console.log(jsonData)
});

// 5.Modal
let modalCoffee = document.getElementById("modal-coffee");
//5.2 button that opens the modal
let btnModalCoffee = document.getElementById("modal-btn-coffee");
let menuBorderItem = document.querySelectorAll(".menu-border-item");//enable all area to be clickable
let menuClicked = false;
let openOrderId = "";
let finalPrice;

//5.Modal: to resize browser after modal disappear/size increase >768px
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        document.body.style.overflow = (modalCoffee.style.display == "block") ? 'hidden' : 'auto';////->check if scrollbar active -modal can be closed
    }
});

menuBorderItem.forEach(function(e) {
    e.addEventListener("click", function() {
        if(!menuClicked){
            openOrderId = this.id;
            menuClicked = true;
            //alert(jsonData[this.id].additives[2].name)
            //alert(jsonData[this.id].sizes.s.size)
            document.body.style.overflow = 'hidden';//->make scrollbar active back when modal closed
            document.getElementById("coffee-image").src = "./images/"+this.id+".jpg";
            document.getElementById("menu-title").innerHTML = jsonData[this.id].name;
            document.getElementById("menu-description").innerHTML = jsonData[this.id].description;
            document.getElementById("small").innerHTML = jsonData[this.id].sizes.s.size;
            document.getElementById("medium").innerHTML = jsonData[this.id].sizes.m.size;
            document.getElementById("large").innerHTML = jsonData[this.id].sizes.l.size;
            document.getElementById("add-1").innerHTML = jsonData[this.id].additives[0].name;
            document.getElementById("add-2").innerHTML = jsonData[this.id].additives[1].name;
            document.getElementById("add-3").innerHTML = jsonData[this.id].additives[2].name;
            document.getElementById("total-price").innerHTML = jsonData[this.id].price;
            finalPrice = +jsonData[this.id].price;
            modalCoffee.style.display = "block";
        }
    });
});
// 5.3. Get the <span> element that closes the modal
let span = document.getElementsByClassName("close")[0];
//5.4 On clicks -> open the modal 
btnModalCoffee.onclick = function() {
    modalCoffee.style.display = "block";
}
//5.5 on click -> on close the modal
span.onclick = function() {
    modalCoffee.style.display = "none";
}
//5.6 clicks outside -> close the modal
window.onclick = function(event) {
  if (event.target == modalCoffee) {
    clearOrderDetails();
    document.body.style.overflow = 'auto';//->make scrollbar active back when modal closed
  }
}
//5.7 clicks on btn -> close the modal
document.getElementById("close-button").addEventListener("click", function() {
    clearOrderDetails();
    document.body.style.overflow = 'auto';//->make scrollbar active back when modal closed
});


function clearOrderDetails(){
    modalCoffee.style.display = "none";
    menuClicked = false;
    openOrderId = "";
    document.getElementById("coffee-size-s").classList.add("radio-btn-size-checked");
    document.getElementById("coffee-size-m").classList.remove("radio-btn-size-checked");
    document.getElementById("coffee-size-l").classList.remove("radio-btn-size-checked");
    document.getElementById("additive-0").classList.remove("radio-btn-size-checked");
    document.getElementById("additive-1").classList.remove("radio-btn-size-checked");
    document.getElementById("additive-2").classList.remove("radio-btn-size-checked");
}


//3. connect each radio btn with menu options-->
radioBtnOptions.forEach(function(e) {
    e.addEventListener("click", function() {
        if(clickedId != this.id){//To remove dclck: if coffee is NOT clicked(always)->assign click next radio
            clickedId = this.id;
            openMenuRadioOptions(this.id);
        }
    });
});


radioBtnSize.forEach(function(e) {
    e.addEventListener("click", function() {
        if(sizeClicked != this.id){//To remove dclck: if coffee is NOT clicked(always)->assign click next radio
            sizeClicked = this.id;
            document.getElementById("coffee-size-s").classList.remove("radio-btn-size-checked");
            document.getElementById("coffee-size-m").classList.remove("radio-btn-size-checked");
            document.getElementById("coffee-size-l").classList.remove("radio-btn-size-checked");
            document.getElementById(this.id).classList.add("radio-btn-size-checked");
            //updateOrder(jsonData[openOrderId].sizes[this.id.slice(-1)]["add-price"]);
            displayFinalPrice();
        }
    });
});

let checkboxOne = document.getElementById("additive-0");
let checkboxTwo = document.getElementById("additive-1");
let checkboxThree = document.getElementById("additive-2");
checkboxOne.addEventListener("click", function() {
    document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    document.getElementById(this.id).classList.remove("radio-btn-size-checked"):
    document.getElementById(this.id).classList.add("radio-btn-size-checked");
    //document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],true):
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],false);
    displayFinalPrice();
});
checkboxTwo.addEventListener("click", function() {
    document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    document.getElementById(this.id).classList.remove("radio-btn-size-checked"):
    document.getElementById(this.id).classList.add("radio-btn-size-checked");
    //document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],true):
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],false);
    displayFinalPrice();
});
checkboxThree.addEventListener("click", function() {
    document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    document.getElementById(this.id).classList.remove("radio-btn-size-checked"):
    document.getElementById(this.id).classList.add("radio-btn-size-checked");
    //document.getElementById(this.id).classList.contains("radio-btn-size-checked")?
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],true):
    //updatePriceWithAdditives(jsonData[openOrderId].additives[this.id.slice(-1)]["add-price"],false);
    displayFinalPrice();
});
//checkboxBtnSize.forEach(function(e) {
//    e.addEventListener("click", function() {
//    alert(this.id);
//    document.getElementById(this.id).classList.add("radio-btn-size-checked");
       // if(sizeClicked != this.id){//To remove dclck: if coffee is NOT clicked(always)->assign click next radio
       //     sizeClicked = this.id;
       // }
//    });
//});


//function updateOrder(updatePrice){

  //  finalPrice = +jsonData[openOrderId].price + +updatePrice;
    //document.getElementById("total-price").innerHTML = finalPrice;
 //   displayFinalPrice();
//}
//let priceWithAdd;
//function updatePriceWithAdditives(additive, addRemove){
//    if(addRemove){
//        priceWithAdd = finalPrice += +additive;
//    } else {
//        priceWithAdd = finalPrice -= +additive;
//    }
//    displayFinalPrice();
//}

function displayFinalPrice(){
    let add1 = document.getElementById("additive-0").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].additives[0]["add-price"]:"";
    let add2 = document.getElementById("additive-1").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].additives[1]["add-price"]:"";
    let add3 = document.getElementById("additive-2").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].additives[2]["add-price"]:"";
    let size1 = document.getElementById("coffee-size-s").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].sizes.s["add-price"]:"";
    let size2 = document.getElementById("coffee-size-m").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].sizes.m["add-price"]:"";
    let size3 =document.getElementById("coffee-size-l").classList.contains("radio-btn-size-checked")?
    jsonData[openOrderId].sizes.l["add-price"]:"";
    finalPrice = +jsonData[openOrderId].price + +size1 + +size2 + +size3 + +add1 + +add2 + +add3;

    let displayPrice = "";
    if(Number.isInteger(finalPrice)){
        displayPrice = finalPrice+".00";
    } else {
        displayPrice = finalPrice+"0";
    }
    document.getElementById("total-price").innerHTML = displayPrice;

}


//2. func for displaying options:
const nodeList = document.querySelectorAll(".row-2-tablet-hidden");//->to hide refresh btn
function openMenuRadioOptions(target){//once one of radio selected -> display available options of related category
    let choice;
    //target === radio btn to enable to click on the whole area of btn, replace later-> to connect label & id of radio, add CSS
    if(target === "coffee-radio") {
            document.getElementById("menu-coffee").style.display = "flex";
            choice = document.getElementById("menu-coffee");

            document.getElementById("coffee-radio").classList.add("radio-btn-checked");
            document.getElementById("tea-radio").classList.remove("radio-btn-checked");
            document.getElementById("dessert-radio").classList.remove("radio-btn-checked");

            document.getElementById("menu-tea").style.display = "none";
            document.getElementById("menu-desserts").style.display = "none";

            refreshBtn.style.display = "flex"//->to hide refresh btn
            nodeList[0].style.display = "none";//->to hide refresh btn
            nodeList[1].style.display = "none";//->to hide refresh btn
    }else if(target === "tea-radio"){
            document.getElementById("menu-tea").style.display = "flex";
            choice = document.getElementById("menu-tea");

            document.getElementById("tea-radio").classList.add("radio-btn-checked");
            document.getElementById("dessert-radio").classList.remove("radio-btn-checked");
            document.getElementById("coffee-radio").classList.remove("radio-btn-checked");

            document.getElementById("menu-coffee").style.display = "none";
            document.getElementById("menu-desserts").style.display = "none";

            refreshBtn.style.display = "none";//->to hide refresh btn
    }else if(target === "dessert-radio"){
            document.getElementById("menu-desserts").style.display = "flex";
            choice = document.getElementById("menu-desserts");

            document.getElementById("dessert-radio").classList.add("radio-btn-checked");
            document.getElementById("tea-radio").classList.remove("radio-btn-checked");
            document.getElementById("coffee-radio").classList.remove("radio-btn-checked");

            document.getElementById("menu-coffee").style.display = "none";
            document.getElementById("menu-tea").style.display = "none";

            refreshBtn.style.display = "flex"//->to hide refresh btn
            nodeList[0].style.display = "none";//->to hide refresh btn
            nodeList[1].style.display = "none";//->to hide refresh btn
    }
    result.textContent = choice;
}

// document.body.addEventListener('change', function (e) {
//     let target = e.target;
//     let choice;
//     if(target.id === "coffee") {
//             document.getElementById("menu-coffee").style.display = "flex";
//             choice = document.getElementById("menu-coffee");

//             document.getElementById("coffee-radio").classList.add("radio-btn-checked");
//             document.getElementById("tea-radio").classList.remove("radio-btn-checked");
//             document.getElementById("dessert-radio").classList.remove("radio-btn-checked");

//             document.getElementById("menu-tea").style.display = "none";
//             document.getElementById("menu-desserts").style.display = "none";
//     }else if(target.id === "tea"){
//             document.getElementById("menu-tea").style.display = "flex";
//             choice = document.getElementById("menu-tea");

//             document.getElementById("tea-radio").classList.add("radio-btn-checked");
//             document.getElementById("dessert-radio").classList.remove("radio-btn-checked");
//             document.getElementById("coffee-radio").classList.remove("radio-btn-checked");

//             document.getElementById("menu-coffee").style.display = "none";
//             document.getElementById("menu-desserts").style.display = "none";
//     }else if(target.id === "dessert"){
//             document.getElementById("menu-desserts").style.display = "flex";
//             choice = document.getElementById("menu-desserts");

//             document.getElementById("dessert-radio").classList.add("radio-btn-checked");
//             document.getElementById("tea-radio").classList.remove("radio-btn-checked");
//             document.getElementById("coffee-radio").classList.remove("radio-btn-checked");

//             document.getElementById("menu-coffee").style.display = "none";
//             document.getElementById("menu-tea").style.display = "none";
//     }
//     result.textContent = choice;
// });

//4. On small screens-> On click "REFRESH"-> display options available for all categories (tea category displays all img available)--------------->
refreshBtn.addEventListener('click', () => {
    nodeList[0].style.display = "flex";
    nodeList[1].style.display = "flex";

    refreshBtn.style.display = "none";
});