import React, { useState, useEffect, useRef } from 'react';
import { ELEMENTS, getElementPosition, BOARD_WIDTH, BOARD_HEIGHT } from './constants';
import { GameState, ElementData, Mission } from './types';
import { MISSIONS } from './missions';
import { 
  Atom, Dice5, Trophy, Zap, 
  Star, Target, Timer, ShieldAlert, FlaskConical, ChevronRight, 
  ChevronLeft, Flame, Wind, Skull, Ghost, Play, Pause, Hand, User,
  X, RefreshCw, Bug
} from 'lucide-react';

// --- SOUND ENGINE (Retained logic, adjusted volumes) ---
class SoundManager {
  private ctx: AudioContext | null = null;
  private bgmInterval: any = null;
  public isMuted: boolean = false;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    if (this.isMuted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  public playBlip(pitchShift: number = 0) {
    this.init();
    this.playTone(600 + pitchShift, 'square', 0.05, 0.05);
  }

  public playJump() {
    this.init();
    this.playTone(300, 'sawtooth', 0.1, 0.05);
  }

  public playSuccess() {
    this.init();
    [440, 554, 659, 880].forEach((f, i) => setTimeout(() => this.playTone(f, 'square', 0.1, 0.1), i * 80));
  }

  public playError() {
    this.init();
    this.playTone(100, 'sawtooth', 0.3, 0.2);
  }

  public startBGM() {
    this.init();
    if (this.bgmInterval) return;
    let step = 0;
    // Darker, bassier BGM scale
    const scale = [110, 130.81, 146.83, 164.81]; 
    this.bgmInterval = setInterval(() => {
      if (!this.isMuted) {
        this.playTone(scale[step % scale.length], 'triangle', 0.1, 0.05);
      }
      step++;
    }, 200);
  }
}

const sounds = new SoundManager();

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentPos, setCurrentPos] = useState(1);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [moves, setMoves] = useState(0);
  const [diceValue, setDiceValue] = useState(1);
  const [currentElement, setCurrentElement] = useState<ElementData | null>(null);
  const [mission, setMission] = useState<Mission | null>(null);
  const [bubbleText, setBubbleText] = useState("");
  const [showBubble, setShowBubble] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [glitchEffect, setGlitchEffect] = useState(false);

  // --- MINIGAME STATE ---
  const [gameActive, setGameActive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [gameScore, setGameScore] = useState(0);
  
  // Physics (Runner)
  const [playerY, setPlayerY] = useState(0);
  const [playerVel, setPlayerVel] = useState(0);
  const [obstacles, setObstacles] = useState<{id: number, x: number, type: 'spike' | 'fire'}[]>([]);
  
  // Dodger
  const [playerX, setPlayerX] = useState(50);
  const [projectiles, setProjectiles] = useState<{id: number, x: number, y: number}[]>([]);
  
  // Sequence
  const [targetSeq, setTargetSeq] = useState<number[]>([]);
  const [userSeq, setUserSeq] = useState<number[]>([]);
  
  // Catcher
  const [items, setItems] = useState<{id: number, x: number, y: number, symbol: string}[]>([]);
  
  // Reaction
  const [reactionOn, setReactionOn] = useState(false);

  // --- HELPERS ---
  const speak = (text: string) => {
    setShowBubble(true);
    setBubbleText("");
    let i = 0;
    const interval = setInterval(() => {
      if (!text[i]) { clearInterval(interval); return; }
      setBubbleText(prev => prev + text[i]);
      sounds.playBlip(Math.random() * 50);
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 30);
  };

  const triggerGlitch = () => {
    setGlitchEffect(true);
    setTimeout(() => setGlitchEffect(false), 300);
  };

  const landOnElement = (pos: number) => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);
    setMoves(m => m + 1);
    const el = ELEMENTS.find(e => e.atomicNumber === pos) || null;
    setCurrentElement(el);
    
    if (el) {
      speak(`SEKTOR: ${el.name.toUpperCase()} >> ${el.fact}`);
      const m = MISSIONS[pos];
      setMission(m);
      
      setTimeout(() => {
        setGameState('MINIGAME');
        triggerGlitch();
        initMinigame(m);
      }, 3000);
    }
  };

  const initMinigame = (m: Mission) => {
    setGameScore(0);
    setGameActive(false);
    setCountdown(3);
    setObstacles([]);
    setProjectiles([]);
    setItems([]);
    setUserSeq([]);
    setPlayerY(0);
    setPlayerVel(0);
    setReactionOn(false);

    if (m.gameType === 'SEQUENCE') {
      const seqLength = Math.min(8, Math.max(2, Math.floor(m.gameGoal / 4) + 1));
      setTargetSeq(Array.from({length: seqLength}, () => Math.floor(Math.random() * 4)));
    }

    const cdInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          clearInterval(cdInterval);
          setGameActive(true);
          return null;
        }
        return prev ? prev - 1 : null;
      });
    }, 1000);
  };

  const completeGame = () => {
    setGameActive(false);
    sounds.playSuccess();
    setXp(v => v + (mission?.rewardXP || 100));
    setGameState(currentPos === 36 ? 'WIN' : 'PLAYING');
    if (currentPos < 36) speak("SYSTEM ZAKTUALIZOWANY. RZUĆ DALEJ.");
  };

  const failGame = () => {
    sounds.playError();
    setGameActive(false);
    setIsShaking(true);
    setGlitchEffect(true);
    setTimeout(() => { setIsShaking(false); setGlitchEffect(false); }, 500);
    speak("BŁĄD KRYTYCZNY. PONOWNA PRÓBA...");
    setTimeout(() => initMinigame(mission!), 1500);
  };

  // --- GAME LOOP ---
  useEffect(() => {
    if (!gameActive || gameState !== 'MINIGAME' || !mission) return;

    const interval = setInterval(() => {
      // 1. RUNNER
      if (mission.gameType === 'RUNNER') {
        setPlayerY(y => {
          const nextY = y + playerVel;
          if (nextY <= 0) { setPlayerVel(0); return 0; }
          setPlayerVel(v => v - 1.2);
          return nextY;
        });
        setObstacles(obs => {
          const updated = obs.map(o => ({...o, x: o.x - 2.5})).filter(o => o.x > -10);
          if (Math.random() < 0.03 && (updated.length === 0 || updated[updated.length-1].x < 65)) {
            updated.push({id: Math.random(), x: 110, type: Math.random() > 0.5 ? 'spike' : 'fire'});
          }
          updated.forEach(o => {
            // Collision Logic
            if (o.x > 15 && o.x < 28 && playerY < 20) failGame();
          });
          return updated;
        });
        setGameScore(s => {
          const distanceGoal = mission.gameGoal * 10;
          if (s >= distanceGoal) completeGame();
          return s + 0.5;
        });
      }

      // 2. DODGER
      if (mission.gameType === 'DODGER') {
        setProjectiles(pro => {
          const updated = pro.map(p => ({...p, y: p.y + 3})).filter(p => p.y < 110);
          if (Math.random() < 0.15) updated.push({id: Math.random(), x: Math.random()*90 + 5, y: -10});
          updated.forEach(p => {
             const dist = Math.sqrt(Math.pow(p.x - playerX, 2) + Math.pow(p.y - 85, 2));
             if (dist < 8) failGame();
          });
          return updated;
        });
        setGameScore(s => {
          if (s >= mission.gameGoal) completeGame();
          return s + 0.03;
        });
      }

      // 3. CATCHER
      if (mission.gameType === 'CATCHER') {
        setItems(it => {
          const updated = it.map(i => ({...i, y: i.y + 2})).filter(i => i.y < 110);
          if (Math.random() < 0.06) updated.push({id: Math.random(), x: Math.random()*80 + 10, y: -10, symbol: currentElement?.symbol || '?'});
          return updated;
        });
      }

      // 4. REACTION
      if (mission.gameType === 'REACTION' && !reactionOn && Math.random() < 0.01) {
        setReactionOn(true);
        const reactionWindow = Math.max(300, 900 - (mission.gameGoal * 15));
        setTimeout(() => setReactionOn(false), reactionWindow);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [gameActive, gameState, mission, playerVel, playerY, playerX, reactionOn]);

  const handleAction = (id?: number) => {
    if (!gameActive || !mission) return;
    
    if (mission.gameType === 'RUNNER' && playerY === 0) {
      setPlayerVel(18);
      sounds.playJump();
    } else if (mission.gameType === 'TAP_FEST') {
      setGameScore(s => {
        const next = s + 1;
        sounds.playBlip(next * 5);
        if (next >= mission.gameGoal + 5) completeGame();
        return next;
      });
    } else if (mission.gameType === 'CATCHER' && id) {
      setItems(prev => prev.filter(i => i.id !== id));
      setGameScore(s => {
        const next = s + 1;
        sounds.playBlip(300);
        if (next >= mission.gameGoal) completeGame();
        return next;
      });
    } else if (mission.gameType === 'REACTION' && reactionOn) {
      completeGame();
    }
  };

  const handleSeqClick = (idx: number) => {
    if (!gameActive) return;
    if (targetSeq[userSeq.length] === idx) {
      const next = [...userSeq, idx];
      setUserSeq(next);
      sounds.playBlip(idx * 200);
      if (next.length === targetSeq.length) completeGame();
    } else {
      failGame();
    }
  };

  // --- RENDER HELPERS ---
  const Mascot = ({ className }: { className?: string }) => (
    <div className={`relative ${className}`}>
      <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center animate-bounce">
         <div className="space-y-1">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            </div>
            <div className="w-8 h-1 bg-black rounded-full"></div>
         </div>
         {/* Antennas */}
         <div className="absolute -top-4 left-2 w-1 h-4 bg-black"></div>
         <div className="absolute -top-4 right-2 w-1 h-4 bg-black"></div>
         <div className="absolute -top-5 left-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen text-slate-100 font-['VT323'] text-2xl overflow-hidden relative ${isShaking ? 'animate-shake' : ''} ${glitchEffect ? 'hue-rotate-90 contrast-200' : ''}`}>
      
      {/* CRT SCANLINE OVERLAY */}
      <div className="pointer-events-none fixed inset-0 z-[999] opacity-10" style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }}></div>

      {/* HUD */}
      <div className="fixed top-0 left-0 right-0 z-40 p-2 flex justify-between items-start pointer-events-none">
        <div className="bg-[#1a1a2e] border-4 border-black shadow-[6px_6px_0px_0px_#000] p-2 rounded-xl pointer-events-auto flex items-center gap-4 max-w-[60%]">
          <Mascot />
          <div className="overflow-hidden">
             <h1 className="font-bold text-3xl leading-none text-yellow-400 drop-shadow-md">DR. PROTONS</h1>
             <div className="flex items-center gap-2 mt-1 w-full">
               <span className="bg-purple-600 text-white border-2 border-black px-2 text-xl shadow-[2px_2px_0px_0px_#000]">LVL {level}</span>
               <div className="h-4 flex-1 bg-black/50 border-2 border-white/20 relative">
                 <div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-300" style={{ width: `${(xp % 500) / 5}%` }} />
               </div>
             </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 pointer-events-auto">
          <div className="bg-black/80 p-2 px-4 rounded-lg border-2 border-white/20 flex items-center gap-2">
            <Zap className="text-yellow-400 fill-yellow-400" size={20} />
            <span className="text-2xl">{moves} RUCHY</span>
          </div>
          <button 
            onClick={() => {
              const dice = Math.floor(Math.random() * 6) + 1;
              setDiceValue(dice);
              sounds.playBlip(100);
              const next = Math.min(36, currentPos + dice);
              setJumping(true);
              setTimeout(() => { 
                setCurrentPos(next); 
                setJumping(false); 
                landOnElement(next); 
              }, 600);
            }} 
            disabled={gameState !== 'PLAYING' || jumping} 
            className={`bg-indigo-600 hover:bg-indigo-500 border-4 border-black border-b-8 p-4 rounded-xl text-4xl shadow-[4px_4px_0px_0px_#000] active:border-b-4 active:translate-y-1 transition-all flex items-center gap-4 ${gameState !== 'PLAYING' ? 'opacity-50 grayscale' : ''}`}
          >
            <Dice5 size={40} /> {jumping ? '...' : 'RZUĆ'}
          </button>
        </div>
      </div>

      {/* BOARD */}
      <main className="pt-40 pb-20 px-4 flex items-center justify-center min-h-screen">
        <div className="grid gap-2 transition-all duration-700 perspective-[1000px]" style={{ gridTemplateColumns: `repeat(${BOARD_WIDTH}, minmax(0, 1fr))`, transform: 'rotateX(10deg) scale(0.95)' }}>
          {Array.from({ length: BOARD_HEIGHT }).map((_, r) => (
            Array.from({ length: BOARD_WIDTH }).map((__, c) => {
              const el = ELEMENTS.find(e => {
                const p = getElementPosition(e.atomicNumber);
                return p.row === r && p.col === c;
              });
              const active = el?.atomicNumber === currentPos;
              return (
                <div key={`${r}-${c}`} className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center">
                  {el && (
                    <div className={`w-full h-full rounded-md border-2 border-black flex flex-col items-center justify-center transition-all ${el.color} relative ${active ? 'scale-125 z-20 shadow-[0_0_25px_rgba(255,255,255,0.8)] ring-4 ring-white' : 'opacity-90 hover:opacity-100 hover:-translate-y-1 hover:shadow-lg'}`}>
                      <span className="text-xs absolute top-0 left-1 opacity-70 font-bold text-black">{el.atomicNumber}</span>
                      <span className="font-bold text-xl md:text-2xl text-black drop-shadow-sm">{el.symbol}</span>
                      
                      {active && (
                        <div className={`absolute -top-12 z-30 transition-transform duration-500 ${jumping ? '-translate-y-24 scale-150 rotate-12' : ''}`}>
                          <div className="relative">
                            {showBubble && bubbleText && (
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-black text-green-400 p-3 rounded-none border-2 border-green-500 shadow-[4px_4px_0px_0px_rgba(0,255,0,0.5)] animate-pop text-xl leading-tight font-bold font-mono">
                                {">"} {bubbleText}
                              </div>
                            )}
                            <Mascot className="scale-75" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          ))}
        </div>
      </main>

      {/* MINIGAME OVERLAY */}
      {gameState === 'MINIGAME' && mission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-black/90 backdrop-blur-sm">
           <div className="bg-[#121212] border-4 border-white/20 rounded-xl shadow-[0_0_50px_rgba(100,0,255,0.3)] w-full max-w-4xl overflow-hidden relative flex flex-col md:flex-row h-[80vh]">
              
              {/* SYSTEM CONTROLS (NEW) */}
              <div className="absolute top-2 right-2 z-[70] flex gap-2">
                 <button onClick={() => { sounds.playBlip(); initMinigame(mission); triggerGlitch(); }} className="bg-blue-600 p-2 rounded border-2 border-white hover:bg-blue-500 transition-colors shadow-lg active:translate-y-1" title="Zrestartuj System"><RefreshCw size={24} /></button>
                 <button onClick={() => { sounds.playError(); setGameActive(false); setGameState('PLAYING'); speak("MISJA ANULOWANA."); }} className="bg-red-600 p-2 rounded border-2 border-white hover:bg-red-500 transition-colors shadow-lg active:translate-y-1" title="Zamknij"><X size={24} /></button>
              </div>
              
              {/* DEBUG BUTTON (NEW) */}
              <div className="absolute bottom-2 left-2 z-[70] md:left-2">
                 <button onClick={() => { sounds.playError(); triggerGlitch(); setTimeout(() => initMinigame(mission), 500); speak("RAPORT WYSŁANY. PRZEBUDOWYWANIE KODU..."); }} className="bg-yellow-600/50 p-2 rounded border border-yellow-400/50 hover:bg-yellow-600 flex items-center gap-2 text-xs font-mono transition-colors active:translate-y-1" title="Zgłoś Błąd / Napraw"><Bug size={16} /> DEBUG</button>
              </div>

              {/* Game Screen (Left/Top) */}
              <div className="relative flex-1 bg-gray-900 border-b-4 md:border-b-0 md:border-r-4 border-white/10 overflow-hidden">
                
                {/* Countdown Overlay */}
                {countdown !== null && (
                  <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center bg-black/80">
                    <div className="text-[150px] font-bold text-red-500 animate-ping font-mono">{countdown}</div>
                  </div>
                )}

                {/* Game Area */}
                <div className="absolute inset-0">
                    {/* Grid Background for depth */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                    
                    {/* 1. RUNNER */}
                    {mission.gameType === 'RUNNER' && (
                        <div className="w-full h-full relative cursor-pointer" onPointerDown={() => handleAction()}>
                          <div className="absolute bottom-10 left-0 right-0 h-10 bg-gradient-to-t from-purple-900 to-transparent border-t-4 border-purple-500"></div>
                          <div className="absolute left-20 transition-all duration-75" style={{ bottom: `${40 + playerY}px` }}>
                              <div className={`w-12 h-12 bg-cyan-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] flex items-center justify-center ${playerY > 0 ? 'rotate-45' : ''}`}>
                                <User className="text-black" />
                              </div>
                          </div>
                          {obstacles.map(o => (
                            <div key={o.id} className="absolute bottom-10" style={{ left: `${o.x}%` }}>
                                {o.type === 'spike' ? <ShieldAlert size={48} className="text-red-500 animate-pulse drop-shadow-[0_0_10px_red]" /> : <Flame size={48} className="text-orange-500 animate-bounce drop-shadow-[0_0_10px_orange]" />}
                            </div>
                          ))}
                        </div>
                    )}

                    {/* 2. DODGER */}
                    {mission.gameType === 'DODGER' && (
                        <div className="w-full h-full relative">
                           <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-indigo-900/50 pointer-events-none"></div>
                           <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 z-30">
                              <button onPointerDown={() => setPlayerX(x => Math.max(10, x - 15))} className="p-6 bg-white/10 rounded-full border-2 border-white/30 active:bg-white/30 backdrop-blur-sm transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]"><ChevronLeft size={48} className="text-white" /></button>
                              <button onPointerDown={() => setPlayerX(x => Math.min(90, x + 15))} className="p-6 bg-white/10 rounded-full border-2 border-white/30 active:bg-white/30 backdrop-blur-sm transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]"><ChevronRight size={48} className="text-white" /></button>
                           </div>
                           <div className="absolute transition-all duration-100" style={{ left: `${playerX}%`, bottom: '80px', transform: 'translateX(-50%)' }}>
                              <div className="w-14 h-14 bg-blue-500 border-4 border-white rounded-full flex items-center justify-center shadow-[0_0_20px_blue]">
                                <ShieldAlert className="text-white" />
                              </div>
                           </div>
                           {projectiles.map(p => (
                             <div key={p.id} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                                <Ghost size={40} className="text-purple-400 animate-pulse drop-shadow-[0_0_10px_purple]" />
                             </div>
                           ))}
                        </div>
                    )}

                    {/* 3. CATCHER */}
                    {mission.gameType === 'CATCHER' && (
                        <div className="w-full h-full relative">
                          {items.map(i => (
                            <button 
                                key={i.id}
                                onPointerDown={() => handleAction(i.id)}
                                className="absolute bg-black/50 p-2 border-2 border-green-400 hover:bg-green-400/20 active:scale-95 transition-all group"
                                style={{ left: `${i.x}%`, top: `${i.y}%`, width: '80px', height: '80px', transform: 'translate(-50%, -50%)' }}
                            >
                                <span className="font-bold text-3xl text-green-400 group-hover:text-white drop-shadow-[0_0_5px_green]">{i.symbol}</span>
                            </button>
                          ))}
                        </div>
                    )}

                    {/* 4. TAP FEST */}
                    {mission.gameType === 'TAP_FEST' && (
                        <div className="w-full h-full flex flex-col items-center justify-center">
                          <button onPointerDown={() => handleAction()} className="w-48 h-48 bg-red-600 rounded-full border-8 border-red-900 shadow-[0_10px_0_rgb(60,0,0)] active:shadow-none active:translate-y-2 flex items-center justify-center transition-all group">
                              <Hand size={80} className="text-white group-hover:scale-110 transition-transform" />
                          </button>
                          <div className="mt-8 text-4xl text-white font-black animate-pulse">SMASH IT!</div>
                        </div>
                    )}

                    {/* 5. SEQUENCE */}
                    {mission.gameType === 'SEQUENCE' && (
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="grid grid-cols-2 gap-4">
                              {['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'].map((color, i) => (
                                <button 
                                  key={i} 
                                  onPointerDown={() => handleSeqClick(i)}
                                  className={`${color} w-32 h-32 border-4 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] active:translate-y-1 active:shadow-none flex items-center justify-center`}
                                >
                                  <FlaskConical size={40} className="text-black/50" />
                                </button>
                              ))}
                            </div>
                        </div>
                    )}

                    {/* 6. REACTION */}
                    {mission.gameType === 'REACTION' && (
                        <div className={`w-full h-full flex items-center justify-center transition-colors duration-75 ${reactionOn ? 'bg-red-600' : 'bg-black'}`}>
                           <button 
                             onPointerDown={() => handleAction()}
                             className="w-full h-full flex flex-col items-center justify-center"
                           >
                             {reactionOn ? (
                               <Skull size={150} className="text-black animate-shake" />
                             ) : (
                               <div className="text-gray-500 text-4xl animate-pulse">WAIT FOR IT...</div>
                             )}
                           </button>
                        </div>
                    )}

                    {/* 7. QUIZ */}
                    {mission.gameType === 'QUIZ' && (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]">
                           <p className="text-3xl md:text-5xl font-bold text-yellow-300 mb-10 drop-shadow-[4px_4px_0_#000]">"{mission.funFact}"</p>
                           <button onClick={completeGame} className="bg-green-500 hover:bg-green-400 text-black px-12 py-6 text-3xl font-bold border-4 border-black shadow-[6px_6px_0px_0px_#000] active:translate-y-1 active:shadow-[2px_2px_0px_0px_#000] transition-all">
                             ROZUMIEM!
                           </button>
                        </div>
                    )}
                </div>

                {/* Game HUD Overlay */}
                <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
                    <div className="bg-black/80 border border-white/20 px-4 py-2 rounded text-xl text-green-400 font-mono">
                      CEL: {Math.floor(gameScore)} / {mission.gameType === 'RUNNER' ? mission.gameGoal * 10 : mission.gameGoal + (mission.gameType === 'TAP_FEST' ? 5 : 0)}
                    </div>
                    <div className="bg-black/80 border border-white/20 px-4 py-2 rounded text-xl text-yellow-400 font-mono animate-pulse">
                      {mission.gameType === 'REACTION' ? (reactionOn ? '!!!' : '...') : 'CZAS: ∞'}
                    </div>
                </div>
              </div>

              {/* Sidebar Info (Right/Bottom) */}
              <div className="w-full md:w-80 bg-[#1a1a1a] p-6 flex flex-col justify-between border-l-4 border-white/10">
                 <div>
                    <div className="mb-6 flex justify-center">
                        <div className={`w-24 h-24 rounded-full border-4 border-white flex items-center justify-center text-4xl font-bold shadow-[0_0_20px_currentColor] ${currentElement?.color.replace('bg-', 'text-').replace('400', '500').replace('600', '500')}`}>
                           {currentElement?.symbol}
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2 uppercase border-b-2 border-white/20 pb-2">{mission.task}</h2>
                    <p className="text-gray-400 text-xl leading-relaxed">{mission.explanation}</p>
                 </div>
                 
                 <div className="mt-6 p-4 bg-black/50 rounded border border-white/10">
                    <div className="flex items-center gap-2 text-yellow-400 mb-1">
                       <Star fill="currentColor" /> 
                       <span className="text-2xl font-bold">NAGRODA: {mission.rewardXP} XP</span>
                    </div>
                    <div className="text-gray-500 text-lg uppercase tracking-widest">POZIOM TRUDNOŚCI: {mission.difficulty}</div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* WIN SCREEN */}
      {gameState === 'WIN' && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 text-center">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900 via-black to-black opacity-50"></div>
           <Trophy size={150} className="text-yellow-400 animate-bounce mb-8 drop-shadow-[0_0_30px_gold]" />
           <h2 className="text-[80px] md:text-[120px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 animate-pulse mb-4 font-mono leading-none">MISTRZ!</h2>
           <p className="text-3xl text-gray-400 mb-12">CAŁKOWITE XP: <span className="text-white">{xp}</span></p>
           <button onClick={() => window.location.reload()} className="bg-white text-black px-12 py-6 text-4xl font-bold border-4 border-gray-400 hover:bg-gray-200 active:scale-95 transition-all shadow-[0_0_20px_white]">
             RESTART SYSTEMU
           </button>
        </div>
      )}

      {/* START SCREEN */}
      {gameState === 'START' && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center">
           <div className="absolute inset-0 opacity-30" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #222 2px, #222 4px)' }}></div>
           
           <div className="relative z-10 max-w-2xl">
              <div className="flex justify-center mb-8">
                 <Mascot className="scale-150" />
              </div>
              <h1 className="text-7xl md:text-9xl font-bold text-white mb-2 leading-none drop-shadow-[4px_4px_0_#4f46e5]">ATOMOWY<br/><span className="text-indigo-500">GLITCH</span></h1>
              <p className="text-2xl text-gray-400 mb-12 font-mono tracking-widest">LABORATORIUM DOKTORA PROTONSA</p>
              
              <button 
                onClick={() => { setGameState('PLAYING'); sounds.startBGM(); speak("Witaj w symulacji. Zbieraj dane. Unikaj błędów."); }} 
                className="group relative inline-flex items-center justify-center px-8 py-6 text-4xl font-bold text-white transition-all duration-200 bg-indigo-600 font-mono focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-500 active:scale-95 border-4 border-white shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]"
              >
                <Play className="mr-4 w-10 h-10" fill="currentColor" /> ROZPOCZNIJ
              </button>
           </div>
        </div>
      )}

      <style>{`
        @keyframes shake { 0%, 100% { transform: translate(0, 0); } 10%, 30%, 50%, 70%, 90% { transform: translate(-5px, 5px); } 20%, 40%, 60%, 80% { transform: translate(5px, -5px); } }
        .animate-shake { animation: shake 0.2s both; }
        @keyframes pop { 0% { transform: scale(0.5) translate(-50%, 0); opacity: 0; } 100% { transform: scale(1) translate(-50%, 0); opacity: 1; } }
        .animate-pop { animation: pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>
    </div>
  );
};

export default App;