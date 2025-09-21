const playersData = [
    { "name": "Lamine Yamal", "country": "Spain", "teams": ["Barcelona"], "leagues": ["LaLiga"], "trophies": ["LaLiga Winner", "EURO"] },
    { "name": "Jude Bellingham", "country": "England", "teams": ["Borussia Dortmund", "Real Madrid"], "leagues": ["Bundesliga", "LaLiga"], "trophies": ["Champions League", "LaLiga Winner"] },
    { "name": "Erling Haaland", "country": "Norway", "teams": ["Borussia Dortmund", "Manchester City"], "leagues": ["Bundesliga", "Premier League"], "trophies": ["Premier League Golden Boot", "Champions League Golden Boot", "Champions League", "Premier League Winner"] },
    { "name": "Kylian Mbappe", "country": "France", "teams": ["PSG", "Real Madrid", "Monaco"], "leagues": ["LaLiga", "Ligue 1"], "trophies": ["World Cup", "World Cup Golden Boot", "Ligue 1 Winner", "LaLiga Golden Boot", "Champions League Golden Boot", "Ligue 1 Golden Boot"] },
    { "name": "Vinicius Junior", "country": "Brazil", "teams": ["Real Madrid"], "leagues": ["LaLiga"], "trophies": ["LaLiga Winner", "Champions League"] },
    { "name": "Bukayo Saka", "country": "England", "teams": ["Arsenal"], "leagues": ["Premier League Winner"], "trophies": [] },
    { "name": "Pedri", "country": "Spain", "teams": ["Barcelona"], "leagues": ["LaLiga"], "trophies": ["LaLiga Winner", "EURO"] },
    { "name": "Florian Wirtz", "country": "Germany", "teams": ["Bayer 04 Leverkusen", "Liverpool"], "leagues": ["Bundesliga", "Premier League"], "trophies": ["Bundesliga Winner"] },
    { "name": "Jamal Musiala", "country": "Germany", "teams": ["Bayern München"], "leagues": ["Bundesliga"], "trophies": ["EURO Golden Boot", "Champions League", "Bundesliga Winner"] },
    { "name": "Federico Valverde", "country": "Uruguay", "teams": ["Real Madrid"], "leagues": ["LaLiga"], "trophies": ["Champions League", "LaLiga Winner"] },
    { "name": "Cole Palmer", "country": "England", "teams": ["Chelsea", "Manchester City"], "leagues": ["Premier League"], "trophies": ["Champions League", "Premier League Winner"] },
    { "name": "Declan Rice", "country": "England", "teams": ["Arsenal", "West Ham United"], "leagues": ["Premier League"], "trophies": [] },
    { "name": "Alexander Isak", "country": "Sweden", "teams": ["Liverpool", "Newcastle United", "Real Sociedad", "Borussia Dortmund"], "leagues": ["Premier League", "LaLiga", "Bundesliga"], "trophies": [] },
    { "name": "Rodri", "country": "Spain", "teams": ["Villarreal", "Atletico Madrid", "Manchester City"], "leagues": ["LaLiga", "Premier League"], "trophies": ["EURO", "Champions League", "Premier League Winner", "Ballon d'Or"] },
    { "name": "Julian Alvarez", "country": "Argentina", "teams": ["Manchester City", "Atletico Madrid"], "leagues": ["Premier League", "LaLiga"], "trophies": ["World Cup", "Copa America", "Champions League", "Premier League Winner"] },
    { "name": "Michael Olise", "country": "France", "teams": ["Crystal Palace", "Bayern München"], "leagues": ["Bundesliga", "Premier League"], "trophies": ["Bundesliga Winner"] },
    { "name": "Alexis Mac Allister", "country": "Argentina", "teams": ["Liverpool", "Brighton"], "leagues": ["Premier League"], "trophies": ["World Cup", "Copa America", "Premier League Winner"] },
    { "name": "Phil Foden", "country": "England", "teams": ["Manchester City"], "leagues": ["Premier League"], "trophies": ["Champions League", "Premier League Winner"] },
    { "name": "Lautaro Martinez", "country": "Argentina", "teams": ["Inter"], "leagues": ["Serie A"], "trophies": ["World Cup", "Copa America", "Serie A Winner", "Serie A Golden Boot", "Copa America Golden Boot"] },
    { "name": "Desire Doue", "country": "France", "teams": ["PSG", "Stade Rennais"], "leagues": ["Ligue 1"], "trophies": ["Champions League", "Ligue 1 Winner"] },
    { "name": "Moises Caicedo", "country": "Ecuador", "teams": ["Brighton", "Chelsea"], "leagues": ["Premier League"], "trophies": [] },
    { "name": "Khvicha Kvaratskhelia", "country": "Georgia", "teams": ["Napoli", "PSG"], "leagues": ["Serie A", "Ligue 1"], "trophies": ["Champions League", " Serie A Winner", "Ligue 1 Winner"] },
    { "name": "Rodrygo", "country": "Brazil", "teams": ["Real Madrid"], "leagues": ["LaLiga"], "trophies": ["Champions League", "LaLiga Winner"] },
    { "name": "Raphinha", "country": "Brazil", "teams": ["Barcelona", "Stade Rennais", "Leeds United", "Sporting CP"], "leagues": ["LaLiga", "Ligue 1", "Premier League", "Primeira Liga"], "trophies": ["Champions League Golden Boot", "LaLiga Winner", "Primeira Liga Winner"] },
    { "name": "Ousmane Dembele", "country": "France", "teams": ["Barcelona", "PSG", "Borussia Dortmund", "Stade Rennais"], "leagues": ["LaLiga", "Bundesliga", "Ligue 1"], "trophies": ["Ligue 1 Golden Boot", "World Cup", "Champions League", "LaLiga Winner", "Ligue 1 Winner"] },
    { "name": "Martin Odegaard", "country": "Norway", "teams": ["Real Madrid", "Arsenal", "Real Sociedad"], "leagues": ["LaLiga", "Premier League"], "trophies": [] },
    { "name": "Alessandro Bastoni", "country": "Italy", "teams": ["Parma", "Inter", "Atalanta"], "leagues": ["Serie A"], "trophies": ["EURO", "Serie A Winner"] },
    { "name": "Benjamin Sesko", "country": "Slovenia", "teams": ["Manchester United", "Leipzig"], "leagues": ["Premier League", "Bundesliga"], "trophies": [] },
    { "name": "Cristiano Ronaldo", "country": "Portugal", "teams": ["Manchester United", "Real Madrid", "Juventus", "Sporting CP"], "leagues": ["Premier League", "LaLiga", "Serie A", "Primeira Liga"], "trophies": ["LaLiga Golden Boot", "EURO Golden Boot", "Premier League Golden Boot", "Serie A Golden Boot", "Ballon d'Or", "Champions League", "EURO", "Premier League Winner", "LaLiga Winner", "Serie A Winner", "Primeira Liga Winner", "Champions League Golden Boot"] },
    { "name": "Lionel Messi", "country": "Argentina", "teams": ["PSG", "Barcelona"], "leagues": ["Ligue 1", "LaLiga"], "trophies": ["Ballon d'Or", "LaLiga Golden Boot", "Copa America Golden Boot", "Champions League Golden Boot", "World Cup", "Copa America", "Champions League", "LaLiga Winner", "Ligue 1 Winner"] },
    { "name": "Luka Modric", "country": "Croatia", "teams": ["Real Madrid", "Milan", "Tottenham"], "leagues": ["LaLiga", "Serie A", "Premier League"], "trophies": ["Ballon d'Or", "Champions League", "LaLiga Winner"] },
    { "name": "Gianluigi Buffon", "country": "Italy", "teams": ["PSG", "Juventus", "Parma"], "leagues": ["Ligue 1", "Serie A"], "trophies": ["World Cup", "Serie A Winner", "Ligue 1 Winner"] },
    { "name": "Gianluigi Donnarumma", "country": "Italy", "teams": ["Milan", "PSG", "Manchester City"], "leagues": ["Serie A", "Premier League", "Ligue 1"], "trophies": ["EURO", "Champions League", "Ligue 1 Winner"] },
    { "name": "Mohammed Salah", "country": "Egypt", "teams": ["Liverpool", "Chelsea", "Roma", "Fiorentina"], "leagues": ["Premier League", "Serie A"], "trophies": ["Premier League Golden Boot", "Champions League", "Premier League Winner"] },
    { "name": "Marco Van Basten", "country": "Netherlands", "teams": ["Milan"], "leagues": ["Serie A"], "trophies": ["Ballon d'Or", "Serie A Golden Boot", "EURO Golden Boot", "Serie A Winner"] },
    { "name": "Alfredo Di Stefano", "country": "Spain", "teams": ["Real Madrid"], "leagues": ["LaLiga"], "trophies": ["Ballon d'Or", "LaLiga Golden Boot", "Copa America", "LaLiga Winner"] },
    { "name": "Franz Beckenbauer", "country": "Germany", "teams": ["Bayern München"], "leagues": ["Bundesliga"], "trophies": ["Ballon d'Or", "World Cup", "Bundesliga Winner", "EURO"] },
    { "name": "Zinedine Zidane", "country": "France", "teams": ["Real Madrid", "Juventus"], "leagues": ["LaLiga", "Serie A"], "trophies": ["Ballon d'Or", "World Cup", "EURO", "LaLiga Winner", "Serie A Winner"] },
    { "name": "Ronaldo Nazario", "country": "Brazil", "teams": ["Barcelona", "Real Madrid", "Inter", "Milan"], "leagues": ["LaLiga", "Serie A"], "trophies": ["Ballon d'Or", "LaLiga Golden Boot", "World Cup Golden Boot", "Champions League Golden Boot", "World Cup", "Copa America", "LaLiga Winner"] },
    { "name": "Diego Maradona", "country": "Argentina", "teams": ["Barcelona", "Sevilla", "Napoli"], "leagues": ["LaLiga", "Serie A"], "trophies": ["Serie A Golden Boot", "World Cup", "Serie A Winner", "LaLiga Winner"] },
    { "name": "Ruud Gullit", "country": "Netherlands", "teams": ["Milan", "Chelsea"], "leagues": ["Serie A", "Premier League"], "trophies": ["Ballon d'Or", "EURO", "Serie A Winner"] },
    { "name": "Roberto Baggio", "country": "Italy", "teams": ["Inter", "Milan", "Juventus", "Fiorentina"], "leagues": ["Serie A"], "trophies": ["Ballon d'Or", "Serie A Winner"] },
    { "name": "Thierry Henry", "country": "France", "teams": ["Monaco", "Juventus", "Arsenal", "Barcelona"], "leagues": ["Ligue 1", "Serie A", "Premier League", "LaLiga"], "trophies": ["Premier League Golden Boot", "World Cup", "EURO", "Champions League", "LaLiga Winner", "Ligue 1 Winner", "Premier League Winner"] },
    { "name": "Ronaldinho", "country": "Brazil", "teams": ["PSG", "Barcelona", "Milan"], "leagues": ["Ligue 1", "Serie A", "LaLiga"], "trophies": ["Ballon d'Or", "World Cup", "Copa America", "Champions League", "LaLiga Winner", "Serie A Winner"] },
    { "name": "Wayne Rooney", "country": "England", "teams": ["Everton", "Manchester United"], "leagues": ["Premier League"], "trophies": ["Champions League", "Premier League Winner"] },
    { "name": "Michael Laudrup", "country": "Denmark", "teams": ["Juventus", "Lazio", "Barcelona", "Real Madrid"], "leagues": ["Serie A", "LaLiga"], "trophies": ["LaLiga Winner", "Serie A Winner"] },
    { "name": "Carlos Tevez", "country": "Argentina", "teams": ["West Ham United", "Manchester City", "Manchester United", "Juventus"], "leagues": ["Premier League", "Serie A"], "trophies": ["Premier League Golden Boot", "Champions League", "Premier League Winner", "Serie A Winner"] },
    { "name": "Arda Turan", "country": "Turkey", "teams": ["Atletico Madrid", "Barcelona"], "leagues": ["LaLiga"], "trophies": ["LaLiga Winner"] },
    { "name": "Rivaldo", "country": "Brazil", "teams": ["Barcelona", "Milan"], "leagues": ["Serie A", "LaLiga"], "trophies": ["Ballon d'Or", "Champions League Golden Boot", "Copa America Golden Boot", "World Cup", "Copa America", "Champions League", "LaLiga Winner", "Serie A Winner"] },
    { "name": "Orkun Kökçü", "country": "Turkey", "teams": ["Benfica"], "leagues": ["Primeira Liga"], "trophies": ["Primeira Liga Winner"] }
];

