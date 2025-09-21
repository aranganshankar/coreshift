// Updated js/firestore.js
// ... (previous code)

async function getWeeklyEntries(userId) {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return db.collection('users').doc(userId).collection('entries')
    .where('createdAt', '>=', sevenDaysAgo)
    .get()
    .then(snapshot => snapshot.docs.map(doc => doc.data()));
}

// In journal.html script
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
if (chatForm) {
  // Load previous messages or prompt
  generatePrompt().then(prompt => {
    addMessage('ai', prompt);
  });

  chatForm.addEventListener('submit', async e => {
    e.preventDefault();
    const content = document.getElementById('journal-content').value.trim();
    if (!content) return;

    addMessage('user', content);
    document.getElementById('journal-content').value = '';

    const sentiment = await analyzeSentiment(content);
    addMessage('ai', `Sentiment: ${sentiment}`);

    saveJournalEntry(content, sentiment);
  });
}

function addMessage(sender, text) {
  const bubble = document.createElement('div');
  bubble.classList.add('chat-bubble', `${sender}-bubble`);
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function saveJournalEntry(content, sentiment) {
  const user = firebase.auth().currentUser;
  if (!user) return;

  try {
    await db.collection('users').doc(user.uid).collection('entries').add({
      content: content,
      sentiment: sentiment,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (error) {
    document.getElementById('journal-error').textContent = error.message;
  }
}