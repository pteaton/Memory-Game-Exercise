console.log("Up and running!");
var cards = [
   {
       rank: "queen",
       suit: "hearts",
       cardImage: "images/queen-of-hearts.png",
   },
   {
      rank: "queen",
      suit: "diamonds",
      cardImage: "images/queen-of-diamonds.png",
   },

   {
    rank: "king",
    suit: "hearts",
    cardImage: "images/king-of-hearts.png",
   },
    {
    rank: "king",
    suit: "diamonds",
    cardImage: "images/king-of-diamonds.png",
   },
   {
      rank: "jack",
      suit: "hearts",
      cardImage: "images/jack-of-hearts.png",
   },
   {
      rank: "jack",
      suit: "diamonds",
      cardImage: "images/jack-of-diamonds.png",
   },
];

var cardsInPlay = [];
var score = 0;
var pending;
var board = document.getElementById('game-board');
var scoreText = document.getElementById('score');
var statusText = document.getElementById('status-message');

function checkForMatch() {
  var first = cardsInPlay[0];
  var second = cardsInPlay[1];
  if (cards[first.dataset.id].rank === cards[second.dataset.id].rank) {
    score++;
    statusText.textContent = 'You found a match!';
  } else {
    first.src = second.src = 'images/back.png';
    statusText.textContent = 'Try again!';
  }
  scoreText.textContent = 'Score: ' + score;
  cardsInPlay = [];
}

function flipCard() {
  var faceDown = this.getAttribute('src') === 'images/back.png';
  if (!faceDown || cardsInPlay.length === 2) return;
  this.src = cards[this.dataset.id].cardImage;
  cardsInPlay.push(this);
  if (cardsInPlay.length === 2) pending = setTimeout(checkForMatch, 800);
}

function createBoard() {
  clearTimeout(pending);
  board.innerHTML = '';
  cardsInPlay = [];
  score = 0;
  scoreText.textContent = 'Score: 0';
  statusText.textContent = 'Ready!';
  var order = cards.map(function (card, i) { return i; });
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = order[i]; order[i] = order[j]; order[j] = temp;
  }
  order.forEach(function (id) {
    var img = document.createElement('img');
    img.src = 'images/back.png';
    img.alt = 'Playing card';
    img.dataset.id = id;
    img.addEventListener('click', flipCard);
    board.appendChild(img);
  });
}

document.getElementById('reset').addEventListener('click', createBoard);
createBoard();
