// main.js
let backgroundimage = document.getElementById('backgroundimage');
let content = document.getElementById('contentwithsidebar');
let upbuttondiv = document.getElementById('upbuttondiv');
let upbutton = document.getElementById('upbutton');
let progress = document.getElementById('progress');
let image = document.getElementById('RaidenEi');
let coordX = document.getElementById('coordX');
let coordY = document.getElementById('coordY');

button.onclick = function () {
	if(button.textContent == '♡'){
		button.textContent = '♥';
		button.style.color = 'red';
	}
	else{
		button.textContent = '♡';
		button.style.color = 'black';
	}
};

var isDraw = false;
heartbutton.onclick = function () {
	isDraw = !isDraw;
};
document.onmousemove = function(event){
	if(isDraw==true){
		let coorX = event.clientX;
		let coorY = event.clientY;
		let img = document.createElement('img');
		img.src = "Files/heart.png";
		img.style.pointerEvents = "none";
		img.style.position = "absolute";
		img.style.width = 50 + "px";
		img.style.height = 50 + "px";
		img.style.top = coorY + "px";
		img.style.left = coorX + "px";
		document.body.append(img);
	}
	else{
		return;
	}
};
var letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
var nums = "0123456789";
checkbutton.disabled = true;
function gen(line, range){
	let captcha = "";
	for(let i=0;i<range;i++){
		captcha += line[Math.floor(Math.random() * line.length)];
	}
	return captcha;
};
var numcaptcha = "";
function genNum(nums){
	let range = Math.floor(Math.random() * 3) + 1;
	let num1 = gen(nums, range);
	let num2 = gen(nums, range);
	numcaptcha = num1 + "+" + num2 + "=";
	return Number(num1) + Number(num2);
};
inputcaptcha.oninput = function () {
	checkbutton.disabled = false;
};
var curCaptcha = gen(letters, (Math.floor(Math.random() * 10)) + 1);
captcha.textContent = curCaptcha;
checkbutton.onclick = function (){
	if(curCaptcha != inputcaptcha.value){
		curCaptcha = genNum(nums);
		captcha.textContent = numcaptcha;
		checkbutton.disabled = true;
		inputcaptcha.value = "";
	}
	else{
		captcha.textContent = "МОЛОДЕЦ";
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

let imageWidth = image.clientWidth;
let imageHeight = image.clientHeight;
let contentWidth = content.clientWidth;
let contentHeight = content.clientHeight;
image.style.left = (contentWidth - imageWidth)/2 + "px";
image.style.top = (contentWidth - imageWidth)/2 + 1000 +"px";

image.addEventListener('click',function(event){
	coordX.textContent = "X = " + event.offsetX;
	coordY.textContent = "Y = " + event.offsetY;
});