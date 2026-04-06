const axios = require('axios');

const handleChat = async (req, res) => {
  const { prompt, mode } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  let fullPrompt = prompt;
  switch (mode) {
    case 'Explain':
      fullPrompt = `Explain this concept in detail: ${prompt}`;
      break;
    case 'Summarize':
      fullPrompt = `Summarize this text: ${prompt}`;
      break;
    case 'Quiz':
      fullPrompt = `Create a short quiz with 3 questions on: ${prompt}`;
      break;
    case 'ELI5':
      fullPrompt = `Explain this like I'm 5 years old: ${prompt}`;
      break;
    default:
      fullPrompt = prompt;
  }

  try {
    const ollamaResponse = await axios.post('http://localhost:11434/api/generate', {
      model: 'qwen3:8b-q4_K_M',
      prompt: fullPrompt,
      stream: false,
    }, {
      timeout: 60000, // 60 seconds timeout
    });

    const aiResponse = ollamaResponse.data.response;

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Ollama API error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      res.status(503).json({ error: 'Ollama is not running. Please start Ollama on localhost:11434' });
    } else {
      res.status(500).json({ error: 'Failed to generate response' });
    }
  }
};

module.exports = { handleChat };