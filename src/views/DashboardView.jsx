import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA, GUIDED_TOURS, CROWD_ANALYTICS_DATA, MUSEUM_INFO } from '../data/museumData';
import { 
  Camera, Box, Sparkles, Clock, Users, ArrowRight, Heart, 
  MapPin, Compass, Play, CheckCircle2, ChevronRight, Zap, Award
} from 'lucide-react';

export const DashboardView = () => {
  const { setActiveView, setCurrentExhibit, favorites, toggleFavorite, playAudioGuide, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Antiquities', 'Sculpture', 'Paleontology', 'Renaissance Science'];

  const filteredExhibits = selectedCategory === 'All' 
    ? EXHIBITS_DATA 
    : EXHIBITS_DATA.filter(item => item.category === selectedCategory);

  const handleExhibitSelect = (exhibit, viewName = '3d-viewer') => {
    setCurrentExhibit(exhibit);
    setActiveView(viewName);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Banner with Glassmorphic AR Card */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 border border-amber-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/40">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>AI-Driven Augmented Reality Museum Guide</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Immerse Yourself in <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500">History, Science & Art</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Point your camera at any exhibit to unlock 3D historical reconstructions, interactive exploding parts, AI-powered multilingual voice tours, and digital twin indoor AR navigation.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button 
              onClick={() => setActiveView('ar-scanner')}
              className="btn-gold text-sm shadow-xl shadow-amber-500/25"
            >
              <Camera className="w-4 h-4" />
              <span>Launch AR Scanner</span>
            </button>

            <button 
              onClick={() => setActiveView('indoor-nav')}
              className="btn-cyan text-sm"
            >
              <Compass className="w-4 h-4" />
              <span>Interactive AR Map</span>
            </button>

            <button 
              onClick={() => setActiveView('ai-assistant')}
              className="btn-glass text-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Ask AI Curator</span>
            </button>
          </div>
        </div>

        {/* Live Museum Status Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <div>
              <p className="text-slate-400">Hours Today</p>
              <p className="font-semibold text-slate-200">{MUSEUM_INFO.hours}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-slate-400">Live Crowd Density</p>
              <p className="font-semibold text-emerald-400">{CROWD_ANALYTICS_DATA.currentOverallDensity}% (Optimal Visit)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            <div>
              <p className="text-slate-400">Best Quiet Hours</p>
              <p className="font-semibold text-slate-200">{CROWD_ANALYTICS_DATA.predictedQuietTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-400" />
            <div>
              <p className="text-slate-400">Active Galleries</p>
              <p className="font-semibold text-slate-200">4 Wings, 24 Rooms</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Exhibits Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Box className="w-6 h-6 text-amber-400" /> Featured Artifacts & Exhibits
            </h2>
            <p className="text-xs text-slate-400">Select any artifact to explore in 3D WebGL, explode components, or trigger historical AR reconstruction.</p>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExhibits.map(exhibit => {
            const isFav = favorites.includes(exhibit.id);
            return (
              <div 
                key={exhibit.id}
                className="glass-panel group glass-card-interactive overflow-hidden flex flex-col justify-between border-white/10 hover:border-amber-500/40"
              >
                {/* Card Header Image */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img 
                    src={exhibit.thumbnail} 
                    alt={exhibit.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="badge-gold font-mono">{exhibit.era}</span>
                    <span className="badge-cyan">{exhibit.category}</span>
                  </div>

                  {/* Favorite Toggle */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(exhibit.id); }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-slate-300 hover:text-rose-400 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                      {exhibit.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {exhibit.shortDescription}
                    </p>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1 border-t border-white/5 pt-2">
                    <p><strong className="text-slate-300">Room:</strong> {exhibit.room}</p>
                    <p><strong className="text-slate-300">Materials:</strong> {exhibit.materials}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleExhibitSelect(exhibit, 'ar-scanner')}
                      className="btn-glass text-xs justify-center py-2 text-amber-300 hover:bg-amber-500/20 border-amber-500/30"
                    >
                      <Camera className="w-3.5 h-3.5" /> AR Scanner
                    </button>

                    <button
                      onClick={() => handleExhibitSelect(exhibit, '3d-viewer')}
                      className="btn-cyan text-xs justify-center py-2"
                    >
                      <Box className="w-3.5 h-3.5" /> Explore 3D
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guided Tour Planner Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Compass className="w-6 h-6 text-cyan-400" /> AI-Curated Guided Tours
            </h2>
            <p className="text-xs text-slate-400">Personalized turn-by-turn routes optimized for time, interests, and mobility needs.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUIDED_TOURS.map(tour => (
            <div key={tour.id} className="glass-panel p-6 border-white/10 space-y-4 flex flex-col justify-between hover:border-cyan-500/40">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="badge-cyan">{tour.duration}</span>
                  <span className="text-slate-400 font-mono">{tour.distance}</span>
                </div>
                <h3 className="font-bold text-lg text-white">{tour.title}</h3>
                <p className="text-xs text-slate-300">{tour.description}</p>
                <div className="text-[11px] text-amber-400 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> Reward: {tour.badgeReward}
                </div>
              </div>

              <button
                onClick={() => setActiveView('indoor-nav')}
                className="btn-cyan text-xs w-full justify-center"
              >
                <span>Start Tour in AR Nav</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
