import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, Zap, Award, ArrowRight, Volume2, VolumeX, Eye, Terminal, RefreshCw } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { broadcastGlobalCyberLog, incrementGlobalUnlocks } from '../utils/firebaseService';

interface CyberRewardCardProps {
  onAddLog: (message: string, level?: 'INFO' | 'SECURE' | 'WARN' | 'SUCCESS') => void;
  isMuted: boolean;
  onToggleMute: () => void;
  themeColor: 'emerald' | 'cyan';
  onThemeToggle: () => void;
}

const featuresList = [
  {
    id: 1,
    title: 'Fast & Secure Protocol',
    subtitle: 'AES-256 encrypted promotional tunnel',
    verified: true,
    code: 'SEC_OK_01',
  },
  {
    id: 2,
    title: 'Easy Process Verification',
    subtitle: 'Zero-latency automated handshake',
    verified: true,
    code: 'SYNC_OK_02',
  },
  {
    id: 3,
    title: 'Instant Access Gateway',
    subtitle: 'Direct allocation of available reward slots',
    verified: true,
    code: 'GATE_OPEN',
  },
  {
    id: 4,
    title: 'Trusted Promotional Offer',
    subtitle: 'Verified reward token signature #2543633',
    verified: true,
    code: 'AUTH_TRUE',
  },
];

