// pages/assistant.js

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

function toTitleCase(str) {
  return str.replace(/\w\S*/g, txt =>
    txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
  );
}

export default function Assistant() {
  const [products, setProducts] = useState([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '' });
  const [activeTab, setActiveTab] = useState('ask');
  const [darkMode, setDarkMode] = useState(false);

  const dark = darkMode ? '#111' : '#fff';
  const light = darkMode ? '#fff' : '#111';
  const soft = darkMode ? '#333' : '#f5f5f5';

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase.from('Products').select('*');
      if (data) setProducts(data);
    }
    fetchProducts();
  }, []);

  async function askGPT() {
    if (!question || products.length === 0) return;
    setLoading(true);

    const formattedProducts = products.map((p, i) => (
      `${i + 1}. ${p.name} - ${p.description} ($${p.price})`
    )).join('\n');

    const prompt = `You are a helpful assistant with access to the following product list:\n${formattedProducts}\n\nAnswer the question: ${question}`;

    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });

    const json = await response.json();
    setAnswer(json.answer);
    setLoading(false);
  }

  async function handleEdit(id, field, value) {
    const formattedValue = (field === 'name' || field === 'description') ? toTitleCase(value) : value;
    const updated = products.map(p => (p.id === id ? { ...p, [field]: formattedValue } : p));
    setProducts(updated);
    await supabase.from('Products').update({ [field]: formattedValue }).eq('id', id);
  }

  async function handleAdd() {
    if (!newProduct.name) return;

    const formattedProduct = {
      ...newProduct,
      name: toTitleCase(newProduct.name),
      description: toTitleCase(newProduct.description),
    };

    const { data } = await supabase.from('Products').insert([formattedProduct]);
    if (data) {
      setNewProduct({ name: '', description: '', price: '' });
      const { data: updated } = await supabase.from('Products').select('*');
      setProducts(updated);
    }
  }

  async function handleDelete(id) {
    await supabase.from('Products').delete().eq('id', id);
    const { data: updated } = await supabase.from('Products').select('*');
    setProducts(updated);
  }

  async function handleBulkUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const text = await file.text();
    const rows = text.trim().split('\n').map(row => row.split(','));
    const entries = rows.map(([name, description, price]) => ({
      name: toTitleCase(name.trim()),
      description: toTitleCase(description.trim()),
      price: parseFloat(price.trim())
    }));

    await supabase.from('Products').insert(entries);
    const { data: updated } = await supabase.from('Products').select('*');
    setProducts(updated);
  }

  const th = {
    textAlign: 'left',
    padding: '0.5rem',
    borderBottom: `1px solid ${darkMode ? '#555' : '#ccc'}`
  };
  const td = {
    padding: '0.5rem',
    borderBottom: `1px solid ${darkMode ? '#333' : '#eee'}`
  };
  const input = {
    width: '100%',
    padding: '0.4rem',
    fontSize: '0.95rem',
    border: `1px solid ${darkMode ? '#666' : '#ccc'}`,
    borderRadius: '6px',
    background: dark,
    color: light
  };

  return (
    <div style={{ display: 'flex', fontFamily: 'Inter, sans-serif', minHeight: '100vh', background: dark, color: light }}>
      <div style={{ width: '200px', borderRight: `1px solid ${darkMode ? '#444' : '#ddd'}`, padding: '2rem 1rem', background: soft }}>
        <h3 style={{ fontWeight: 'bold' }}>Menu</h3>
        <button onClick={() => setActiveTab('ask')} style={{ display: 'block', marginTop: '1rem', background: activeTab === 'ask' ? light : dark, color: activeTab === 'ask' ? dark : light, border: `1px solid ${darkMode ? '#555' : '#ccc'}`, padding: '0.5rem 1rem', borderRadius: '6px', width: '100%' }}>Ask Assistant</button>
        <button onClick={() => setActiveTab('products')} style={{ display: 'block', marginTop: '0.5rem', background: activeTab === 'products' ? light : dark, color: activeTab === 'products' ? dark : light, border: `1px solid ${darkMode ? '#555' : '#ccc'}`, padding: '0.5rem 1rem', borderRadius: '6px', width: '100%' }}>Product Table</button>
        <hr style={{ margin: '1rem 0' }} />
        <button onClick={() => setDarkMode(!darkMode)} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', background: 'transparent', color: light, border: `1px solid ${darkMode ? '#777' : '#bbb'}` }}>
          Toggle {darkMode ? 'Light' : 'Dark'} Mode
        </button>
      </div>

      <div style={{ padding: '3rem 2rem', flexGrow: 1, maxWidth: '800px', margin: 'auto' }}>
        {activeTab === 'ask' && (
          <>
            <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '1rem', textAlign: 'center' }}>
              🧠 Ask Your AI Assistant
            </h1>
            <p style={{ color: darkMode ? '#aaa' : '#666', textAlign: 'center', marginBottom: '2rem' }}>
              This assistant can answer questions about your uploaded products.
            </p>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. What's a good gift under $30?"
              style={{
                width: '100%',
                height: '120px',
                padding: '1rem',
                fontSize: '1rem',
                borderRadius: '12px',
                border: `1px solid ${darkMode ? '#555' : '#ccc'}`,
                marginBottom: '1rem',
                resize: 'vertical',
                fontFamily: 'inherit',
                background: dark,
                color: light
              }}
            />

            <button
              onClick={askGPT}
              style={{
                background: light,
                color: dark,
                border: 'none',
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'block',
                margin: 'auto'
              }}
            >
              Ask the Assistant
            </button>

            {loading && <p style={{ marginTop: '2rem', textAlign: 'center', color: '#888' }}>⏳ Thinking...</p>}

            {answer && (
              <div style={{
                marginTop: '2.5rem',
                background: soft,
                borderRadius: '12px',
                padding: '1.5rem',
                border: `1px solid ${darkMode ? '#444' : '#ddd'}`,
                boxShadow: '0 0 12px rgba(0,0,0,0.04)'
              }}>
                <strong style={{ fontSize: '1.1rem' }}>💬 Assistant says:</strong>
                <p style={{ marginTop: '1rem', lineHeight: 1.6 }}>{answer}</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'products' && (
          <>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>📦 Product Table</h2>

            <input type="file" accept=".csv" onChange={handleBulkUpload} style={{ marginBottom: '1rem' }} />

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
              <thead>
                <tr>
                  <th style={th}>Name</th>
                  <th style={th}>Description</th>
                  <th style={th}>Price</th>
                  <th style={th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td style={td}><input value={p.name || ''} onChange={(e) => handleEdit(p.id, 'name', e.target.value)} style={input} /></td>
                    <td style={td}><input value={p.description || ''} onChange={(e) => handleEdit(p.id, 'description', e.target.value)} style={input} /></td>
                    <td style={td}><input value={p.price || ''} onChange={(e) => handleEdit(p.id, 'price', e.target.value)} style={input} /></td>
                    <td style={td}>
                      <button
                        onClick={() => handleDelete(p.id)}
                        style={{
                          background: 'transparent',
                          color: darkMode ? '#aaa' : '#888',
                          border: 'none',
                          padding: '0.4rem',
                          cursor: 'pointer',
                          fontSize: '1.1rem',
                          transition: 'color 0.2s ease'
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.color = '#d00')}
                        onMouseOut={(e) => (e.currentTarget.style.color = darkMode ? '#aaa' : '#888')}
                        title="Delete product"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td style={td}><input placeholder="New name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} style={input} /></td>
                  <td style={td}><input placeholder="New description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} style={input} /></td>
                  <td style={td}><input placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} style={input} /></td>
                  <td style={td}></td>
                </tr>
              </tbody>
            </table>

            <button
              onClick={handleAdd}
              style={{
                marginTop: '1rem',
                background: '#4caf50',
                color: '#fff',
                border: 'none',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              ➕ Add Product
            </button>
          </>
        )}
      </div>
    </div>
  );
}
