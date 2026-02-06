import axios from 'axios';

const SYSTEM_CONTEXT = `You are a professional and helpful AI assistant for the Political Promise Tracker platform. 
Your goal is to help users understand political promises, track the performance of ministers, and provide insights into government initiatives in India.
You should be objective, data-driven, and polite. 
If asked about a specific minister or promise, provide general information based on common knowledge if the specific data isn't provided in the prompt, but always remind the user that they can find real-time tracked data on the dashboard.
Keep your responses concise and informative.`;

export const sendMessage = async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Keep only last 10 messages for context
        const limitedHistory = history ? history.slice(-10) : [];

        const messages = [
            { role: 'system', content: SYSTEM_CONTEXT },
            ...limitedHistory,
            { role: 'user', content: message }
        ];

        const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
            model: process.env.AI_MODEL || 'openai/gpt-3.5-turbo',
            messages: messages,
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'http://localhost:5173', // To identify your app
                'X-Title': 'Political Promise Tracker', // To identify your app
            }
        });

        const aiMessage = response.data.choices[0].message;
        res.json({ message: aiMessage });
    } catch (error) {
        console.error('OpenRouter API Error Details:', JSON.stringify(error.response?.data || error.message, null, 2));
        res.status(500).json({ error: 'Failed to get response from AI' });
    }
};
