// seiyuulist.js
cardcontent = document.getElementsByClassName("card_content");
originalCard = Array.from(document.getElementsByClassName("card"));
sortedCard = Array.from(document.getElementsByClassName("card"));
cards  = document.getElementsByClassName("cards");
favorite = document.getElementsByClassName("favorite");
let backgroundimage = document.getElementById('backgroundimage');
let content = document.getElementById('content');
let upbuttondiv = document.getElementById('upbuttondiv');
let upbutton = document.getElementById('upbutton');
let progress = document.getElementById('progress');
let AZbutton = document.getElementById("A-Z");
let ZAbutton = document.getElementById("Z-A");
let simplebutton = document.getElementById("simple")
let arr = [];
let list = document.getElementById("list");
let count = document.getElementById("elementscount")
let notificationbutton = document.getElementById("menunotification");
let notificationwindow = document.getElementById("notif");
let notificationspan = document.getElementById("notifspan");
let timerId;
let countnotif = 1;
notificationspan.textContent = countnotif;
startNotification();

for(let i=0;i<favorite.length;i++){
	favorite[i].onclick = function () {
		let curCard = this.parentElement;
		if(this.textContent == '♡'){
			this.textContent = '♥';
			this.style.color = 'red';
			arr.push(curCard.getElementsByClassName("card_content")[0].textContent);
			showNotification("Добавлено в избранное");
		}
		else{
			this.textContent = '♡';
			this.style.color = 'black';
			let index = arr.indexOf(curCard.getElementsByClassName("card_content")[0].textContent);
			arr.splice(index, 1);
			showNotification("Удалено из избранного");
		}
		list.innerHTML = "";
		for(let j=0; j<arr.length;j++){
			list.innerHTML += "<li>" + arr[j] + "</li>";
		}
		for(let j=0; j<=arr.length;j++){
			count.textContent = "Элементов в избранном: " + arr.length;
		}
	};
}

function showNotification(options){
	let div = document.createElement('div');
	div.className = "notification";
	div.innerHTML = options;
	document.body.append(div);
	setTimeout(() => div.remove(), 1500);
};

function stop(f, ms){
	return function(){
		setTimeout(f, ms);
	}
};

function startNotification(){
	timerId = setInterval(() => {
		let li = document.createElement('li');
		let button = document.createElement('button');
		li.textContent = "Я люблю Сакуму Рея";
		li.appendChild(button);
		button.className = "closebutton";
		button.textContent = "X";
		notificationwindow.appendChild(li);
		countnotif+=1;
		notificationspan.textContent = countnotif;
	}, 3000);
};

notificationwindow.addEventListener('click', function(event){
	let closebutton = event.target.closest('.closebutton');
	if(closebutton){
		closebutton.closest('li').remove();
		if(countnotif!=0){
			countnotif-=1;
			notificationspan.textContent = countnotif;
		}
	}
});

let startten = stop(startNotification, 10000);

notificationbutton.onclick = function(){
	clearInterval(timerId);
	startten();
	if(notificationwindow.style.display == "" || notificationwindow.style.display == "none"){
		notificationwindow.style.display = "flex";
		countnotif = 0;
		notificationspan.textContent = countnotif;
	}
	else{
		notificationwindow.style.display = "none";
	}
};

AZbutton.onclick = function(){
	let letters = document.getElementsByClassName("titleLetter");
	while(letters.length > 0){
		letters[0].remove();
	}
function compareText(a, b){
		textA = a.getElementsByClassName("card_content")[0].textContent;
		textB = b.getElementsByClassName("card_content")[0].textContent;
		return textA.localeCompare(textB, 'ru');
	}
	sortedCard.sort(compareText);
	let letter = "";
	for(let i=0;i<sortedCard.length;i++){
		let text = sortedCard[i].getElementsByClassName("card_content")[0].textContent.trim()[0];
		if(text != letter){
			letter = text;
			let titleLetter = document.createElement("h3");
			titleLetter.className = "titleLetter";
			titleLetter.textContent = letter;
			cards[0].appendChild(titleLetter);
		}
		cards[0].appendChild(sortedCard[i]);
	}	
};

ZAbutton.onclick = function() {
	let letters = document.getElementsByClassName("titleLetter");
	while(letters.length > 0){
		letters[0].remove();
	}
function compareText(a, b){
		textA = a.getElementsByClassName("card_content")[0].textContent;
		textB = b.getElementsByClassName("card_content")[0].textContent;
		return textB.localeCompare(textA, 'ru');
	}
	sortedCard.sort(compareText);
	let letter = "";
	for(let i=0;i<sortedCard.length;i++){
		let text = sortedCard[i].getElementsByClassName("card_content")[0].textContent.trim()[0];
		if (text !== letter){
			letter = text;
			let titleLetter = document.createElement("h3");
			titleLetter.className = "titleLetter";
			titleLetter.textContent = letter;
			cards[0].appendChild(titleLetter);
		}
		cards[0].appendChild(sortedCard[i]);
	}
};

simplebutton.onclick = function(){
	let letters = document.getElementsByClassName("titleLetter");
	while(letters.length > 0){
		letters[0].remove();
	}
	let letter = "";
	for(let i=0; i<originalCard.length;i++){
		cards[0].appendChild(originalCard[i]);
	}
};

let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
window.addEventListener('scroll',function(event){
	backgroundimage.style.transform = `translateY(${content.getBoundingClientRect().top*0.2}px)`;
	progress.textContent = Math.floor(window.scrollY / scrollHeight * 100) + "%";
	if(window.scrollY >= 300){
		upbuttondiv.style.display = "block";
	}
	else{
		upbuttondiv.style.display = "none";
	}
});

upbutton.onclick = function(){
	window.scrollTo(0,0);
};
/*
function truncate(str, maxlength) {
	if(str.length > maxlength){
		str = str.slice(0, maxlength-3);
		str += "..."
	}
	return str;
};
for(let i=0; i<cardcontent.length;i++){
	cardcontent[i].textContent = truncate(cardcontent[i].textContent, 10);
}*/