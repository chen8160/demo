import { create } from "zustand";

const useStore = create((set) => ({
    selectedDocument: null,
    searchQuery: '',
    chatbotVisible: false,
    messages: [],
    setSelectedDocument: (doc) => set({ selectedDocument: doc }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    openChatbot: () => set(() => ({ chatbotVisible: true })),
    closeChatbot: () => set(() => ({ chatbotVisible: false })),
    addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
    resetMessages: () => set({ messages: [] }),
    fakeBotResponse: (response) => set((state) => ({ messages: [...state.messages, { content: response, sender: 'bot' }] })),
    reset: () => set({
        selectedDocument: null,
        searchQuery: '',
        messages: [],
    }),
}));

export default useStore;
