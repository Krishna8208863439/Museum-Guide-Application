import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA, MUSEUM_INFO } from '../data/museumData';
import { 
  Compass, Eye, Volume2, Sparkles, Navigation, 
  ChevronRight, Maximize2, Headphones, Bot, Info
} from 'lucide-react';

export const VRTourView = () => {
  const { setCurrentExhibit, setActiveView, playAudioGuide } = useApp();
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [vrSplitScreen, setVrSplitScreen] = useState(false);
  const [hologramSpeakerActive, setHologramSpeakerActive] = useState(true);

  const vrRooms = [
    {
      id: 'room-1',
      name: 'Hall of Ancient Pharaohs & Gold',
      wing: 'Wing A - Ground Floor',
      bgImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80',
      hotspots: [
        { exhibitId: 'exhibit-1', x: '35%', y: '45%', title: 'King Tutankhamun Mask' },
        { exhibitId: 'exhibit-2', x: '68%', y: '52%', title: 'Rosetta Stone Stela' }
      ],
      aiHologramMessage: "Welcome to the Royal Pharaoh Vault! I am Hypatia, your AI Holographic Curator. Click any floating golden marker to explore exhibit details in VR."
    },
    {
      id: 'room-2',
      name: 'Classical Greek Marble Atrium',
      wing: 'Wing B - Atrium',
      bgImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1600&q=80',
      hotspots: [
        { exhibitId: 'exhibit-3', x: '50%', y: '40%', title: 'Winged Victory of Samothrace' }
      ],
      aiHologramMessage: "Notice how light filters through the skylight onto the Nike statue. The ship prow base was originally carved from grey Lartos marble from Rhodes."
    },
    {
      id: 'room-3',
      name: 'Prehistoric Paleontology & Fossil Gallery',
      wing: 'Wing D - 2nd Floor',
      bgImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80',
      hotspots: [
        { exhibitId: 'exhibit-4', x: '42%', y: '50%', title: 'T-Rex Apex Fossil Skeleton' }
      ],
      aiHologramMessage: "You are standing directly beneath the jaw of Apex the T-Rex. Turn on split-screen VR if wearing a headset for full depth immersion."
    }
  ];

  const currentRoom = vrRooms[activeRoomIndex];

  const handleHotspotClick = (exhibitId) => {
    const exhibit = EXHIBITS_DATA.find(ex => ex.id === exhibitId);
    if (exhibit) {
      setCurrentExhibit(exhibit);
      playAudioGuide(exhibit.name, exhibit.audioTranscript);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Compass className="w-7 h-7 text-cyan-400" /> VR Virtual Museum Walkthrough & Holographic Guide
          </h1>
          <p className="text-xs text-slate-400">360-degree immersive virtual gallery exploration with AI Holographic Curator & WebVR support.</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setVrSplitScreen(!vrSplitScreen)}
            className={`btn-glass text-xs ${vrSplitScreen ? 'active' : ''}`}
          >
            <Headphones className="w-4 h-4 text-amber-400" />
            <span>{vrSplitScreen ? 'Standard View' : 'VR Headset Mode (Stereoscopic)'}</span>
          </button>
        </div>
      </div>

      {/* Main VR Viewport Window */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 h-[550px] bg-slate-950 flex flex-col justify-between p-4 shadow-2xl">
        
        {/* Background Panoramic View (Dual view if VR Split Screen mode enabled) */}
        <div className="absolute inset-0 z-0 flex">
          <div className="relative w-full h-full">
            <img 
              src={currentRoom.bgImage} 
              alt={currentRoom.name}
              className="w-full h-full object-cover filter brightness-90 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
          </div>

          {vrSplitScreen && (
            <div className="relative w-full h-full border-l-2 border-slate-950">
              <img 
                src={currentRoom.bgImage} 
                alt={currentRoom.name}
                className="w-full h-full object-cover filter brightness-90 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
            </div>
          )}
        </div>

        {/* VR HUD Top Strip */}
        <div className="relative z-10 flex items-center justify-between bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <div>
            <span className="badge-cyan text-[10px] uppercase font-mono">{currentRoom.wing}</span>
            <h3 className="font-extrabold text-white text-base">{currentRoom.name}</h3>
          </div>

          {/* Room Navigation Buttons */}
          <div className="flex items-center gap-1.5">
            {vrRooms.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => setActiveRoomIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeRoomIndex === idx 
                    ? 'bg-amber-500 text-slate-950 shadow-md' 
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                Room {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Holographic Hotspots over VR space */}
        <div className="relative z-10 flex-1 w-full h-full">
          {currentRoom.hotspots.map((spot, idx) => (
            <div
              key={idx}
              style={{ left: spot.x, top: spot.y }}
              onClick={() => handleHotspotClick(spot.exhibitId)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
            >
              <div className="relative flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-amber-500/30 border-2 border-amber-400 animate-ping absolute" />
                <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/50 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
                
                {/* Tooltip Tag */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-slate-950/90 border border-amber-500/50 px-3 py-1.5 rounded-xl text-xs text-amber-300 font-bold whitespace-nowrap opacity-90 group-hover:opacity-100 shadow-xl">
                  {spot.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Holographic Avatar Message Box */}
        <div className="relative z-10 bg-slate-950/85 backdrop-blur-md p-4 rounded-2xl border border-cyan-500/40 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-[2px] shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-cyan-400 animate-bounce" />
            </div>
          </div>

          <div className="space-y-1 flex-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-400 text-xs flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Hypatia – AI Holographic Curator
              </span>
              <span className="text-[10px] text-slate-500 font-mono">NEURAL SPEECH ONLINE</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              "{currentRoom.aiHologramMessage}"
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
