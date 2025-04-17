import { useState } from 'react';

export default function Home() {
  const [siteUrl, setSiteUrl] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatVisible, setIsChatVisible] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  const handleGenerate = async () => {
    if (!siteUrl) return;
    setLoading(true);
    setChatMessages([]);
    setIsChatVisible(true);

    let formattedUrl = siteUrl.trim();
    if (!formattedUrl.startsWith('http')) {
      formattedUrl = 'https://' + formattedUrl;
    }

    const encodedUrl = encodeURIComponent(formattedUrl);
    const overlayText = encodeURIComponent('💬 Chat with our AI Assistant');
    const previewUrl = `https://api.microlink.io/?url=${encodedUrl}&screenshot=true&meta=false&embed=screenshot.url&overlay.text=${overlayText}&overlay.y=bottom`;

    setScreenshotUrl(previewUrl);
    setLoading(false);

    const steps = [
      { sender: 'ai', text: 'Hi! Looking for something minimalist and under $50?' },
      { sender: 'user', text: 'Yes — it’s a birthday gift for my brother.' },
      { sender: 'ai', text: 'How about our wireless charging pad? Clean design, techy, and $39.99.' },
      { sender: 'user', text: 'Sounds good. Can you send me a link?' },
      { sender: 'ai', text: 'Sure! 👉 ', link: 'https://yourstore.com/wireless-charger' }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        if (step.sender === 'ai') setIsTyping(true);
      }, index * 2500);

      setTimeout(() => {
        setIsTyping(false);
        setChatMessages((prev) => [...prev, step]);

        if (index === steps.length - 1) {
          setTimeout(() => {
            setIsChatVisible(false);
          }, 3500);
        }
      }, index * 2500 + 1500);
    });
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '2rem', background: '#f9f9f9', minHeight: '100vh' }}>
      <div style={{
        maxWidth: '700px',
        margin: '4rem auto',
        padding: '2rem',
        borderRadius: '16px',
        background: '#fff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
        position: 'relative'
      }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 600, textAlign: 'center', marginBottom: '0.5rem' }}>
          Preview Your Site With Our AI Assistant
        </h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
          Type your site below to see what an AI assistant might look like.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <input
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            placeholder="e.g. nike.com"
            style={{
              flexGrow: 1,
              padding: '0.75rem',
              border: '1px solid #ccc',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          />
          <button
            onClick={handleGenerate}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#000',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Generate
          </button>
        </div>

        {loading && <p style={{ textAlign: 'center', color: '#999' }}>⏳ Generating screenshot...</p>}

        {!loading && screenshotUrl && (
          <div style={{
            marginTop: '2rem',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 0 24px rgba(0,0,0,0.1)',
            position: 'relative'
          }}>
            <img
              src={screenshotUrl}
              alt="Preview"
              style={{
                width: '100%',
                height: '500px',
                objectFit: 'cover',
                display: 'block'
              }}
            />

            {/* Chat Bubble */}
            {isChatVisible && (
              <div style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                background: '#fff',
                padding: '1rem',
                borderRadius: '16px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                maxWidth: '300px',
                zIndex: 10,
                fontFamily: 'Inter, sans-serif'
              }}>
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    style={{
                      margin: '0.4rem 0',
                      alignSelf: msg.sender === 'ai' ? 'flex-start' : 'flex-end',
                      background: msg.sender === 'ai' ? '#f1f1f1' : '#007aff',
                      color: msg.sender === 'ai' ? '#222' : '#fff',
                      padding: '0.6rem 0.8rem',
                      borderRadius: msg.sender === 'ai'
                        ? '12px 12px 12px 4px'
                        : '12px 12px 4px 12px',
                      fontSize: '0.85rem',
                      lineHeight: '1.4',
                      maxWidth: '100%',
                      wordWrap: 'break-word',
                    }}
                  >
                    {msg.link
                      ? <a href={msg.link} target="_blank" rel="noopener noreferrer" style={{ color: '#007aff', fontWeight: 600 }}>View Product 🔗</a>
                      : msg.text}
                  </div>
                ))}
                {isTyping && (
                  <div style={{
                    marginTop: '0.5rem',
                    fontStyle: 'italic',
                    fontSize: '0.8rem',
                    color: '#aaa'
                  }}>
                    🧠 Typing...
                  </div>
                )}
              </div>
            )}

            {/* Toggle Button (Chat Open/Closed) */}
           {chatMessages.length > 0 && (
  <button
    onClick={() => setIsChatVisible(prev => !prev)}
    style={{
      position: 'absolute',
      bottom: '16px',
      right: isChatVisible ? '16px' : '16px',
      background: isChatVisible ? '#f44336' : '#007aff',
      color: '#fff',
      border: 'none',
      borderRadius: '50%',
      width: '48px',
      height: '48px',
      fontSize: '20px',
      cursor: 'pointer',
      boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
      zIndex: 11
    }}
  >
    {isChatVisible ? '❌' : '💬'}
  </button>
)}

          </div>
        )}
      </div>
    </div>
  );
}
