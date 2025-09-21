// _/js/gemini.js - Gemini API Integration

// Function to get the API key from session storage
function getApiKey() {
  const apiKey = sessionStorage.getItem('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('Gemini API Key not found. Please set it using the API Key Manager.');
  }
  return apiKey;
}

// Generic function to make API calls
async function callGeminiApi(prompt) {
  const apiKey = getApiKey();
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }]
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Gemini API Error:', errorData);
    throw new Error(`Gemini API request failed: ${errorData.error.message}`);
  }

  const data = await response.json();
  if (data.candidates && data.candidates.length > 0) {
    return data.candidates[0].content.parts[0].text;
  } else if (data.promptFeedback && data.promptFeedback.blockReason) {
    throw new Error(`Prompt was blocked: ${data.promptFeedback.blockReason}`);
  } else {
    throw new Error('No content generated. Check your prompt and API key.');
  }
}

export async function generatePrompt() {
  try {
    return await callGeminiApi('Generate a personalized journaling prompt for a student focused on mental wellbeing, like "What made you smile today?"');
  } catch (error) {
    console.error('Gemini Prompt Error:', error);
    return 'Error generating prompt. Is your API Key correct?';
  }
}

export async function analyzeSentiment(text) {
  try {
    return await callGeminiApi(`Analyze the sentiment of this journal entry: "${text}". Return one word: positive, negative, or neutral, and a mood score from -1 to 1 in parentheses. For example: Positive (0.8)`);
  } catch (error) {
    console.error('Gemini Sentiment Error:', error);
    return 'Could not analyze sentiment.';
  }
}