const cardData = [
    { text: "Argentina", type: "country" },
    { text: "Manchester United", type: "teams" },
    { text: "Champions League", type: "trophies" },
    { text: "LaLiga", type: "leagues" },
    { text: "EURO", type: "trophies" },
    { text: "Italy", type: "country" },
    { text: "Primeira Liga", type: "leagues" },
    { text: "Juventus", type: "teams" },
    { text: "Milan", type: "teams" },
    { text: "Ballon d'Or", type: "trophies" },
    { text: "Netherlands", type: "country" },
    { text: "Premier League Winner", type: "trophies" },
    { text: "England", type: "country" },
    { text: "Borussia Dortmund", type: "teams" },
    { text: "Copa America", type: "trophies" },
    { text: "LaLiga Golden Boot", type: "trophies" }
];

let remainingPlayers = [];
let currentPlayer = null;
let allCards = null;
let correctCount = 0;
let incorrectCount = 0;
let timerInterval = null;
let userName = '';
let playersLeft = 50;

let leaderboardData = JSON.parse(localStorage.getItem('futbolcu-leaderboard')) || [];

const introScreen = document.getElementById('introScreen');
const startScreen = document.getElementById('startScreen');
const startNameButton = document.getElementById('startNameButton');
const playerNameInput = document.getElementById('playerNameInput');
const startButton = document.getElementById('startButton');
const gameScreen = document.getElementById('gameScreen');
const welcomeMessage = document.getElementById('welcomeMessage');
const playerNameDisplay = document.getElementById('playerNameDisplay');
const playersLeftDisplay = document.getElementById('playersLeft');
const cardGrid = document.querySelector('.card-grid');
const skipButton = document.getElementById('skipButton');
const correctScore = document.getElementById('correctScore');
const incorrectScore = document.getElementById('incorrectScore');
const timerDisplay = document.getElementById('timer');
const themeToggle = document.getElementById('theme-toggle');
const popup = document.getElementById('popup');
const popupMessage = document.getElementById('popupMessage');
const popupTime = document.getElementById('popupTime');
const restartButton = document.getElementById('restartButton');
const closeButton = document.getElementById('closeButton');
const leaderboard = document.getElementById('leaderboard');
const leaderboardList = document.getElementById('leaderboardList');

