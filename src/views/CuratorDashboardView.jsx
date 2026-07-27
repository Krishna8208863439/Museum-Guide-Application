import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA, CROWD_ANALYTICS_DATA, MUSEUM_INFO } from '../data/museumData';
import { 
  Shield, Users, Upload, Plus, Edit, Trash2, 
  Radio, BarChart3, AlertCircle, CheckCircle2, Sparkles
} from 'lucide-react';

export const CuratorDashboardView = () => {
  const { userRole, setUserRole } = useApp();
  const [exhibitsList, setExhibitsList] = useState(EXHIBITS_DATA);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Exhibit Form State
  const [newExhibit, setNewExhibit] = useState({
    name: '',
    category: 'Antiquities',
    era: '',
    shortDescription: '',
    materials: ''
  });

  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleAddExhibit = (e) => {
    e.preventDefault();
    if (!newExhibit.name) return;

    const created = {
      id: `exhibit-${Date.now()}`,
      name: newExhibit.name,
      tagline: newExhibit.shortDescription,
      category: newExhibit.category,
      wing: 'wing-a',
      room: 'Room 105 - Curator Addition',
      era: newExhibit.era || '2026',
      origin: 'Curator Vault',
      materials: newExhibit.materials || 'Mixed Media',
      artist: 'Unknown Master',
      thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      arTargetImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      shortDescription: newExhibit.shortDescription,
      fullDescription: newExhibit.shortDescription,
      funFacts: ['Added by museum curator via ARMuse Admin Console.'],
      audioGuideUrl: 'sample_audio',
      audioTranscript: 'Welcome to this newly curated artifact...',
      reconstruction: {
        damagedDescription: 'Current state',
        reconstructedDescription: 'Digital twin restored state',
        reconstructed3DType: 'astrolabe'
      },
      meshType: 'astrolabe',
      coordinates: { x: 50, y: 50, floor: 1 },
      quiz: [],
      nftMetadata: {
        tokenId: `ARMUSE-NEW-${Date.now()}`,
        name: `${newExhibit.name} Pass`,
        rarity: 'Rare',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80'
      }
    };

    setExhibitsList(prev => [created, ...prev]);
    setShowAddModal(false);
    setNewExhibit({ name: '', category: 'Antiquities', era: '', shortDescription: '', materials: '' });
  };

  const handleBroadcast = () => {
    if (!broadcastMessage) return;
    setBroadcastSent(true);
    setTimeout(() => {
      setBroadcastSent(false);
      setBroadcastMessage('');
    }, 4000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Shield className="w-7 h-7 text-indigo-400" /> Museum Curator & Administrator Portal
          </h1>
          <p className="text-xs text-slate-400">Content moderation, 3D asset uploads, crowd prediction analytics, and emergency visitor broadcasts.</p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-gold text-xs"
          >
            <Plus className="w-4 h-4" /> Add New Exhibit
          </button>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Total Managed Exhibits</p>
          <p className="text-2xl font-extrabold text-white font-mono">{exhibitsList.length}</p>
        </div>

        <div className="glass-panel p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Live Active Visitors</p>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono">1,420</p>
        </div>

        <div className="glass-panel p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-bold uppercase">AR Scans Today</p>
          <p className="text-2xl font-extrabold text-cyan-400 font-mono">8,940</p>
        </div>

        <div className="glass-panel p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Quizzes Completed</p>
          <p className="text-2xl font-extrabold text-amber-400 font-mono">3,120</p>
        </div>
      </div>

      {/* Broadcast Announcement Bar */}
      <div className="glass-panel p-5 border-indigo-500/40 space-y-3">
        <h4 className="font-bold text-white text-sm flex items-center gap-2">
          <Radio className="w-4 h-4 text-indigo-400 animate-pulse" /> Broadcast Announcement to Visitor AR Guides
        </h4>

        {broadcastSent && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Broadcast sent successfully to 1,420 active devices!
          </div>
        )}

        <div className="flex items-center gap-2">
          <input 
            type="text"
            value={broadcastMessage}
            onChange={(e) => setBroadcastMessage(e.target.value)}
            placeholder="e.g. 'Special 3D Holographic Light Show in Wing A at 3:00 PM!'"
            className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"
          />
          <button onClick={handleBroadcast} className="btn-cyan text-xs">Broadcast</button>
        </div>
      </div>

      {/* Exhibit Content Manager Table */}
      <div className="glass-panel p-6 border-white/10 space-y-4">
        <h3 className="font-extrabold text-white text-lg">Curated Exhibit Catalog</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase font-mono">
                <th className="py-3 px-4">Exhibit Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Era</th>
                <th className="py-3 px-4">Mesh Asset</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {exhibitsList.map(ex => (
                <tr key={ex.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-bold text-white flex items-center gap-2">
                    <img src={ex.thumbnail} alt="" className="w-6 h-6 rounded-md object-cover" />
                    <span>{ex.name}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{ex.category}</td>
                  <td className="py-3 px-4 text-slate-400 font-mono">{ex.era}</td>
                  <td className="py-3 px-4 text-cyan-400 font-mono">{ex.meshType}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button 
                      onClick={() => setExhibitsList(prev => prev.filter(i => i.id !== ex.id))}
                      className="p-1 rounded-md bg-rose-500/20 text-rose-400 hover:bg-rose-500/40"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Exhibit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel p-6 max-w-md w-full border-amber-500/40 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-white text-lg">Add New Museum Exhibit</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400">✕</button>
            </div>

            <form onSubmit={handleAddExhibit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Artifact Title</label>
                <input 
                  type="text" 
                  required
                  value={newExhibit.name}
                  onChange={e => setNewExhibit({ ...newExhibit, name: e.target.value })}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white outline-none"
                  placeholder="e.g. Codex Atlanticus"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Historical Era</label>
                <input 
                  type="text" 
                  value={newExhibit.era}
                  onChange={e => setNewExhibit({ ...newExhibit, era: e.target.value })}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white outline-none"
                  placeholder="e.g. c. 1480 AD"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Description</label>
                <textarea 
                  rows={3}
                  value={newExhibit.shortDescription}
                  onChange={e => setNewExhibit({ ...newExhibit, shortDescription: e.target.value })}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white outline-none"
                  placeholder="Summary of artifact..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-glass text-xs">Cancel</button>
                <button type="submit" className="btn-gold text-xs">Save Exhibit</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
