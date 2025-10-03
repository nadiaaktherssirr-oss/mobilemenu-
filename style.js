

let menuIcon= document.getElementById("menu-icon");

menuIcon.addEventListener("click",menu);


function menu(){
	let menuCard = document.getElementById("menu-card");

if(menuCard.style.display == "block"){
	menuCard.style.display = "none";
}else{
	menuCard.style.display = "block";
}

}