import { apiPost } from '../lib/api';

export const chatService = {
    sendMessage: async (message, history) => {
        return apiPost('/api/chat/message', { message, history });
    }
};
