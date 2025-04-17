// pages/widget.js

import { useState } from 'react';

export default function Widget() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi! Ask me anything about your products.' }
  ]);
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input) return;

    const newMessages = [...messages, { from: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `User asked: ${input}\nRespond helpfully as an AI assistant.`
      })
    });

    const data = await response.json();
    setMessages([...newMessages, { from: 'ai', text: data.answer }]);
    setLoading(false);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', position: 'fixed', bottom: 20, right: 20 }}>
      {open ? (
        <div style={{
          width: 320,
          height: 400,
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <div style={{
            background: '#000',
            color: '#fff',
            padding: '1rem',
            fontWeight: 'bold',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            Assistant
            <button onClick={() => setOpen(false)} style={{ background: 'transparent', color: '#fff', border: 'none' }}>✕</button>
          </div>
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                marginBottom: '0.75rem',
                textAlign: msg.from === 'user' ? 'right' : 'left'
              }}>
                <div style={{
                  display: 'inline-block',
                  background: msg.from === 'user' ? '#e0e0e0' : '#f5f5f5',
                  padding: '0.6rem 1rem',
                  borderRadius: '12px',
                  maxWidth: '80%'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && <p style={{ color: '#888', fontSize: '0.9rem' }}>Typing…</p>}
          </div>
          <div style={{ padding: '0.5rem', borderTop: '1px solid #eee' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message"
              style={{
                width: '100%',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                border: '1px solid #ccc'
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          style={{
            background: '#000',
            color: '#fff',
            padding: '0.75rem 1.5rem',
            borderRadius: '999px',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer'
          }}
        >
          💬 Chat
        </button>
      )}
    </div>
  );
}
