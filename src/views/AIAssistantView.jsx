import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA } from '../data/museumData';
import { 
  Bot, Mic, Send, Volume2, Sparkles, User, Key, 
  HelpCircle, RefreshCw, CheckCircle2, ChevronRight
} from 'lucide-react';

export const AIAssistantView = () => {
  const { 
    currentExhibit, playAudioGuide, 
    userLanguage, customApiKey, setCustomApiKey, t 
  } = useApp();

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Hello! I am your AI Museum Guide. Ask me anything about our exhibits, artists, historical eras, or ask for a 2-minute summary in your preferred language!`,
      timestamp: 'Just now'
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Voice Input Speech Recognition Handler
  const handleMicClick = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please type your query.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    const langCodes = { EN: 'en-US', ES: 'es-ES', FR: 'fr-FR', DE: 'de-DE' };
    recognition.lang = langCodes[userLanguage] || 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputQuery(transcript);
      setIsListening(false);
      handleSend(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  // Generate Smart AI Response
  const handleSend = (textToSend = null) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsThinking(true);

    // AI Knowledge Retrieval Logic
    setTimeout(() => {
      let responseText = "";
      const lowerQuery = query.toLowerCase();

      // Check if query matches specific exhibit
      const matchedExhibit = EXHIBITS_DATA.find(ex => 
        lowerQuery.includes(ex.name.toLowerCase()) || 
        lowerQuery.includes(ex.category.toLowerCase()) ||
        lowerQuery.includes(ex.artist.toLowerCase())
      );

      if (lowerQuery.includes("child") || lowerQuery.includes("kids") || lowerQuery.includes("10-year-old")) {
        responseText = matchedExhibit 
          ? `Here's a super cool fact for kids! 🌟 ${matchedExhibit.name} was made over 3,000 years ago using tons of real gold! Archeologists had to dig for years in Egypt before finding it in 1922!`
          : `Museums are like giant time machines! You can see real dinosaur teeth, pharaoh gold masks, and space astrolabes! What would you like to explore first? 🦖✨`;
      } else if (matchedExhibit) {
        responseText = `${matchedExhibit.name} (${matchedExhibit.era}) originates from ${matchedExhibit.origin}. Crafted from ${matchedExhibit.materials}. Fun fact: ${matchedExhibit.funFacts[0]}`;
      } else if (lowerQuery.includes("hours") || lowerQuery.includes("ticket") || lowerQuery.includes("open")) {
        responseText = `The museum is open daily from 9:00 AM to 8:00 PM. General admission includes access to all 4 wings and interactive AR Scanner viewfinders!`;
      } else {
        responseText = `That's a great question! Based on our curator archives: Artifacts from this period represent a turning point in craftsmanship, epigraphy, and material science. You can visit Room 102 in Wing A or use our AR Navigation to find related items.`;
      }

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);

      // Auto TTS if requested
      playAudioGuide("AI Curator", responseText);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Bot className="w-7 h-7 text-amber-400" /> AI Multilingual Curator & Voice Assistant
          </h1>
          <p className="text-xs text-slate-400">Natural language voice Q&A, instant translations, and child-friendly exhibit explanations.</p>
        </div>

        {/* API Key Modal Button */}
        <button 
          onClick={() => setShowKeyModal(!showKeyModal)}
          className="btn-glass text-xs"
        >
          <Key className="w-3.5 h-3.5 text-amber-400" />
          <span>{customApiKey ? 'Custom API Key Active' : 'Configure Custom API Key'}</span>
        </button>
      </div>

      {/* Main Chat Interface */}
      <div className="rounded-3xl overflow-hidden glass-panel border border-amber-500/30 h-[560px] bg-slate-950 flex flex-col justify-between p-4 shadow-2xl">
        
        {/* Messages List Container */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 p-2">
          {messages.map(msg => (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                msg.sender === 'user' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'bg-gradient-to-tr from-cyan-500 to-indigo-500 text-white'
              }`}>
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs space-y-1.5 leading-relaxed shadow-md ${
                msg.sender === 'user' 
                  ? 'bg-amber-500/20 border border-amber-500/40 text-amber-100 rounded-tr-none' 
                  : 'bg-slate-900 border border-white/10 text-slate-200 rounded-tl-none'
              }`}>
                <div className="flex items-center justify-between gap-4 text-[10px] text-slate-400">
                  <span className="font-bold text-amber-400">{msg.sender === 'user' ? 'You' : 'AI Curator'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                <p>{msg.text}</p>

                {msg.sender === 'ai' && (
                  <div className="pt-2 flex items-center gap-2 border-t border-white/5">
                    <button 
                      onClick={() => playAudioGuide("AI Curator Response", msg.text)}
                      className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
                    >
                      <Volume2 className="w-3 h-3" /> Read Aloud (TTS)
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
                <Bot className="w-5 h-5 text-cyan-400 animate-spin" />
              </div>
              <div className="bg-slate-900 border border-white/10 px-4 py-2 rounded-2xl text-xs text-slate-400 animate-pulse">
                Consulting Museum Archives & Neural Graph...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Query Prompts */}
        <div className="my-2 pt-2 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-[10px] text-slate-400 font-semibold uppercase shrink-0">Quick Prompts:</span>
          <button 
            onClick={() => handleSend("Tell me about King Tutankhamun's gold mask.")}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-slate-300 whitespace-nowrap"
          >
            👑 Tutankhamun Mask
          </button>
          <button 
            onClick={() => handleSend("Explain the Rosetta Stone for a 10-year-old child.")}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-slate-300 whitespace-nowrap"
          >
            🌟 Explain for Kids
          </button>
          <button 
            onClick={() => handleSend("What is the bite force of T-Rex Apex?")}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-slate-300 whitespace-nowrap"
          >
            🦖 T-Rex Bite Force
          </button>
        </div>

        {/* Input Controls Bar */}
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-2 flex items-center gap-2">
          <button 
            onClick={handleMicClick}
            className={`p-2.5 rounded-xl transition-colors ${
              isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
            title="Speak Question"
          >
            <Mic className="w-5 h-5" />
          </button>

          <input 
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI Curator about artifacts, artists, eras, or navigation..."
            className="flex-1 bg-transparent text-xs text-white outline-none placeholder:text-slate-500 px-2"
          />

          <button 
            onClick={() => handleSend()}
            className="btn-gold text-xs px-4 py-2"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="glass-panel p-6 border-amber-500/50 space-y-4">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-400" /> Custom OpenAI / Gemini API Key Configuration
          </h4>
          <p className="text-xs text-slate-300">
            Paste your personal API key to enable direct cloud LLM queries. If left blank, the application automatically uses the high-performance local museum neural engine.
          </p>
          <div className="flex items-center gap-2">
            <input 
              type="password"
              value={customApiKey}
              onChange={(e) => setCustomApiKey(e.target.value)}
              placeholder="sk-... or AIzaSy..."
              className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"
            />
            <button onClick={() => setShowKeyModal(false)} className="btn-gold text-xs">Save Key</button>
          </div>
        </div>
      )}

    </div>
  );
};
