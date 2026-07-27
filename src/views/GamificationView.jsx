import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA } from '../data/museumData';
import { 
  Award, Sparkles, CheckCircle2, HelpCircle, Shield, 
  Flame, Lock, Wallet, ExternalLink, Gift, Trophy
} from 'lucide-react';

export const GamificationView = () => {
  const { 
    userPoints, addPoints, userBadges, 
    claimedNFTs, claimNFT, currentExhibit, setCurrentExhibit, setActiveView 
  } = useApp();

  const [activeTab, setActiveTab] = useState('quizzes'); // 'quizzes' | 'nfts' | 'badges'
  const [selectedQuizExhibit, setSelectedQuizExhibit] = useState(EXHIBITS_DATA[0]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleAnswerSelect = (qIdx, optionIdx) => {
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optionIdx }));
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let earned = 0;
    selectedQuizExhibit.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        earned += 50;
      }
    });

    if (earned > 0) {
      addPoints(earned, `${selectedQuizExhibit.name.split(' ')[0]} Scholar`);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleMintNFT = (nft) => {
    claimNFT(nft.tokenId);
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header with Points & Badge Summary */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Award className="w-7 h-7 text-amber-400" /> Interactive Quizzes, Badges & Souvenir NFTs
          </h1>
          <p className="text-xs text-slate-400">Test your knowledge, complete AR treasure hunts, and claim web3 digital souvenir collectibles.</p>
        </div>

        {/* Total Points Display */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/40 px-5 py-2.5 rounded-2xl shadow-xl">
          <Trophy className="w-6 h-6 text-amber-400" />
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Total Explorer Score</p>
            <p className="text-xl font-extrabold text-amber-300 font-mono">{userPoints} PTS</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <button
          onClick={() => setActiveTab('quizzes')}
          className={`btn-glass text-xs ${activeTab === 'quizzes' ? 'active' : ''}`}
        >
          <HelpCircle className="w-4 h-4 text-cyan-400" /> Exhibit Quizzes
        </button>

        <button
          onClick={() => setActiveTab('nfts')}
          className={`btn-glass text-xs ${activeTab === 'nfts' ? 'active' : ''}`}
        >
          <Wallet className="w-4 h-4 text-amber-400" /> Souvenir NFT Collectibles
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`btn-glass text-xs ${activeTab === 'badges' ? 'active' : ''}`}
        >
          <Award className="w-4 h-4 text-emerald-400" /> Badges ({userBadges.length})
        </button>
      </div>

      {/* TAB 1: Exhibit Quizzes */}
      {activeTab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: Quiz Target Exhibit Picker */}
          <div className="glass-panel p-5 space-y-3 border-white/10">
            <h4 className="font-bold text-white text-sm">Select Exhibit Challenge:</h4>
            <div className="space-y-2">
              {EXHIBITS_DATA.map(ex => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setSelectedQuizExhibit(ex);
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className={`w-full p-3 rounded-2xl text-left transition-all border flex items-center justify-between ${
                    selectedQuizExhibit.id === ex.id 
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img src={ex.thumbnail} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold text-xs">{ex.name}</p>
                      <p className="text-[10px] text-slate-400">{ex.quiz.length} Questions</p>
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Right 2 Cols: Interactive Quiz Player */}
          <div className="lg:col-span-2 glass-panel p-6 border-amber-500/40 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="badge-gold text-[10px] font-mono">{selectedQuizExhibit.era}</span>
                <h3 className="font-extrabold text-white text-xl">{selectedQuizExhibit.name} Challenge</h3>
              </div>
              <span className="text-xs text-amber-400 font-bold">+100 PTS Max Reward</span>
            </div>

            <div className="space-y-6">
              {selectedQuizExhibit.quiz.map((q, qIdx) => (
                <div key={qIdx} className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="font-bold text-slate-100 text-sm">{qIdx + 1}. {q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((option, optIdx) => {
                      const isSelected = quizAnswers[qIdx] === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let btnStyle = 'bg-slate-900 border-white/10 text-slate-300 hover:bg-white/10';
                      if (quizSubmitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-bold';
                        else if (isSelected) btnStyle = 'bg-rose-500/30 border-rose-400 text-rose-200';
                      } else if (isSelected) {
                        btnStyle = 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={quizSubmitted}
                          onClick={() => handleAnswerSelect(qIdx, optIdx)}
                          className={`p-3 rounded-xl text-xs text-left border transition-all ${btnStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-xs text-slate-300">
                      <strong className="text-amber-400">Curator Note:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!quizSubmitted ? (
              <button 
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length < selectedQuizExhibit.quiz.length}
                className="btn-gold w-full justify-center text-sm disabled:opacity-50"
              >
                Submit Answers & Claim Points
              </button>
            ) : (
              <button 
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="btn-cyan w-full justify-center text-sm"
              >
                Try Again
              </button>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: NFT Collectibles */}
      {activeTab === 'nfts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXHIBITS_DATA.map(ex => {
              const nft = ex.nftMetadata;
              const isClaimed = claimedNFTs.includes(nft.tokenId);

              return (
                <div key={nft.tokenId} className="glass-panel p-5 border-amber-500/30 space-y-4 flex flex-col justify-between hover:border-amber-400">
                  <div className="space-y-3">
                    <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                      <img src={nft.image} alt={nft.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                          nft.rarity === 'Legendary' ? 'bg-amber-500 text-slate-950' : 'bg-cyan-500 text-slate-950'
                        }`}>
                          {nft.rarity}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] text-slate-400 font-mono">{nft.tokenId}</p>
                      <h4 className="font-bold text-white text-base">{nft.name}</h4>
                      <p className="text-xs text-slate-300">Verified Web3 Proof of Museum Attendance & Quiz Mastery.</p>
                    </div>
                  </div>

                  {isClaimed ? (
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-bold text-center flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Minted in Wallet
                    </div>
                  ) : (
                    <button
                      onClick={() => handleMintNFT(nft)}
                      className="btn-gold text-xs justify-center w-full"
                    >
                      <Wallet className="w-4 h-4" /> Mint Souvenir NFT
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Badges */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {userBadges.map((badge, idx) => (
            <div key={idx} className="glass-panel p-5 text-center space-y-2 border-emerald-500/30">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm">{badge}</h4>
              <span className="badge-emerald text-[10px]">Unlocked</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
