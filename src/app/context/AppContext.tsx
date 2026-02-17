'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Message, UserSettings, ReadingSession } from '../types';
import { translations } from '../utils/rsvp';

interface AppContextType {
  mode: 'rsvp' | 'history';
  setMode: (mode: 'rsvp' | 'history') => void;
  messages: Message[];
  addMessage: (message: Message) => void;
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;
  readingSession: ReadingSession | null;
  setReadingSession: (session: ReadingSession | null) => void;
  currentMessageId: string | null;
  setCurrentMessageId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<'rsvp' | 'history'>('rsvp');
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessageId, setCurrentMessageId] = useState<string | null>(null);
  const [readingSession, setReadingSession] = useState<ReadingSession | null>(null);
  const [settings, setSettings] = useState<UserSettings>({
    language: 'en',
    defaultWPM: 300,
    fontSize: 'medium',
    theme: 'dark',
  });

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rsvp_settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved settings:', e);
      }
    }
  }, []);

  // Add welcome message on first visit
  useEffect(() => {
    const isFirstVisit = messages.length === 0;
    if (isFirstVisit) {
      const welcomeMsg: Message = {
        id: 'welcome',
        role: 'assistant',
        content: translations[settings.language].welcomeMessage,
        timestamp: new Date(),
      };
      setMessages([welcomeMsg]);
      setCurrentMessageId(welcomeMsg.id);
      setReadingSession({
        messageId: welcomeMsg.id,
        currentWordIndex: 0,
        isPlaying: false,
        wpm: settings.defaultWPM,
      });
    }
  }, []);

  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem('rsvp_settings', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AppContext.Provider value={{
      mode,
      setMode,
      messages,
      addMessage,
      settings,
      updateSettings,
      readingSession,
      setReadingSession,
      currentMessageId,
      setCurrentMessageId,
    }}>
      {children}
    </AppContext.Provider>
  );
};
