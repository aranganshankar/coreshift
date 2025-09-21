// Motivational quotes
const quotes = [
    'You are enough just as you are.',
    'Every day is a fresh start.',
    'Keep going, you’ve got this!'
  ];
  
  function displayQuote() {
    const quoteEl = document.getElementById('motivational-quote');
    if (quoteEl) {
      const today = new Date().getDate();
      quoteEl.textContent = quotes[today % quotes.length];
    }
  }
  
  displayQuote();