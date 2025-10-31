import './chatWindow.css';
import useStore from '../../store/globalStore';
import { useState, useRef, useEffect } from 'react';
import useTimer from '../../hooks/useTimer';

function ChatWindow() {
    const { messages, addMessage, resetMessages, closeChatbot, fakeBotResponse } = useStore();
    const [inputMessage, setInputMessage] = useState('');
    const { timeElapsed, resetTimer } = useTimer();
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleClose = () => {
        closeChatbot();
        resetMessages();
    };

    const handleReset = () => {
        resetMessages();
        resetTimer();
    };

    const handleSend = () => {
        if (inputMessage.trim()) {
            addMessage({ content: inputMessage, sender: 'user' });
            setInputMessage('');
            setTimeout(() => fakeBotResponse("This is a fake bot response"), 1000);
        }
    };
    const handleKeyUp = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className='timer'>{timeElapsed}s</div>
                <div className="header-buttons">
                    <button onClick={handleClose}>Close</button>
                    <button onClick={handleReset}>Reset</button>
                </div>
            </div>
            <div className="chat-messages">
                {messages.map((msg, index) => (
                    <div key={index} className={`chat-message ${msg.sender}-message`}>
                        {msg.content}
                    </div>
                ))}
                <div ref={scrollRef} />
            </div>
            <div className="chat-input">
                <textarea
                    placeholder="Type your message..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyUp={handleKeyUp}
                />
                <button onClick={handleSend}>Send</button>
            </div>
        </div>
    );
}

export default ChatWindow;