document.addEventListener('DOMContentLoaded', () => {
    introScreen.classList.remove('hidden');
    startScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');
    popup.classList.add('hidden');
    leaderboard.classList.remove('hidden');
    renderCards();
    allCards = document.querySelectorAll('.card');
    renderLeaderboard();
});

function renderCards() {
    cardGrid.innerHTML = '';
    cardData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = item.text;
        card.dataset.type = item.type;
        cardGrid.appendChild(card);
    });
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.querySelector('i').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
});

startNameButton.addEventListener('click', () => {
    const inputName = playerNameInput.value.trim();
    if (inputName) {
        userName = inputName;
        welcomeMessage.textContent = `Hoş geldin, ${userName}!`;
        introScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
        leaderboard.classList.add('hidden'); 
    } else {
        alert("Lütfen adınızı girin!");
    }
});

startButton.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    initializeGame();
    startTimer();
});

skipButton.addEventListener('click', () => {
    if (remainingPlayers.length > 0) {
        // Geçilen oyuncuyu listeden çıkar
        remainingPlayers.splice(remainingPlayers.indexOf(currentPlayer), 1);
        playersLeft--;
    }

    if (playersLeft <= 0 || remainingPlayers.length === 0) {
        endGame(false);
    } else {
        selectRandomPlayer();
    }
    updateScoreboard();
});

