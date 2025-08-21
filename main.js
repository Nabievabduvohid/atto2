// ATTO-like main interactions
(function () {
  const addBtn = document.querySelector('.add-card-btn');
  const topupBtn = document.getElementById('topupBtn');

  if (addBtn) addBtn.addEventListener('click', (e) => {
    // Allow navigation via href, but ensure we don't duplicate listeners
  });

  if (topupBtn) topupBtn.addEventListener('click', () => {
    location.href = 'tel.html';
  });

  // Load saved card
  const savedCard = localStorage.getItem('userCard');
  const cardNumberEl = document.querySelector('.card-number');
  const addCardBtnEl = document.querySelector('.add-card-btn');

  if (savedCard && cardNumberEl) {
    const masked = savedCard.replace(/^(\d{4})\d{8}(\d{4})$/, '$1 **** **** $2');
    cardNumberEl.textContent = masked;
    if (addCardBtnEl) addCardBtnEl.classList.add('hidden');
  }

  // Balance
  function formatUZS(n){
    try {
      return new Intl.NumberFormat('uz-UZ').format(Number(n) || 0);
    } catch {
      return String(n);
    }
  }
  const savedMoney = parseInt(localStorage.getItem('narh') || '0', 10);
  const balanceEl = document.querySelector('.balance');
  if (balanceEl) {
    balanceEl.innerHTML = formatUZS(savedMoney);
  }

  // Time
  function updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    const timeEl = document.querySelector('.time');
    if (timeEl) timeEl.textContent = timeString;
  }
  updateTime();
  setInterval(updateTime, 30_000);
})();
