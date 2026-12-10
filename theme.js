// theme.js
let lighttheme = document.getElementById('themeswitch');

lighttheme.addEventListener('click', function(event){
	document.body.classList.toggle('lighttheme');
});