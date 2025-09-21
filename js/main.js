// Updated js/main.js
document.addEventListener('DOMContentLoaded', async () => {
  displayQuote();

  const aiPrompt = document.getElementById('ai-prompt');
  if (aiPrompt) {
    aiPrompt.textContent = await generatePrompt();
  }

  const weeklySummary = document.getElementById('weekly-summary');
  if (weeklySummary) {
    const user = firebase.auth().currentUser;
    if (user) {
      const entries = await getWeeklyEntries(user.uid);
      weeklySummary.textContent = await generateWeeklySummary(entries);
    }
  }
});