export const CyberRewardCard: React.FC<CyberRewardCardProps> = ({
  onAddLog,
  isMuted,
  onToggleMute,
  themeColor,
  onThemeToggle,
}) => {
  const [activeTab, setActiveTab] = useState<'reward' | 'security'>('reward');
  const [scanProgress, setScanProgress] = useState<number>(100);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [glitchTitle, setGlitchTitle] = useState<string>('Unlock Premium Rewards');
  const [tokenCode, setTokenCode] = useState<string>('ALPHA-9942-RW');

  const accentColor = themeColor === 'cyan' ? 'cyan' : 'emerald';

  const triggerSecurityScan = () => {
    soundManager.playScanHum();
    setIsScanning(true);
    setScanProgress(0);
    onAddLog('Initiating cryptographic offer validation scan...', 'INFO');
    broadcastGlobalCyberLog('Diagnostic security scan initiated from terminal', 'INFO', tokenCode);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setScanProgress(progress);
      if (progress === 40) {
        onAddLog('Verifying host SSL certificates & anti-tamper hashes...', 'SECURE');
      } else if (progress === 80) {
        onAddLog('Promotional reward slot #2543633 confirmed active.', 'SUCCESS');
      } else if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        soundManager.playAccessGranted();
        onAddLog('SYSTEM SCAN COMPLETE: All reward gateways verified & ready.', 'SUCCESS');
        broadcastGlobalCyberLog('SYSTEM SCAN COMPLETE: Cryptographic reward tunnel verified', 'SUCCESS', tokenCode);
      }
    }, 180);
  };

  const handleCTAHover = () => {
    soundManager.playKeyClick();
  };

  const handleCTAClick = () => {
    soundManager.playAccessGranted();
    onAddLog('Redirecting to verified reward promotional offer...', 'SUCCESS');
    incrementGlobalUnlocks();
    broadcastGlobalCyberLog('EXCLUSIVE REWARD UNLOCKED: Redirecting via secure tunnel', 'SUCCESS', tokenCode);
  };

  useEffect(() => {
    // Generate random hacker token identifier periodically
    const timer = setInterval(() => {
      const chars = 'ABCDEF0123456789';
      let result = 'SEC-';
      for (let i = 0; i < 4; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setTokenCode(`${result}-RWD`);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-xl mx-auto z-10">
      {/* Decorative Outer Cyber Frame Corners */}
      <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-emerald-500/80 pointer-events-none" />
      <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-emerald-500/80 pointer-events-none" />
      <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-emerald-500/80 pointer-events-none" />
      <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-emerald-500/80 pointer-events-none" />

      {/* Main Glass Cyber Card */}
      <div
        className={`relative bg-slate-900/85 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl transition-all duration-300 ${
          accentColor === 'cyan' ? 'glow-cyan' : 'glow-emerald'
        }`}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono-code font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
              ⭐ EXCLUSIVE OFFER
            </span>
            <span className="hidden sm:inline text-[11px] font-mono-code text-slate-400">
              ID: [{tokenCode}]
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Theme color switcher */}
            <button
              onClick={() => {
                soundManager.playKeyClick();
                onThemeToggle();
              }}
              title="Toggle HUD Theme Accent"
              className="px-2.5 py-1 text-xs font-mono-code rounded bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700 flex items-center space-x-1 transition"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span className="uppercase">{themeColor}</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => {
                onToggleMute();
              }}
              title="Toggle Cyber Sound Effects"
              className={`p-1.5 rounded border transition ${
                isMuted
                  ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Title & Glitch Heading */}
        <div className="text-center mb-6">
          <h1
            className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 font-cyber uppercase hover-glitch transition-all duration-300 ${
              accentColor === 'cyan' ? 'text-glow-cyan' : 'text-glow-emerald'
            }`}
          >
            {glitchTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-sans-clean leading-relaxed max-w-md mx-auto">
            Complete the available promotional offer to continue and unlock your verified premium rewards.
          </p>
        </div>

        {/* Navigation Tabs (Reward vs Security Check) */}
        <div className="flex border-b border-slate-800 mb-6 font-mono-code text-xs">
          <button
            onClick={() => {
              soundManager.playKeyClick();
              setActiveTab('reward');
            }}
            className={`flex-1 py-2.5 font-bold uppercase transition flex items-center justify-center space-x-1.5 border-b-2 -mb-px ${
              activeTab === 'reward'
                ? accentColor === 'cyan'
                  ? 'border-cyan-400 text-cyan-300 bg-cyan-500/5'
                  : 'border-emerald-400 text-emerald-300 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>01 // Reward Features</span>
          </button>
          <button
            onClick={() => {
              soundManager.playKeyClick();
              setActiveTab('security');
            }}
            className={`flex-1 py-2.5 font-bold uppercase transition flex items-center justify-center space-x-1.5 border-b-2 -mb-px ${
              activeTab === 'security'
                ? accentColor === 'cyan'
                  ? 'border-cyan-400 text-cyan-300 bg-cyan-500/5'
                  : 'border-emerald-400 text-emerald-300 bg-emerald-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>02 // Security Verification</span>
          </button>
        </div>

        {/* Tab 1: Features Checklist */}
        {activeTab === 'reward' && (
          <div className="space-y-3 mb-8">
            {featuresList.map((feature, idx) => (
              <div
                key={feature.id}
                className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-800/50 hover:bg-slate-800/90 border border-slate-700/60 hover:border-emerald-500/50 transition duration-200"
              >
                <div className="flex items-center space-x-3.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      accentColor === 'cyan'
                        ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white font-sans-clean group-hover:text-emerald-300 transition">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono-code">{feature.subtitle}</p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-emerald-500/30">
                    [{feature.code}]
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Hacker Security Diagnostic */}
        {activeTab === 'security' && (
          <div className="mb-8 space-y-4">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 font-mono-code text-xs space-y-3">
              <div className="flex items-center justify-between text-slate-300">
                <span>SYSTEM SCAN STATUS</span>
                <span className={scanProgress === 100 ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                  {scanProgress === 100 ? '100% VERIFIED OPTIMAL' : `${scanProgress}% SCANNING...`}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    accentColor === 'cyan' ? 'bg-cyan-400' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${scanProgress}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>TLS 1.3 Encryption: OK</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Offer Token: SIGNED</span>
                </div>
              </div>
            </div>

            <button
              onClick={triggerSecurityScan}
              disabled={isScanning}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono-code text-xs flex items-center justify-center space-x-2 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'RUNNING CRYPTOGRAPHIC SCAN...' : 'RE-RUN SECURITY DIAGNOSTIC'}</span>
            </button>
          </div>
        )}

        {/* Primary Action Button (Preserved Original Target Offer URL) */}
        <div className="space-y-4">
          <a
            href="https://singingfiles.com/show.php?l=0&u=2543633&id=sabbir-hasan"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleCTAHover}
            onClick={handleCTAClick}
            className={`group relative block w-full py-4 px-6 rounded-xl font-cyber font-bold text-lg text-center text-white uppercase tracking-wider transition-all duration-300 shadow-xl ${
              accentColor === 'cyan'
                ? 'bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-500 hover:from-cyan-500 hover:to-teal-400 hover:shadow-cyan-500/40'
                : 'bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-500 hover:shadow-emerald-500/40'
            } hover:-translate-y-0.5 active:translate-y-0`}
          >
            {/* Shimmer Effect */}
            <span className="absolute inset-0 w-full h-full rounded-xl overflow-hidden pointer-events-none">
              <span className="absolute -left-full top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]" />
            </span>

            <span className="relative flex items-center justify-center space-x-2">
              <span>CONTINUE & UNLOCK REWARD</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          {/* Preserved Affiliate Disclosure from original HTML */}
          <div className="text-center">
            <p className="text-[11px] font-mono-code text-slate-400 px-4 leading-relaxed">
              <span className="text-slate-400 font-semibold">Affiliate Disclosure:</span> Clicking the button will take you to a third-party promotional offer. Participation is optional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
