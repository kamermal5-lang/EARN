import React, { useEffect, useRef } from 'react';
import { Terminal, Shield, Cpu, Wifi, Activity } from 'lucide-react';
import { soundManager } from '../utils/sound';

export interface LogEntry {
  id: string;
  time: string;
  level: 'INFO' | 'SECURE' | 'WARN' | 'SUCCESS';
  message: string;
}

interface TerminalLogViewerProps {
  logs: LogEntry[];
  isScanning: boolean;
  securityScore: number;
  onClearLogs?: () => void;
  themeColor?: 'emerald' | 'cyan';
}

export const TerminalLogViewer: React.FC<TerminalLogViewerProps> = ({
  logs,
  isScanning,
  securityScore,
  onClearLogs,
  themeColor = 'emerald',
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getBadgeColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'SUCCESS':
        return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
      case 'SECURE':
        return 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10';
      case 'WARN':
        return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
      case 'INFO':
      default:
        return 'text-slate-300 border-slate-700 bg-slate-800/50';
    }
  };

  const accentColor = themeColor === 'cyan' ? 'cyan' : 'emerald';

  return (
    <div className="w-full bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <Terminal className={`w-4 h-4 ${accentColor === 'cyan' ? 'text-cyan-400' : 'text-emerald-400'}`} />
          <span className="text-xs font-mono-code uppercase tracking-wider text-slate-300 font-semibold">
            SYS_MONITOR // DECRYPTION_CONSOLE
          </span>
          {isScanning && (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          )}
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono-code text-slate-400">
          <div className="hidden sm:flex items-center space-x-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>RSA-4096</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400 font-bold">{securityScore}% SECURE</span>
          </div>
          {onClearLogs && (
            <button
              onClick={() => {
                soundManager.playKeyClick();
                onClearLogs();
              }}
              className="hover:text-slate-200 transition text-[10px] uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Logs Scroll Box */}
      <div
        ref={scrollRef}
        className="p-3.5 h-44 overflow-y-auto font-mono-code text-xs space-y-1.5 bg-black/60"
      >
        {logs.length === 0 ? (
          <div className="text-slate-500 italic py-4 text-center">
            [WAITING FOR SYSTEM HANDSHAKE...]
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex items-start space-x-2.5 py-0.5 border-b border-slate-900/60 transition-all duration-300"
            >
              <span className="text-slate-500 select-none shrink-0 font-light">
                [{log.time}]
              </span>
              <span
                className={`px-1.5 py-0.2 rounded border text-[10px] font-bold select-none uppercase shrink-0 ${getBadgeColor(
                  log.level
                )}`}
              >
                {log.level}
              </span>
              <span
                className={`flex-1 break-words ${
                  log.level === 'SUCCESS'
                    ? 'text-emerald-300 font-semibold'
                    : log.level === 'SECURE'
                    ? 'text-cyan-300'
                    : log.level === 'WARN'
                    ? 'text-amber-300'
                    : 'text-slate-300'
                }`}
              >
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Footer bar */}
      <div className="px-3.5 py-1.5 bg-slate-900/60 border-t border-slate-900 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
        <div className="flex items-center space-x-2">
          <Wifi className="w-3 h-3 text-emerald-400" />
          <span>LINK: ENCRYPTED TLS 1.3</span>
        </div>
        <div className="flex items-center space-x-2">
          <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span>PORT: 8443 (SECURE)</span>
        </div>
      </div>
    </div>
  );
};
