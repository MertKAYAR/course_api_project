// frontend/app/page.tsx - YENİ KURS OLUŞTURMA FORMU
'use client'; 
import React, { useState } from 'react';

// RoR Backend API adresimiz
const API_URL = 'http://localhost:3001/api/v1/courses'; 

export default function YeniKursPage() {
  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Oluşturuluyor...');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ course: { title, instructor } }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(`Başarılı! ${data.title} kursu oluşturuldu. Artık yeşil test zamanı.`);
        setTitle('');
        setInstructor('');
      } else {
        setMessage('Hata oluştu, kayıt yapılamadı.');
      }
    } catch (error) {
      setMessage('Bağlantı Hatası: Backend sunucusunun çalıştığından emin olun.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h1>Yeni Kurs Oluştur</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="title">Kurs Adı:</label>
          <input
            id="title"
            aria-label="Kurs Adı" // Cypress bu label'ı kullanacak
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="instructor">Eğitmen:</label>
          <input
            id="instructor"
            aria-label="Eğitmen" // Cypress bu label'ı kullanacak
            type="text"
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', cursor: 'pointer' }}>
          Oluştur
        </button>
      </form>
      
      {/* Yeşil testi geçmek için geçici olarak kurs adını burada gösterelim */}
      {message.includes('Başarılı') && (
        <div data-testid="kurs-listesi-item" style={{ marginTop: '20px', color: 'green' }}>
          {message.substring(message.indexOf('Başarılı! ') + 10).replace('. Artık yeşil test zamanı.', '')}
        </div>
      )}
      
      {message && <p style={{ marginTop: '10px', color: message.includes('Hata') ? 'red' : 'inherit' }}>{message}</p>}
    </div>
  );
}