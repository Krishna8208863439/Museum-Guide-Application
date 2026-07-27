import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA, CROWD_ANALYTICS_DATA, MUSEUM_INFO } from '../data/museumData';
import { 
  Navigation, MapPin, Compass, ArrowRight, ShieldCheck, 
  Users, Coffee, HelpCircle, Layers, CheckCircle2, ChevronRight, Zap
} from 'lucide-react';

export const IndoorNavView = () => {
  const { currentExhibit, setCurrentExhibit, setActiveView } = useApp();
  
  const [activeFloor, setActiveFloor] = useState(1);
  const [wheelchairOnly, setWheelchairOnly] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState(EXHIBITS_DATA[0]);

  const floor1Exhibits = EXHIBITS_DATA.filter(ex => ex.coordinates.floor === 1);
  const floor2Exhibits = EXHIBITS_DATA.filter(ex => ex.coordinates.floor === 2);

  const displayedExhibits = activeFloor === 1 ? floor1Exhibits : floor2Exhibits;

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Navigation className="w-7 h-7 text-cyan-400" /> Indoor AR Navigation & Digital Twin Floor Plan
          </h1>
          <p className="text-xs text-slate-400">Turn-by-turn AR directional overlays, wheelchair-accessible routing, and live visitor crowd heatmaps.</p>
        </div>

        {/* Floor Level Selector */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveFloor(1)}
            className={`btn-glass text-xs ${activeFloor === 1 ? 'active' : ''}`}
          >
            Floor 1 (Antiquities & Sculptures)
          </button>
          <button 
            onClick={() => setActiveFloor(2)}
            className={`btn-glass text-xs ${activeFloor === 2 ? 'active' : ''}`}
          >
            Floor 2 (Renaissance & Paleontology)
          </button>
        </div>
      </div>

      {/* Main Digital Twin Grid Window */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Interactive Map Canvas Container */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 h-[520px] bg-slate-950 p-4 flex flex-col justify-between shadow-2xl">
          
          {/* Map Top Control Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2">
              <span className="badge-cyan text-[10px] font-mono">FLOOR {activeFloor} DIGITAL TWIN</span>
              <span className="text-xs text-slate-300">Destination: <strong className="text-amber-400">{selectedDestination.name}</strong></span>
            </div>

            <div className="flex items-center gap-2">
              {/* Wheelchair Accessible Route Toggle */}
              <button 
                onClick={() => setWheelchairOnly(!wheelchairOnly)}
                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                  wheelchairOnly 
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' 
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <span>♿ Wheelchair Route</span>
              </button>

              {/* Heatmap Overlay Toggle */}
              <button 
                onClick={() => setShowHeatmap(!showHeatmap)}
                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                  showHeatmap 
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300' 
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Crowd Heatmap</span>
              </button>
            </div>
          </div>

          {/* Simulated 2D/3D Floor Grid with Exhibits & Route Line */}
          <div className="relative z-0 flex-1 my-3 bg-slate-900/60 rounded-2xl border border-white/5 overflow-hidden ar-grid-overlay flex items-center justify-center p-6">
            
            {/* Museum Rooms Layout Rectangles */}
            <div className="relative w-full h-full border-2 border-white/10 rounded-2xl p-4 bg-slate-950/40">
              
              {/* Entrance Marker */}
              <div className="absolute bottom-4 left-6 bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold">
                <MapPin className="w-3 h-3" /> Entrance & Atrium
              </div>

              {/* Facility Markers */}
              <div className="absolute top-4 left-6 bg-blue-500/20 border border-blue-400 text-blue-300 text-[10px] px-2 py-1 rounded-lg flex items-center gap-1">
                <Coffee className="w-3 h-3" /> Museum Cafe & Restrooms
              </div>

              <div className="absolute bottom-4 right-6 bg-indigo-500/20 border border-indigo-400 text-indigo-300 text-[10px] px-2 py-1 rounded-lg flex items-center gap-1">
                <span>Elevator & Ramp</span>
              </div>

              {/* Simulated Crowd Heatmap Blobs */}
              {showHeatmap && (
                <>
                  <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-rose-500/20 rounded-full blur-xl animate-pulse pointer-events-none" />
                  <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-amber-500/20 rounded-full blur-xl pointer-events-none" />
                </>
              )}

              {/* SVG Turn-by-Turn Navigation Path Line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path 
                  d="M 80 340 L 80 200 L 220 200 L 220 120 L 380 120" 
                  fill="none" 
                  stroke="#06b6d4" 
                  strokeWidth="4" 
                  strokeDasharray="8 6" 
                  className="animate-pulse"
                />
              </svg>

              {/* Exhibit Location Pins */}
              {displayedExhibits.map(ex => {
                const isTarget = ex.id === selectedDestination.id;
                return (
                  <div
                    key={ex.id}
                    style={{ left: `${ex.coordinates.x}%`, top: `${ex.coordinates.y}%` }}
                    onClick={() => {
                      setSelectedDestination(ex);
                      setCurrentExhibit(ex);
                    }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-all ${
                      isTarget ? 'scale-125 z-20' : 'hover:scale-110'
                    }`}
                  >
                    <div className={`p-2 rounded-2xl border flex items-center gap-2 shadow-xl ${
                      isTarget 
                        ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold ring-4 ring-amber-500/30' 
                        : 'bg-slate-900/90 text-white border-white/20'
                    }`}>
                      <MapPin className={`w-4 h-4 ${isTarget ? 'text-slate-950' : 'text-cyan-400'}`} />
                      <span className="text-[11px] whitespace-nowrap">{ex.name.split(' ')[0]}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Turn-by-Turn Overlay Strip */}
          <div className="relative z-10 bg-slate-950/90 backdrop-blur-md p-3 rounded-2xl border border-amber-500/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shrink-0">
                <Navigation className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-xs">
                <p className="text-amber-300 font-bold">AR Arrow Cue: Walk 18 meters forward</p>
                <p className="text-slate-400">Then turn right into {selectedDestination.room} • Est. 2 mins walk</p>
              </div>
            </div>

            <button 
              onClick={() => setActiveView('ar-scanner')}
              className="btn-gold text-xs py-1.5 px-3"
            >
              <span>Launch AR Overlay</span>
            </button>
          </div>

        </div>

        {/* Right 1 Col: Destination Details & Wing Crowd Status */}
        <div className="space-y-6">
          
          {/* Target Exhibit Card */}
          <div className="glass-panel p-5 space-y-4 border-amber-500/40">
            <div className="flex items-center justify-between text-xs">
              <span className="badge-gold font-mono">Floor {selectedDestination.coordinates.floor}</span>
              <span className="text-emerald-400 font-bold">{selectedDestination.room}</span>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg">{selectedDestination.name}</h3>
              <p className="text-xs text-slate-300">{selectedDestination.shortDescription}</p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1 text-xs">
              <p className="text-slate-400"><strong>Accessibility:</strong> {wheelchairOnly ? 'Elevator & Ramp Route Selected' : 'Standard Stair / Corridor Route'}</p>
              <p className="text-slate-400"><strong>Estimated Walking Time:</strong> 2.5 minutes (180 meters)</p>
            </div>

            <button 
              onClick={() => {
                setCurrentExhibit(selectedDestination);
                setActiveView('3d-viewer');
              }}
              className="btn-cyan text-xs w-full justify-center"
            >
              <span>Explore Artifact in 3D</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Wing Crowd Density Forecast List */}
          <div className="glass-panel p-5 space-y-3 border-white/10">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" /> Wing Crowd Density
            </h4>
            <div className="space-y-2 text-xs">
              {CROWD_ANALYTICS_DATA.wingDensity.map(wing => (
                <div key={wing.wingId} className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-200">{wing.name}</span>
                    <span style={{ color: wing.color }}>{wing.density}% ({wing.status})</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500" 
                      style={{ width: `${wing.density}%`, backgroundColor: wing.color }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
