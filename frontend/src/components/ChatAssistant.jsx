import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { sendChatMessage } from '../services/api';
import ScrollReveal from './ui/ScrollReveal';
import './ChatAssistant.css';

export default function ChatAssistant({ isFloating = false, isOpen = false, onClose }) {
  const { user, t, apiStatus, chatPrefill, setChatPrefill } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (chatPrefill) {
      setInput(chatPrefill);
      setChatPrefill('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [chatPrefill, setChatPrefill]);

  const suggestions = [
    t('chat_suggestion_1', { state: user.state }),
    t('chat_suggestion_2'),
    t('chat_suggestion_3'),
    t('chat_suggestion_4'),
    t('chat_suggestion_5', { state: user.state }),
  ];

  const handleSend = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    const newMessages = [...messages, { role: 'user', text: msg }];
    setMessages(newMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const data = await sendChatMessage(user.sessionId, newMessages);
      setMessages([...newMessages, { role: 'model', text: data.reply }]);
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to get response. Please try again.';
      setError(errMsg);
    }
    setLoading(false);
  };

  const renderContent = () => (
    <div className="chat-body">
      {!apiStatus.configured && (
        <div className="chat-notice">{t('chat_no_key')}</div>
      )}
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <span className="chat-welcome-icon">🗳️</span>
            <p>Ask me anything about Indian elections!</p>
            <div className="chat-suggestions">
              {suggestions.map((s, i) => (
                <button key={i} className="chat-chip" onClick={() => handleSend(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg chat-msg--${msg.role}`}>
            <div className="chat-msg-bubble">
              {msg.role === 'model' ? (
                <div className="chat-msg-text" dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }} />
              ) : (
                <div className="chat-msg-text">{msg.text}</div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="chat-msg chat-msg--model">
            <div className="chat-msg-bubble">
              <div className="typing-dots"><span /><span /><span /></div>
            </div>
          </div>
        )}
        {error && <div className="chat-error">{error}</div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-bar">
        <input ref={inputRef} type="text" className="input chat-input"
          placeholder={t('chat_placeholder')} value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          disabled={loading || !apiStatus.configured}
        />
        <button className="btn btn-primary chat-send" onClick={() => handleSend()}
          disabled={loading || !input.trim() || !apiStatus.configured}>
          {t('chat_send')}
        </button>
      </div>
    </div>
  );

  if (isFloating) {
    if (!isOpen) return null;
    return (
      <div className="chat-floating">
        <div className="chat-floating-header">
          <h4>🗳️ {t('chat_title')}</h4>
          <button className="chat-floating-close" onClick={onClose}>✕</button>
        </div>
        {renderContent()}
      </div>
    );
  }

  return (
    <section className="section" id="chat">
      <div className="container">
        <ScrollReveal>
          <p className="section-label">{t('nav_chat')}</p>
          <h2 className="section-title">{t('chat_title')}</h2>
          <p className="section-subtitle">{t('chat_subtitle')}</p>
        </ScrollReveal>
        <div className="chat-container card">
          {renderContent()}
        </div>
      </div>
    </section>
  );
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>')
    .replace(/`(.*?)`/g, '<code>$1</code>');
}
