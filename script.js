// script.js
let backgroundimage = document.getElementById('backgroundimage');
let content = document.getElementById('content');
let upbuttondiv = document.getElementById('upbuttondiv');
let upbutton = document.getElementById('upbutton');
signup.onclick = function () {
	let result = prompt('Желаете пройти регистрацию на сайте?','');
	if(result == 'Да' || result=='да'){
		alert('Круто!');
	}
	else{
		alert('Попробуй ещё раз');
	}
};
signin.onclick = function () {
	let result = prompt('Введите логин','');
	if(result == 'Админ'){
		let result2 = prompt('Введите пароль','');
		if(result2 == 'Я главный'){
			alert('Здравствуйте!');
		}
		else{
			alert('Неверный пароль')
		}
	}
	else if (result == '' || result == null){
		alert('Отменено');
	}
	else{
		alert('Я вас не знаю');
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