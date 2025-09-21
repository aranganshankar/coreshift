// _/js/journal.js
import { analyzeSentiment, generatePrompt } from './gemini.js';
import { saveJournalEntry, getCurrentUser } from './firestore.js';

document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const journalContent = document.getElementById('journal-content');
  const chatMessages = document.getElementById('chat-messages');
  const journalError = document.getElementById('journal-error');
  const sentimentAnalysis = document.getElementById('sentiment-analysis');
  const newPromptButton = document.getElementById('new-prompt-btn');

  // 1. Get an initial prompt
  async function getNewPrompt() {
    displayMessage('system', 'Generating a new prompt...'); // Show loading message
    try {
        const promptText = await generatePrompt();
        // Clear loading and show the prompt
        const systemMessages = chatMessages.querySelectorAll('.system-message');
        systemMessages[systemMessages.length - 1].textContent = promptText;
        journalContent.placeholder = 'Type your response to the prompt above...';
    } catch (error) {
        console.error(error);
        journalError.textContent = 'Could not generate a new prompt. Is your API key set correctly?';
    }
    
  }

  // 2. Display messages in the chat window
  function displayMessage(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', `${sender}-message`);
    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to the bottom
  }

  // 3. Handle form submission
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const entryText = journalContent.value.trim();
    const user = getCurrentUser();

    if (!entryText) return;
    if (!user) {
        journalError.textContent = 'You must be logged in to save an entry.';
        return;
    }

    displayMessage('user', entryText);
    journalContent.value = ''; // Clear input
    sentimentAnalysis.textContent = 'Analyzing...'; // Show analyzing message

    try {
      // Save to Firestore
      await saveJournalEntry(user.uid, entryText);

      // Analyze sentiment with Gemini
      const sentiment = await analyzeSentiment(entryText);
      sentimentAnalysis.textContent = `Sentiment: ${sentiment}`;

      // Get a new prompt for the next entry
      await getNewPrompt();

    } catch (error) {
      console.error('Error processing journal entry:', error);
      journalError.textContent = `Error: ${error.message}`;
      sentimentAnalysis.textContent = ''; // Clear analyzing message
    }
  });

  // 4. New Prompt Button
  newPromptButton.addEventListener('click', getNewPrompt);
  
  // Add API Key Manager if it doesn't exist
  if (!document.querySelector('api-key-manager')) {
    const apiKeyManager = document.createElement('api-key-manager');
    document.body.insertBefore(apiKeyManager, document.body.firstChild);
  }

  // Initial prompt load
  getNewPrompt();
});
