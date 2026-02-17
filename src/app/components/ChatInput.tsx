'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/rsvp';
import { Message } from '../types';

export const ChatInput: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { addMessage, settings, setCurrentMessageId, setReadingSession, setMode } = useApp();
  const t = translations[settings.language];

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    addMessage(userMessage);
    setInput('');
    setIsLoading(true);

    try {
      // Call the actual Claude API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: input,
          language: settings.language,
          context: {},
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('API Error:', response.status, errorData);
        throw new Error(errorData.error || `Failed to get response (${response.status})`);
      }

      const data = await response.json();
      console.log('API Response:', data);

      const aiMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
      };

      addMessage(aiMessage);
      setCurrentMessageId(aiMessage.id);
      setReadingSession({
        messageId: aiMessage.id,
        currentWordIndex: 0,
        isPlaying: true,
        wpm: settings.defaultWPM,
      });
      setMode('rsvp');
    } catch (error) {
      console.error('Error sending message:', error);

      let errorText = 'Sorry, I encountered an error. ';

      if (error instanceof Error) {
        if (error.message.includes('Failed to fetch')) {
          errorText += 'Could not connect to the API. Make sure the development server is running (npm run dev).';
        } else if (error.message.includes('429')) {
          errorText += 'Rate limit exceeded. Please wait a moment and try again.';
        } else if (error.message.includes('401') || error.message.includes('403')) {
          errorText += 'API authentication failed. Please check your ANTHROPIC_API_KEY in the .env.local file.';
        } else {
          errorText += error.message;
        }
      } else {
        errorText += 'An unknown error occurred. Check the browser console for details.';
      }

      const errorMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: errorText,
        timestamp: new Date(),
      };
      addMessage(errorMessage);
      setCurrentMessageId(errorMessage.id);
      setReadingSession({
        messageId: errorMessage.id,
        currentWordIndex: 0,
        isPlaying: false,
        wpm: settings.defaultWPM,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyPress={e => e.key === 'Enter' && handleSend()}
        placeholder={t.inputPlaceholder}
        disabled={isLoading}
      />
      <button onClick={handleSend} disabled={isLoading}>
        {isLoading ? '...' : t.send}
      </button>
    </div>
  );
};
