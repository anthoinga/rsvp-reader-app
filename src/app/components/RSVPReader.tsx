'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChatInput } from './ChatInput';
import { calculateORP, tokenizeText, translations } from '../utils/rsvp';

export const RSVPReader: React.FC = () => {
  const {
    messages,
    currentMessageId,
    readingSession,
    setReadingSession,
    settings,
  } = useApp();

  const prevWordRef = useRef<HTMLDivElement>(null);
  const focusWordRef = useRef<HTMLDivElement>(null);
  const nextWordRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [speedControlExpanded, setSpeedControlExpanded] = useState(false);

  const t = translations[settings.language];
  const currentMessage = messages.find(m => m.id === currentMessageId);
  const words = currentMessage ? tokenizeText(currentMessage.content) : [];

  const currentIdx = readingSession?.currentWordIndex || 0;

  // Show FULL context - no truncation
  const prevContext = words.slice(0, currentIdx).join(' ');
  const currentWord = words[currentIdx] || '';
  const nextContext = words.slice(currentIdx + 1).join(' ');

  const orpIndex = calculateORP(currentWord);
  const fontSize = settings.fontSize === 'small' ? 48 : settings.fontSize === 'large' ? 72 : 60;

  // Update DOM content (not structure)
  useEffect(() => {
    if (prevWordRef.current) {
      prevWordRef.current.textContent = prevContext;
    }
    if (nextWordRef.current) {
      nextWordRef.current.textContent = nextContext;
    }

    // Update focus word - simple inline rendering
    if (focusWordRef.current && currentWord) {
      const chars = currentWord.split('');
      focusWordRef.current.innerHTML = '';

      chars.forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        if (i === orpIndex) {
          span.style.color = '#FF6B35';
          span.style.fontWeight = 'bold';
          span.className = 'orp-marker';
        }
        focusWordRef.current!.appendChild(span);
      });

      // Measure and shift container so ORP is centered
      requestAnimationFrame(() => {
        const orpElement = focusWordRef.current!.querySelector('.orp-marker') as HTMLElement;
        if (orpElement) {
          const wordRect = focusWordRef.current!.getBoundingClientRect();
          const orpRect = orpElement.getBoundingClientRect();
          const wordCenter = wordRect.left + (wordRect.width / 2);
          const orpCenter = orpRect.left + (orpRect.width / 2);
          const offset = wordCenter - orpCenter;

          focusWordRef.current!.style.transform = `translateX(${offset}px)`;
        }
      });
    }
  }, [currentWord, prevContext, nextContext, orpIndex, fontSize]);

  // Playback timer
  useEffect(() => {
    if (readingSession?.isPlaying && currentIdx < words.length) {
      const baseDelay = 60000 / (readingSession.wpm || 300);

      timerRef.current = window.setTimeout(() => {
        if (currentIdx + 1 >= words.length) {
          setReadingSession({ ...readingSession, isPlaying: false });
        } else {
          setReadingSession({ ...readingSession, currentWordIndex: currentIdx + 1 });
        }
      }, baseDelay);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [readingSession?.isPlaying, currentIdx, readingSession?.wpm]);

  const togglePlay = () => {
    if (!readingSession) return;
    setReadingSession({ ...readingSession, isPlaying: !readingSession.isPlaying });
  };

  const stepBackward = () => {
    if (!readingSession || currentIdx === 0) return;
    setReadingSession({ ...readingSession, currentWordIndex: currentIdx - 1, isPlaying: false });
  };

  const stepForward = () => {
    if (!readingSession || currentIdx >= words.length - 1) return;
    setReadingSession({ ...readingSession, currentWordIndex: currentIdx + 1, isPlaying: false });
  };

  const restart = () => {
    if (!readingSession) return;
    setReadingSession({ ...readingSession, currentWordIndex: 0, isPlaying: false });
  };

  return (
    <div className="rsvp-reader">
      {/* FIXED THREE-ROW LAYOUT - NO SCROLLING */}
      <div className="rsvp-display">
        <div className="prev-word-row" ref={prevWordRef}></div>
        <div className="focus-word-row" ref={focusWordRef} style={{ fontSize: `${fontSize}px` }}></div>
        <div className="next-word-row" ref={nextWordRef}></div>
      </div>

      <ChatInput />

      <div className="controls">
        <button onClick={stepBackward} disabled={currentIdx === 0}>◀</button>
        <button onClick={togglePlay}>{readingSession?.isPlaying ? '⏸' : '▶'}</button>
        <button onClick={stepForward} disabled={currentIdx >= words.length - 1}>▶</button>
        <button onClick={restart}>↻</button>
      </div>

      <div className={`speed-control ${speedControlExpanded ? 'expanded' : ''}`}>
        <button
          className="speed-toggle"
          onClick={() => setSpeedControlExpanded(!speedControlExpanded)}
        >
          <span className="speed-icon">⚡</span>
        </button>

        {speedControlExpanded && (
          <div className="speed-slider-container">
            <input
              type="range"
              min="200"
              max="600"
              step="25"
              value={readingSession?.wpm || settings.defaultWPM}
              onChange={e => readingSession && setReadingSession({
                ...readingSession,
                wpm: parseInt(e.target.value)
              })}
            />
            <span className="speed-label">{readingSession?.wpm || settings.defaultWPM}</span>
          </div>
        )}
      </div>

      <div className="progress-indicator">
        {currentIdx + 1} / {words.length}
      </div>
    </div>
  );
};
