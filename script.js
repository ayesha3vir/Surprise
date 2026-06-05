// Birthday surprise page interaction and animation script.
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseSection = document.getElementById('surpriseSection');
const typingText = document.getElementById('typingText');
const closeBtn = document.getElementById('closeBtn');
const confettiZone = document.querySelector('.confetti-zone');

const surpriseMessage = "You are an amazing friend and I'm grateful I met you online ❤️";
let typingIndex = 0;

function createConfetti(count = 32) {
  confettiZone.innerHTML = '';
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const color = ['#ffbdd7', '#ffd6e7', '#ffe4ec', '#ffc0cb'][i % 4];
    const size = 8 + Math.random() * 10;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.2}px`;
    piece.style.background = color;
    piece.style.left = `${Math.random() * 90 + 5}%`;
    piece.style.top = `${Math.random() * 10 + 10}%`;
    piece.style.opacity = `${0.7 + Math.random() * 0.3}`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.animation = `confettiFall ${2 + Math.random() * 1.3}s ease-out forwards ${Math.random() * 0.4}s`;
    confettiZone.appendChild(piece);
  }
}

function mountSurpriseBalloons() {
  const balloonContainer = document.querySelector('.surprise-balloons');
  balloonContainer.innerHTML = '';
  for (let i = 0; i < 5; i += 1) {
    const balloon = document.createElement('div');
    balloon.className = 'balloon surprise-balloon';
    balloon.style.left = `${10 + i * 16}%`;
    balloon.style.top = `${5 + Math.random() * 12}%`;
    balloon.style.width = `${70 + Math.random() * 30}px`;
    balloon.style.height = `${95 + Math.random() * 40}px`;
    balloon.style.animationDuration = `${7 + Math.random() * 3}s`;
    balloonContainer.appendChild(balloon);
  }
}

function typeMessage() {
  typingText.textContent = surpriseMessage.slice(0, typingIndex);
  if (typingIndex < surpriseMessage.length) {
    typingIndex += 1;
    setTimeout(typeMessage, 65);
  }
}

function openSurprise() {
  document.body.style.overflow = 'hidden';
  surpriseSection.classList.add('open');
  surpriseSection.setAttribute('aria-hidden', 'false');
  createConfetti(40);
  mountSurpriseBalloons();
  typingIndex = 0;
  typingText.textContent = '';
  setTimeout(typeMessage, 450);
}

function closeSurprise() {
  document.body.style.overflow = '';
  surpriseSection.classList.remove('open');
  surpriseSection.setAttribute('aria-hidden', 'true');
}

function initializePage() {
  window.addEventListener('load', () => {
    createConfetti(18);
    mountSurpriseBalloons();
  });

  surpriseBtn.addEventListener('click', openSurprise);
  closeBtn.addEventListener('click', closeSurprise);
  surpriseSection.addEventListener('click', event => {
    if (event.target === surpriseSection) {
      closeSurprise();
    }
  });
}

initializePage();
