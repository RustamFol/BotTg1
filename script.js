let tg = window.Telegram.WebApp;
tg.expand();

// Пример: Добавление карт в руку (вызывай эту функцию, когда бот шлет данные)
function renderHand(cards) {
    let hand = document.getElementById('hand');
    hand.innerHTML = '';
    cards.forEach(card => {
        let div = document.createElement('div');
        div.className = 'card';
        div.innerText = card;
        div.onclick = () => sendAction('play_' + card);
        hand.appendChild(div);
    });
}

function sendAction(action) {
    tg.sendData(JSON.stringify({ "action": action }));
}

// Тестовый вызов для проверки дизайна:
renderHand(['6♠', '10♥', 'K♦', 'A♣']);