function initializeGame() {
    remainingPlayers = shuffleArray([...playersData]);
    correctCount = 0;
    incorrectCount = 0;
    playersLeft = playersData.length;
    updateScoreboard();
    selectRandomPlayer();
    
    popup.classList.add('hidden');
    allCards.forEach(card => {
        card.classList.remove('correct', 'incorrect');
        card.style.pointerEvents = 'auto';
    });
    skipButton.style.pointerEvents = 'auto';
}

function selectRandomPlayer() {
    if (remainingPlayers.length === 0) {
        endGame(false); // Tüm oyuncular bittiğinde oyunu bitir
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * remainingPlayers.length);
    currentPlayer = remainingPlayers[randomIndex];
    
    playerNameDisplay.textContent = currentPlayer.name;
    playersLeftDisplay.textContent = `Kalan Oyuncu: ${playersLeft}`;
}

cardGrid.addEventListener('click', (event) => {
    const clickedCard = event.target;
    if (clickedCard.classList.contains('card') && !clickedCard.classList.contains('correct')) {
        checkAnswer(clickedCard);
    }
});

function checkAnswer(card) {
    const cardText = card.textContent.trim();
    const cardType = card.dataset.type;
    let isCorrect = false;

    switch(cardType) {
        case 'country':
            if (currentPlayer.country === cardText) isCorrect = true;
            break;
        case 'teams':
            if (currentPlayer.teams.includes(cardText)) isCorrect = true;
            break;
        case 'leagues':
            if (currentPlayer.leagues.includes(cardText)) isCorrect = true;
            break;
        case 'trophies':
            if (currentPlayer.trophies.includes(cardText)) isCorrect = true;
            break;
    }

    if (isCorrect) {
        card.classList.add('correct');
        card.style.pointerEvents = 'none';
        correctCount++;
        
        // Doğru tahmin edilen oyuncuyu remainingPlayers listesinden kaldır
        remainingPlayers = remainingPlayers.filter(p => p.name !== currentPlayer.name);
        playersLeft--;
        updateScoreboard();

        const allCorrect = [...allCards].every(c => c.classList.contains('correct'));
        if (allCorrect) {
            endGame(true);
        } else {
            selectRandomPlayer();
        }
    } else {
        card.classList.add('incorrect');
        setTimeout(() => { card.classList.remove('incorrect'); }, 500);
        
        // Yanlış tahmin edilirse de oyuncuyu listeden kaldır
        remainingPlayers = remainingPlayers.filter(p => p.name !== currentPlayer.name);
        playersLeft--;
        
        incorrectCount++;
        updateScoreboard();

        if (playersLeft <= 0 || remainingPlayers.length === 0) {
            endGame(false);
        } else {
            selectRandomPlayer();
        }
    }
}

