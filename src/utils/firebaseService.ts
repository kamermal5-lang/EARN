import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface GlobalStats {
  totalUnlocks: number;
  activeTerminals: number;
}

export interface GlobalCyberLog {
  id?: string;
  timestamp: string;
  level: 'INFO' | 'SECURE' | 'WARN' | 'SUCCESS';
  message: string;
  tokenCode: string;
}

const STATS_DOC_REF = doc(db, 'stats', 'global');
const LOGS_COLLECTION_REF = collection(db, 'public_logs');

/**
 * Initialize global stats if they don't exist yet
 */
export async function initializeGlobalStatsIfNeeded(): Promise<void> {
  try {
    const snap = await getDoc(STATS_DOC_REF);
    if (!snap.exists()) {
      await setDoc(STATS_DOC_REF, {
        totalUnlocks: 1248, // Initial seeded cyber stats
        activeTerminals: 42,
        lastUpdated: new Date().toISOString(),
      });
    }
  } catch (err) {
    console.error('Error initializing global stats:', err);
  }
}

/**
 * Listen to live global stats
 */
export function subscribeToGlobalStats(callback: (stats: GlobalStats) => void): () => void {
  return onSnapshot(
    STATS_DOC_REF,
    (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        callback({
          totalUnlocks: data.totalUnlocks || 1248,
          activeTerminals: data.activeTerminals || 42,
        });
      } else {
        callback({
          totalUnlocks: 1248,
          activeTerminals: 42,
        });
      }
    },
    (error) => {
      console.warn('Stats snapshot error:', error);
    }
  );
}

/**
 * Increment global reward unlock counter
 */
export async function incrementGlobalUnlocks(): Promise<void> {
  try {
    const snap = await getDoc(STATS_DOC_REF);
    if (!snap.exists()) {
      await initializeGlobalStatsIfNeeded();
    }
    await updateDoc(STATS_DOC_REF, {
      totalUnlocks: increment(1),
      lastUpdated: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Failed to increment unlock count:', err);
  }
}

/**
 * Increment or decrement active terminal counter
 */
export async function updateActiveTerminals(delta: number): Promise<void> {
  try {
    const snap = await getDoc(STATS_DOC_REF);
    if (!snap.exists()) {
      await initializeGlobalStatsIfNeeded();
    }
    await updateDoc(STATS_DOC_REF, {
      activeTerminals: increment(delta),
      lastUpdated: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Failed to update active terminals:', err);
  }
}

/**
 * Broadcast a new cyber log to the public global feed
 */
export async function broadcastGlobalCyberLog(
  message: string,
  level: 'INFO' | 'SECURE' | 'WARN' | 'SUCCESS',
  tokenCode: string
): Promise<void> {
  try {
    const now = new Date();
    const timeStr =
      now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0').slice(0, 2);

    await addDoc(LOGS_COLLECTION_REF, {
      timestamp: timeStr,
      level,
      message,
      tokenCode,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.error('Failed to broadcast global log:', err);
  }
}

/**
 * Listen to the most recent global public logs across all terminals
 */
export function subscribeToGlobalLogs(callback: (logs: GlobalCyberLog[]) => void): () => void {
  const q = query(LOGS_COLLECTION_REF, orderBy('createdAt', 'desc'), limit(15));
  return onSnapshot(
    q,
    (snapshot) => {
      const logs: GlobalCyberLog[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        logs.push({
          id: docSnap.id,
          timestamp: data.timestamp || '00:00:00.00',
          level: (data.level as any) || 'INFO',
          message: data.message || '',
          tokenCode: data.tokenCode || 'ANON-TOKEN',
        });
      });
      // Return in chronological order (oldest -> newest for terminal display)
      callback(logs.reverse());
    },
    (error) => {
      console.warn('Global logs snapshot error:', error);
    }
  );
}
