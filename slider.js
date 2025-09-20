const cards = document.querySelectorAll('.card');
let current = 0;

function showCard(idx) {
    cards.forEach((card, i) => {
        card.classList.toggle('active', i === idx);
    });
}

document.querySelector('.prev').onclick = () => {
    current = (current - 1 + cards.length) % cards.length;
    showCard(current);
};

document.querySelector('.next').onclick = () => {
    current = (current + 1) % cards.length;
    showCard(current);
};

showCard(current);