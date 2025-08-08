


let scoreHome = 0;
let scoreGuest = 0;

function addScoreHome(points) {
    scoreHome += points;
    document.getElementById("score-h").textContent = scoreHome;
}

function addScoreGuest(points) {
    scoreGuest += points;
    document.getElementById("score-g").textContent = scoreGuest;
}

function resetScoreHome() {
    scoreHome = 0;
    document.getElementById("score-h").textContent = scoreHome;
}

function resetScoreGuest() {
    scoreGuest = 0;
    document.getElementById("score-g").textContent = scoreGuest;
}

function resetScore() {
    scoreHome = 0;
    scoreGuest = 0;
    document.getElementById("score-h").textContent = scoreHome;
    document.getElementById("score-g").textContent = scoreGuest;
}