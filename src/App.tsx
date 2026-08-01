/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { MatrixBackground, MatrixColorTheme } from './components/MatrixBackground';
import { TerminalLogViewer, LogEntry } from './components/TerminalLogViewer';
import { CyberRewardCard } from './components/CyberRewardCard';
import { soundManager } from './utils/sound';
import { Shield, Terminal, Zap, Radio, Lock, Globe, Users } from 'lucide-react';
import {
  subscribeToGlobalStats,
  subscribeToGlobalLogs,
  initializeGlobalStatsIfNeeded,
  GlobalStats,
} from './utils/firebaseService';

export default function App() {
  const [themeColor, setThemeColor] = useState<'emerald' | 'cyan'>('emerald');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isScanning, setIsScanning] = useState<boolean>(true);
  const [securityScore, setSecurityScore] = useState<number>(99);
  const [scanlinesEnabled, setScanlinesEnabled] = useState<boolean>(true);
  const [globalStats, setGlobalStats] = useState<GlobalStats>({
    totalUnlocks: 1248,
    activeTerminals: 42,
  });

  const addLog = useCallback((message: string, level: LogEntry['level'] = 'INFO') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0').slice(0, 2);
    const newLog: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      time: timeStr,
      level,
      message,
    };
    setLogs((prev) => [...prev.slice(-35), newLog]);
  }, []);

  // Connect to live Firebase public stats & stream
  useEffect(() => {
    initializeGlobalStatsIfNeeded();

    const unsubscribeStats = subscribeToGlobalStats((newStats) => {
      setGlobalStats(newStats);
    });

    const unsubscribeLogs = subscribeToGlobalLogs((remoteLogs) => {
      if (remoteLogs.length > 0) {
        const mapped: LogEntry[] = remoteLogs.map((item) => ({
          id: item.id || Math.random().toString(36).substring(2, 9),
          time: item.timestamp,
          level: item.level,
          message: `[${item.tokenCode}] ${item.message}`,
        }));
        setLogs((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const newUnique = mapped.filter((m) => !existingIds.has(m.id));
          if (newUnique.length === 0) return prev;
          return [...prev, ...newUnique].slice(-40);
        });
      }
    });

    return () => {
      unsubscribeStats();
      unsubscribeLogs();
    };
  }, []);

  // Initial terminal boot sequence
  useEffect(() => {
    const bootSequence = [
      { delay: 300, msg: 'SYS_BOOT: Initializing Cyber Reward Security Kernel v4.2...', level: 'INFO' as const },
      { delay: 800, msg: 'CRYPTO: RSA-4096 signature verification active.', level: 'SECURE' as const },
      { delay: 1400, msg: 'HANDSHAKE: Establishing encrypted tunnel with promotional server...', level: 'INFO' as const },
      { delay: 2000, msg: 'SSL_VERIFIED: Certificate thumbprint match for #2543633', level: 'SECURE' as const },
      { delay: 2600, msg: 'GATEWAY_READY: Exclusive reward token allocated and unlocked.', level: 'SUCCESS' as const },
    ];

    const timers: NodeJS.Timeout[] = [];

    bootSequence.forEach((item) => {
      const t = setTimeout(() => {
        addLog(item.msg, item.level);
        if (item.level === 'SUCCESS') {
          setIsScanning(false);
          soundManager.playAccessGranted();
        } else {
          soundManager.playKeyClick();
        }
      }, item.delay);
      timers.push(t);
    });

    // Periodic simulation log entries to make terminal feel alive
    const autoLogTimer = setInterval(() => {
      const sampleLogs = [
        { msg: 'PING: Promotional offer server response 14ms (OPTIMAL)', level: 'INFO' as const },
        { msg: 'SECURITY: Anti-bot heuristic passed. User browser verified.', level: 'SECURE' as const },
        { msg: 'SYNC: Reward slot #2543633 reserved for active session.', level: 'SUCCESS' as const },
        { msg: 'CHECK: SSL handshake renewed over TLS 1.3 protocol.', level: 'INFO' as const },
      ];
      const randomLog = sampleLogs[Math.floor(Math.random() * sampleLogs.length)];
      addLog(randomLog.msg, randomLog.level);
    }, 9000);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(autoLogTimer);
    };
  }, [addLog]);

  const toggleMute = () => {
    const newMuteState = soundManager.toggleMute();
    setIsMuted(newMuteState);
    addLog(`AUDIO_SYSTEM: Sound effects ${newMuteState ? 'MUTED' : 'ENABLED'}`, 'INFO');
  };

  const toggleTheme = () => {
    const newTheme = themeColor === 'emerald' ? 'cyan' : 'emerald';
    setThemeColor(newTheme);
    addLog(`HUD_THEME: Switched color palette to ${newTheme.toUpperCase()} MATRIX`, 'INFO');
  };

  const handleClearLogs = () => {
    setLogs([]);
    addLog('TERMINAL_CLEAR: Log buffer reset by user.', 'INFO');
  };

  const matrixTheme: MatrixColorTheme = themeColor;

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-emerald-500 selection:text-black">
      {/* Interactive Matrix Code Rain Background */}
      <MatrixBackground theme={matrixTheme} speed={1.1} density={1.0} />

      {/* Optional CRT Scanline Overlay for hacker aesthetic */}
      {scanlinesEnabled && (
        <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden opacity-25">
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent animate-scanline" />
        </div>
      )}

      {/* Subtle glowing radial gradients in background */}
      <div className="fixed -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed -bottom-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Top Cyber HUD Header */}
      <header className="relative z-10 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 sm:px-8 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-cyber text-sm sm:text-base font-bold tracking-wider text-white uppercase flex items-center space-x-1.5">
                <span>CYBER // REWARD TERMINAL</span>
                <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </span>
              <p className="text-[10px] font-mono-code text-slate-400 tracking-wider">
                SECURE ACCESS PROTOCOL • TOKEN #2543633
              </p>
            </div>
          </div>

          {/* Quick Stats & Toggles */}
          <div className="flex items-center space-x-3 text-xs font-mono-code">
            {/* Real-time Global Unlocks Counter */}
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-900 border border-emerald-500/30 text-emerald-300">
              <Globe className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="hidden lg:inline">GLOBAL UNLOCKS:</span>
              <span className="font-bold text-white">{globalStats.totalUnlocks.toLocaleString()}</span>
            </div>

            {/* Real-time Active Terminals */}
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-900 border border-cyan-500/30 text-cyan-300">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">ACTIVE TERMINALS:</span>
              <span className="font-bold text-white">{globalStats.activeTerminals}</span>
            </div>

            <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>LIVE</span>
            </div>

            <button
              onClick={() => {
                soundManager.playKeyClick();
                setScanlinesEnabled(!scanlinesEnabled);
                addLog(`CRT_EFFECT: Scanline overlay ${!scanlinesEnabled ? 'ENABLED' : 'DISABLED'}`, 'INFO');
              }}
              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition text-[11px]"
              title="Toggle CRT Scanline Overlay"
            >
              CRT: {scanlinesEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col items-center justify-center gap-8">
        {/* Main Hacker Reward Card */}
        <CyberRewardCard
          onAddLog={addLog}
          isMuted={isMuted}
          onToggleMute={toggleMute}
          themeColor={themeColor}
          onThemeToggle={toggleTheme}
        />

        {/* Live Cyber System Logs Monitor */}
        <div className="w-full max-w-xl mx-auto">
          <TerminalLogViewer
            logs={logs}
            isScanning={isScanning}
            securityScore={securityScore}
            onClearLogs={handleClearLogs}
            themeColor={themeColor}
          />
        </div>
      </main>

      {/* Footer bar */}
      <footer className="relative z-10 w-full border-t border-slate-900 bg-slate-950/90 backdrop-blur-md py-3 px-4 sm:px-8 text-center text-xs font-mono-code text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            CYBER REWARD TERMINAL // PROTECTED BY QUANTUM-SAFE ENCRYPTION • FIREBASE REAL-TIME SYNC ACTIVE
          </span>
          <span className="text-[11px] text-slate-600">
            © {new Date().getFullYear()} REWARDS SECURE TUNNEL • GLOBAL STATS PUBLICLY CONNECTED
          </span>
        </div>
      </footer>
    </div>
  );
}
