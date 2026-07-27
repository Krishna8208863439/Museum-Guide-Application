import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA } from '../data/museumData';
import { 
  Camera, Eye, Volume2, Box, Sparkles, RefreshCw, 
  CheckCircle2, ArrowRight, Info, Award, Heart, ShieldAlert
} from 'lucide-react';

export const ARScannerView = () => {
  const { 
    currentExhibit, setCurrentExhibit, 
    setActiveView, playAudioGuide, 
    audioState, stopAudioGuide,
    favorites, toggleFavorite
  } = useApp();

  const [useWebcam, setUseWebcam] = useState(false);
  const [isScanning, setIsScanning] = useState(true);
  const [targetFound, setTargetFound] = useState(true);
  const videoRef = useRef(null);

  // Trigger scanning animation effect on exhibit switch
  useEffect(() => {
    setIsScanning(true);
    setTargetFound(false);
    const timer = setTimeout(() => {
      setIsScanning(false);
      setTargetFound(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, [currentExhibit]);

  // Handle webcam stream toggle
  useEffect(() => {
    if (useWebcam) {
      navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'environment' } })
        .then(stream => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(err => {
          console.warn("Webcam access unavailable or denied:", err);
          setUseWebcam(false);
        });
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    }
  }, [useWebcam]);

  const handleAudioToggle = () => {
    if (audioState.isPlaying) {
      stopAudioGuide();
    } else {
      playAudioGuide(currentExhibit.name, currentExhibit.audioTranscript);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Camera className="w-7 h-7 text-amber-400" /> AR Exhibit Recognition Scanner
          </h1>
          <p className="text-xs text-slate-400">Point device camera at any museum artifact to trigger markerless AI detection & floating AR overlays.</p>
        </div>

        {/* Camera Feed Toggle */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setUseWebcam(!useWebcam)}
            className={`btn-glass text-xs ${useWebcam ? 'active' : ''}`}
          >
            <Camera className="w-4 h-4 text-cyan-400" />
            <span>{useWebcam ? 'Disable Live Camera' : 'Enable Live Camera'}</span>
          </button>
        </div>
      </div>

      {/* Main AR Viewfinder Window */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 h-[520px] bg-slate-950 flex flex-col justify-between p-4 shadow-2xl">
        
        {/* AR Scan Beam Effect */}
        {isScanning && <div className="ar-scan-beam" />}

        {/* Video / Sample Image Background */}
        <div className="absolute inset-0 z-0">
          {useWebcam ? (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          ) : (
            <div className="relative w-full h-full">
              <img 
                src={currentExhibit.arTargetImage} 
                alt={currentExhibit.name}
                className="w-full h-full object-cover filter brightness-75 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-slate-950/40 ar-grid-overlay" />
            </div>
          )}
        </div>

        {/* Viewfinder Top Bar HUD */}
        <div className="relative z-10 flex items-center justify-between bg-slate-950/70 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono text-emerald-400 font-bold">AR CORE ENGINE v4.2</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">Target Match: <strong className="text-amber-400">99.4% (Confidence)</strong></span>
          </div>

          <button 
            onClick={() => toggleFavorite(currentExhibit.id)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200"
          >
            <Heart className={`w-4 h-4 ${favorites.includes(currentExhibit.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Center Target Box / Reticle */}
        <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none">
          <div className={`relative w-72 h-72 border-2 rounded-3xl transition-all duration-500 flex flex-col justify-between p-3 ${
            targetFound 
              ? 'border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]' 
              : 'border-amber-400 animate-pulse shadow-[0_0_30px_rgba(245,158,11,0.3)]'
          }`}>
            {/* Corner Markers */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-amber-400 rounded-tl-lg" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-amber-400 rounded-tr-lg" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-amber-400 rounded-bl-lg" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-amber-400 rounded-br-lg" />

            {/* Floating AR Info Tag */}
            {targetFound && (
              <div className="pointer-events-auto bg-slate-950/85 backdrop-blur-xl border border-amber-500/50 p-4 rounded-2xl shadow-2xl animate-fade-in space-y-2 text-left mt-auto transform translate-y-4">
                <div className="flex items-center justify-between">
                  <span className="badge-gold text-[10px] font-mono">{currentExhibit.era}</span>
                  <span className="badge-cyan text-[10px]">{currentExhibit.origin}</span>
                </div>

                <h3 className="font-extrabold text-white text-base leading-snug">
                  {currentExhibit.name}
                </h3>
                <p className="text-slate-300 text-xs line-clamp-2">
                  {currentExhibit.shortDescription}
                </p>
                <p className="text-[11px] text-amber-300"><strong>Materials:</strong> {currentExhibit.materials}</p>

                {/* AR Interactive Action Strip */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <button 
                    onClick={handleAudioToggle}
                    className={`btn-gold text-xs py-1.5 px-3 ${audioState.isPlaying ? 'animate-pulse' : ''}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{audioState.isPlaying ? 'Pause Guide' : 'Audio Guide'}</span>
                  </button>

                  <button 
                    onClick={() => setActiveView('3d-viewer')}
                    className="btn-cyan text-xs py-1.5 px-3"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Interactive 3D</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Viewfinder Bottom Target Selector */}
        <div className="relative z-10 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 space-y-2">
          <p className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">Simulate Target Exhibit Scan:</p>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {EXHIBITS_DATA.map(ex => {
              const isSelected = ex.id === currentExhibit.id;
              return (
                <button
                  key={ex.id}
                  onClick={() => setCurrentExhibit(ex)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs whitespace-nowrap transition-all border ${
                    isSelected 
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <img src={ex.thumbnail} alt="" className="w-6 h-6 rounded-md object-cover" />
                  <span className="font-semibold">{ex.name.split(' ')[0]}...</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Target Details Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 space-y-3 border-white/10">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400" /> Historical Context
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentExhibit.fullDescription}
          </p>
        </div>

        <div className="glass-panel p-5 space-y-3 border-white/10">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /> Fascinating Facts
          </h4>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            {currentExhibit.funFacts.map((fact, idx) => (
              <li key={idx}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="glass-panel p-5 space-y-3 border-white/10">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" /> AR Features
          </h4>
          <div className="space-y-2 text-xs">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
              <span>3D Model Explosion</span>
              <span className="text-emerald-400 font-bold">Enabled</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
              <span>AR Restoration Timeline</span>
              <span className="text-emerald-400 font-bold">Enabled</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
              <span>Digital Souvenir NFT</span>
              <span className="text-amber-400 font-bold">Available</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
