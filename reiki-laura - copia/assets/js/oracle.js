if (hasFlipped) return;

const randomCard = oracleCards[Math.floor(Math.random() * oracleCards.length)];

document.getElementById('oracleImg').src = randomCard.image;
document.getElementById('oracleTitle').innerText = randomCard.name;
document.getElementById('oracleMessage').innerText = randomCard.message;
document.getElementById('oracleAffirmation').innerText = `"${randomCard.affirmation}"`;

document.querySelector('.card-container').classList.add('flipped');
hasFlipped = true;
}

function resetCard() {
    document.querySelector('.card-container').classList.remove('flipped');
    hasFlipped = false;
}