function startTimer() {
    let startTime = Date.now();
    timerInterval = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const minutes = Math.floor(elapsedTime / 60000);
        const seconds = Math.floor((elapsedTime % 60000) / 1000);
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateScoreboard() {
    correctScore.textContent = correctCount;
    incorrectScore.textContent = incorrectCount;
    playersLeftDisplay.textContent = `Kalan Oyuncu: ${playersLeft}`;
}

function endGame(isWin) {
    stopTimer();
    const finalTime = timerDisplay.textContent;
    
    allCards.forEach(card => card.style.pointerEvents = 'none');
    skipButton.style.pointerEvents = 'none';

    popupMessage.textContent = isWin ? "Tebrikler, Kazandın!" : "Maalesef Kaybettin!";
    popupTime.textContent = `${userName}, süren: ${finalTime}`;
    popup.classList.remove('hidden');

    if (isWin) {
        addScoreToLeaderboard(userName, finalTime);
    }
    
    gameScreen.classList.add('hidden');
    leaderboard.classList.remove('hidden');
}

restartButton.addEventListener('click', () => {
    popup.classList.add('hidden');
    gameScreen.classList.add('hidden');
    introScreen.classList.remove('hidden');
    leaderboard.classList.remove('hidden');
    initializeGame();
});

closeButton.addEventListener('click', () => {
    popup.classList.add('hidden');
    gameScreen.classList.add('hidden');
    introScreen.classList.remove('hidden');
    leaderboard.classList.remove('hidden');
    initializeGame();
});

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function addScoreToLeaderboard(name, time) {
    const timeInSeconds = parseTime(time);
    leaderboardData.push({ name: name, time: time, seconds: timeInSeconds });
    leaderboardData.sort((a, b) => a.seconds - b.seconds);
    
    leaderboardData = leaderboardData.slice(0, 5);
    
    localStorage.setItem('futbolcu-leaderboard', JSON.stringify(leaderboardData));
    renderLeaderboard();
}

function renderLeaderboard() {
    leaderboardList.innerHTML = '';
    leaderboardData.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = `${entry.name} - ${entry.time}`;
        leaderboardList.appendChild(li);
    });
}

function parseTime(timeString) {
    const parts = timeString.split(':');
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    return minutes * 60 + seconds;
}