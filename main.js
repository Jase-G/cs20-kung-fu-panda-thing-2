//event listeners
document.getElementById('search').addEventListener('click', searchClicked);

//vars
let char_img = document.getElementById("main-img")
let char_name = document.getElementById("character-name")
let char_quote = document.getElementById("quote")

const characters = {
  'po':              { name: 'Po',             img: 'img/po.png',      quote: 'Buddy, I am the Dragon Warrior.' },
  'dragon warrior':  { name: 'Po',             img: 'img/po.png',      quote: 'Buddy, I am the Dragon Warrior.' },
  'tigress':         { name: 'Master Tigress', img: 'img/tigress.png', quote: 'That was pretty hardcore!' },
  'master tigress':  { name: 'Master Tigress', img: 'img/tigress.png', quote: 'That was pretty hardcore!' },
  'mantis':          { name: 'Master Mantis',  img: 'img/mantis.png',  quote: 'Fear the bug!' },
  'master mantis':   { name: 'Master Mantis',  img: 'img/mantis.png',  quote: 'Fear the bug!' },
  'monkey':          { name: 'Master Monkey',  img: 'img/monkey.png',  quote: 'We should hang out.' },
  'master monkey':   { name: 'Master Monkey',  img: 'img/monkey.png',  quote: 'We should hang out.' },
  'crane':           { name: 'Master Crane',   img: 'img/crane.png',   quote: 'You can chain my body, but you will never chain my warrior spirit!' },
  'master crane':    { name: 'Master Crane',   img: 'img/crane.png',   quote: 'You can chain my body, but you will never chain my warrior spirit!' },
  'viper':           { name: 'Master Viper',   img: 'img/viper.png',   quote: "I don't need to bite to fight!" },
  'master viper':    { name: 'Master Viper',   img: 'img/viper.png',   quote: "I don't need to bite to fight!" },
  'shifu':           { name: 'Master Shifu',   img: 'img/shifu.png',   quote: 'There is now a Level Zero.' },
  'master shifu':    { name: 'Master Shifu',   img: 'img/shifu.png',   quote: 'There is now a Level Zero.' },
  'ping':            { name: 'Mr. Ping',       img: 'img/mr-ping.png', quote: 'We are noodle folk, broth runs through our veins!' },
  'mr. ping':        { name: 'Mr. Ping',       img: 'img/mr-ping.png', quote: 'We are noodle folk, broth runs through our veins!' },
};

// ── Functions ────────────────────────────────────────────────────────────────
function searchClicked() {
  var input = document.getElementById('input-name').value.toLowerCase();
  if (characters[input]) {
    char_name.innerHTML = characters[input].name;
    char_img.src = characters[input].img;
    char_quote.innerHTML = characters[input].quote;
  } else {
    char_name.innerHTML = "?????";
    char_img.src = "img/question-mark.png";
    char_quote.innerHTML = "Character Not Found";
  }
}