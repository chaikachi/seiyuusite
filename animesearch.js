// animesearch.js
let cardscontainer = document.getElementById('cardscontainer');
let input = document.getElementById('animesearchinput');
let checkboxes = document.getElementById('seiyuuselect');
let selectcheckboxbutton = document.getElementById('selectcheckboxbutton');
let checkboxlist = document.getElementById('selectcheckbox');

const cards = [
	{
		id: 1,
		name: "D.Gray-man",
		tags: ["Санаэ Кобаяши", "Такахиро Сакураи", "Кенъичи Сузумура", "Шизука Ито", "Шотаро Морикубо"],
		image: "Files/d.gray-man.png",
	},
	{
		id: 2,
		name: "Aldnoah.Zero",
		tags: ["Кеншо Оно"],
		image: "Files/aldnoah zero.png",
	},
	{
		id: 3,
		name: "86 -Eighty Six-",
		tags: ["Икуми Хасэгава", "Шоя Чиба", "Нацуми Фудживара"],
		image: "Files/86.png",
	},
	{
		id: 4,
		name: "Code Geass",
		tags: ["Такахиро Сакураи", "Джун Фукуяма", "Маая Учида"],
		image: "Files/code geass.png",
	},
	{
		id: 5,
		name: "Hunter x Hunter",
		tags: ["Мегуми Хан", "Миюки Саваширо", "Мария Исэ"],
		image: "Files/hxh.png",
	},
	{
		id: 6,
		name: "World Trigger",
		tags: ["Юки Каджи", "Нобунага Шимазаки", "Джун Фукуяма"],
		image: "Files/world trigger.png",
	},
	{
		id: 7,
		name: "Owari no Seraph",
		tags: ["Кеншо Оно", "Такахиро Сакураи", "Кенъичи Сузумура", "Саори Хаями", "Нобухико Окамото", "Аой Юки", "Юичи Накамура"],
		image: "Files/owari no seraph.png",
	},
	{
		id: 8,
		name: "Love Live! School Idol Project",
		tags: ["Юрика Кубо", "Сора Токуй"],
		image: "Files/love live.png",
	},
	{
		id: 9,
		name: "Oshi no ko",
		tags: ["Риэ Такахаши", "Мегуми Хан"],
		image: "Files/oshi no ko.png",
	},
	{
		id: 10,
		name: "Mekakucity Actors",
		tags: ["Шинносуке Тачибана"],
		image: "Files/kagepro.png",
	},
	{
		id: 11,
		name: "Haikyuu",
		tags: ["Юки Каджи", "Аюму Мурасе", "Нобухико Окамото", "Рёхей Кимура"],
		image: "Files/haikyuu.png",
	},
	{
		id: 12,
		name: "Bungo stray dogs",
		tags: ["Такахиро Сакураи", "Кишо Танияма", "Акира Ишида"],
		image: "Files/bsd.png",
	},
	{
		id: 13,
		name: "Ensemble Stars!",
		tags: ["Масуда Тошики", "Шотаро Морикубо", "Юки Каджи","Тецуя Какихара","Рёта Оосака","Дайки Ямашита","Аюму Мурасе","Кенджи Ноджима","Шинтаро Асанума","Гакуто Кадживара","Кохэй Амасаки",""],
		image: "Files/enstars.png",
	},
	{
		id: 14,
		name: "Magi",
		tags: ["Такахиро Сакураи", "Тецуя Какихара", "Акира Ишида", "Рёхей Кимура", "Кеншо Оно"],
		image: "Files/magi.png",
	},
	{
		id: 15,
		name: "Pandora Hearts",
		tags: ["Джунко Минагава", "Акира Ишида"],
		image: "Files/pandora hearts.png",
	},
	{
		id: 16,
		name: "Paradox Live the Animation",
		tags: ["Аюму Мурасе","Гакуто Кадживара", "Шоя Чиба", "Токи Шуничи"],
		image: "Files/paradox live.png",
	},
	{
		id: 17,
		name: "Diamond no Ace",
		tags: ["Такахиро Сакураи", "Рёта Оосака","Нобунага Шимазаки","Юки Каджи","Оно Кеншо","Шотаро Морикубо","Шинтаро Асанума","Йошицугу Мацуока"],
		image: "Files/diamond no ace.png",
	},
];

//функция для заполнения страницы карточками
function fillpage(cards){
	cardscontainer.innerHTML = "";
	for(let i=0; i<cards.length;i++){
		let div = document.createElement('div');
		cardscontainer.appendChild(div);
		div.className = "card";
		let img = document.createElement('img');
		div.appendChild(img);
		img.src = cards[i].image;
		let div2 = document.createElement('div');
		div.appendChild(div2);
		div2.className = "card_content";
		div2.textContent = cards[i].name;
		cardscontainer.append(div);
	}
};

fillpage(cards);

//функция для фильтрации карточек
function filtercards(){
	let text = input.value.toLowerCase();
	let check = checkboxes.querySelectorAll('input:checked');
	let checktags = [];
	let result = [];
	for(let i=0;i<check.length;i++){
		checktags.push(check[i].value);
	}
	for(let i=0;i<cards.length;i++){
		if(cards[i].name.toLowerCase().includes(text)){
			let checked = true;
			for(let j=0;j<checktags.length;j++){
				if(!cards[i].tags.includes(checktags[j])){
					checked = false;
					break;
				}
			}
			if(checked){
				result.push(cards[i]);
			}
		}
	}
	fillpage(result);
};

//добавления слушателя к событиям
input.addEventListener('input', filtercards);
checkboxes.addEventListener('change', filtercards);

//функция для выпадающего списка тегов
function openlist(){
	if (seiyuuselect.style.display == 'grid'){
		seiyuuselect.style.display = 'none';
	}
	else{
		seiyuuselect.style.display = 'grid';
		seiyuuselect.style.gridTemplateColumns = 'repeat(5, minmax(120px, 1fr))';
	}
};

//добавления слушателя к событию
selectcheckboxbutton.addEventListener('click', openlist);
