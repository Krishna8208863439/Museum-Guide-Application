import React, { createContext, useContext, useState, useEffect } from 'react';
import { EXHIBITS_DATA, MULTILINGUAL_DICTIONARY } from '../data/museumData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userRole, setUserRole] = useState('Visitor'); // 'Visitor' | 'Guide' | 'Curator' | 'Admin'
  const [activeView, setActiveView] = useState('dashboard');
  const [currentExhibit, setCurrentExhibit] = useState(EXHIBITS_DATA[0]);
  const [favorites, setFavorites] = useState(['exhibit-1', 'exhibit-3']);
  const [userLanguage, setUserLanguage] = useState('EN');
  
  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    largeText: false,
    autoSpeak: true
  });

  const [audioState, setAudioState] = useState({
    isPlaying: false,
    title: '',
    transcript: '',
    progress: 0
  });

  const [userPoints, setUserPoints] = useState(350);
  const [userBadges, setUserBadges] = useState(['First Visit', 'AR Pioneer', 'Royal Explorer']);
  const [claimedNFTs, setClaimedNFTs] = useState(['ARMUSE-EGYPT-001']);
  const [customApiKey, setCustomApiKey] = useState('');

  // Handle accessibility DOM classes
  useEffect(() => {
    if (accessibility.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    if (accessibility.largeText) {
      document.body.classList.add('large-text');
    } else {
      document.body.classList.remove('large-text');
    }
  }, [accessibility]);

  // Speech Synthesis Narration Helper
  const playAudioGuide = (title, text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Select appropriate language voice if available
      const langCodes = { EN: 'en-US', ES: 'es-ES', FR: 'fr-FR', DE: 'de-DE' };
      utterance.lang = langCodes[userLanguage] || 'en-US';
      utterance.rate = 0.95; // Pleasant guided speed

      utterance.onend = () => {
        setAudioState(prev => ({ ...prev, isPlaying: false, progress: 100 }));
      };

      window.speechSynthesis.speak(utterance);
      setAudioState({
        isPlaying: true,
        title: title || 'Museum Audio Guide',
        transcript: text,
        progress: 10
      });
    } else {
      setAudioState({
        isPlaying: true,
        title: title || 'Museum Audio Guide',
        transcript: text + ' (Browser Audio Simulation Active)',
        progress: 50
      });
    }
  };

  const stopAudioGuide = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioState(prev => ({ ...prev, isPlaying: false }));
  };

  const toggleFavorite = (exhibitId) => {
    setFavorites(prev => 
      prev.includes(exhibitId) ? prev.filter(id => id !== exhibitId) : [...prev, exhibitId]
    );
  };

  const addPoints = (pts, badgeName = null) => {
    setUserPoints(prev => prev + pts);
    if (badgeName && !userBadges.includes(badgeName)) {
      setUserBadges(prev => [...prev, badgeName]);
    }
  };

  const claimNFT = (nftTokenId) => {
    if (!claimedNFTs.includes(nftTokenId)) {
      setClaimedNFTs(prev => [...prev, nftTokenId]);
      addPoints(100, 'Collector Elite');
    }
  };

  const t = (key) => {
    const dict = MULTILINGUAL_DICTIONARY[userLanguage] || MULTILINGUAL_DICTIONARY.EN;
    return dict[key] || MULTILINGUAL_DICTIONARY.EN[key] || key;
  };

  return (
    <AppContext.Provider value={{
      userRole, setUserRole,
      activeView, setActiveView,
      currentExhibit, setCurrentExhibit,
      favorites, toggleFavorite,
      userLanguage, setUserLanguage,
      accessibility, setAccessibility,
      audioState, playAudioGuide, stopAudioGuide,
      userPoints, addPoints,
      userBadges,
      claimedNFTs, claimNFT,
      customApiKey, setCustomApiKey,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
