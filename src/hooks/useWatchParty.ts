import { useCallback, useEffect, useRef, useState } from 'react';

export type WatchPartyMode = 'idle' | 'host' | 'guest';

export interface WatchPartyController {
  mode: WatchPartyMode;
  roomCode: string | null;
  watcherCount: number;
  followHost: boolean;
  hostBeatIndex: number | null;
  isLoading: boolean;
  error: string | null;
  createRoom: (beatIndex: number) => Promise<boolean>;
  joinRoom: (rawCode: string) => Promise<boolean>;
  leaveRoom: () => Promise<void>;
  broadcastBeat: (beatIndex: number) => void;
  setFollowHost: (follow: boolean) => void;
  clearError: () => void;
}

interface RoomApiResponse {
  code: string;
  beatIndex: number;
  updatedAt: number;
  watcherCount: number;
  hostToken?: string;
  error?: string;
}

interface PersistedSession {
  mode: 'host' | 'guest';
  roomCode: string;
  hostToken?: string;
}

const CLIENT_ID_KEY = 'dps_watchparty_clientId';
const SESSION_KEY = 'dps_watchparty_session';
const GUEST_POLL_MS = 2000;
const HOST_HEARTBEAT_MS = 8000;

function getOrCreateClientId(): string {
  try {
    const existing = window.sessionStorage.getItem(CLIENT_ID_KEY);
    if (existing) return existing;
    const next = `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(CLIENT_ID_KEY, next);
    return next;
  } catch {
    return `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }
}

function saveSession(session: PersistedSession | null) {
  try {
    if (session) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing
  }
}

function loadSession(): PersistedSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSession;
    if (parsed && parsed.roomCode && (parsed.mode === 'host' || parsed.mode === 'guest')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function syncRoomParamInUrl(roomCode: string | null) {
  try {
    const url = new URL(window.location.href);
    if (roomCode) {
      url.searchParams.set('room', roomCode);
    } else {
      url.searchParams.delete('room');
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API errors
  }
}

async function parseJsonOrThrow(res: Response): Promise<RoomApiResponse> {
  const contentType = res.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Live rooms run on Vercel. Use the static beat link below when previewing locally.'
    );
  }
  const data = (await res.json()) as RoomApiResponse;
  if (!res.ok) {
    throw new Error(data.error || `Room request failed (${res.status})`);
  }
  return data;
}

interface UseWatchPartyOptions {
  currentBeatIndex: number;
  totalBeats: number;
  onRemoteBeatChange: (beatIndex: number) => void;
}

export function useWatchParty({
  currentBeatIndex,
  totalBeats,
  onRemoteBeatChange,
}: UseWatchPartyOptions): WatchPartyController {
  const clientIdRef = useRef<string>(getOrCreateClientId());
  const currentBeatRef = useRef<number>(currentBeatIndex);
  const onRemoteBeatRef = useRef(onRemoteBeatChange);
  const hostTokenRef = useRef<string | null>(null);

  currentBeatRef.current = currentBeatIndex;
  onRemoteBeatRef.current = onRemoteBeatChange;

  const [mode, setMode] = useState<WatchPartyMode>('idle');
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [watcherCount, setWatcherCount] = useState<number>(1);
  const [followHost, setFollowHostState] = useState<boolean>(true);
  const [hostBeatIndex, setHostBeatIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const followHostRef = useRef<boolean>(followHost);
  followHostRef.current = followHost;

  const clampBeat = useCallback(
    (idx: number) => Math.max(0, Math.min(totalBeats - 1, Math.floor(idx))),
    [totalBeats]
  );

  const createRoom = useCallback(
    async (beatIndex: number): Promise<boolean> => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/room', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'create',
            beatIndex: clampBeat(beatIndex),
            clientId: clientIdRef.current,
          }),
        });
        const data = await parseJsonOrThrow(res);
        hostTokenRef.current = data.hostToken ?? null;
        setMode('host');
        setRoomCode(data.code);
        setWatcherCount(data.watcherCount);
        setHostBeatIndex(data.beatIndex);
        setFollowHostState(true);
        saveSession({ mode: 'host', roomCode: data.code, hostToken: data.hostToken });
        syncRoomParamInUrl(data.code);
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not start live room');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [clampBeat]
  );

  const joinRoom = useCallback(
    async (rawCode: string): Promise<boolean> => {
      const normalized = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      if (normalized.length < 3) {
        setError('Enter a valid 4-letter room code.');
        return false;
      }
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/room?code=${encodeURIComponent(normalized)}&clientId=${encodeURIComponent(
            clientIdRef.current
          )}`,
          { cache: 'no-store' }
        );
        const data = await parseJsonOrThrow(res);
        const remoteBeat = clampBeat(data.beatIndex);
        hostTokenRef.current = null;
        setMode('guest');
        setRoomCode(data.code);
        setWatcherCount(data.watcherCount);
        setHostBeatIndex(remoteBeat);
        setFollowHostState(true);
        saveSession({ mode: 'guest', roomCode: data.code });
        syncRoomParamInUrl(data.code);
        if (remoteBeat !== currentBeatRef.current) {
          onRemoteBeatRef.current(remoteBeat);
        }
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not join live room');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [clampBeat]
  );

  const leaveRoom = useCallback(async () => {
    const activeCode = roomCode;
    setMode('idle');
    setRoomCode(null);
    setWatcherCount(1);
    setHostBeatIndex(null);
    setError(null);
    hostTokenRef.current = null;
    saveSession(null);
    syncRoomParamInUrl(null);

    if (activeCode) {
      try {
        await fetch('/api/room', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'leave',
            code: activeCode,
            clientId: clientIdRef.current,
          }),
        });
      } catch {
        // Best-effort cleanup
      }
    }
  }, [roomCode]);

  const broadcastBeat = useCallback(
    (beatIndex: number) => {
      if (mode !== 'host' || !roomCode || !hostTokenRef.current) return;
      const clamped = clampBeat(beatIndex);
      setHostBeatIndex(clamped);

      void fetch('/api/room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          code: roomCode,
          hostToken: hostTokenRef.current,
          clientId: clientIdRef.current,
          beatIndex: clamped,
        }),
      })
        .then((res) => parseJsonOrThrow(res))
        .then((data) => {
          setWatcherCount(data.watcherCount);
        })
        .catch(() => {
          // Next heartbeat will retry
        });
    },
    [clampBeat, mode, roomCode]
  );

  const setFollowHost = useCallback((follow: boolean) => {
    setFollowHostState(follow);
    if (follow && hostBeatIndex !== null && hostBeatIndex !== currentBeatRef.current) {
      onRemoteBeatRef.current(hostBeatIndex);
    }
  }, [hostBeatIndex]);

  const clearError = useCallback(() => setError(null), []);

  // Rehydrate an existing host/guest session on page refresh (if no explicit ?room override)
  useEffect(() => {
    const saved = loadSession();
    if (!saved) return;

    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get('room')?.trim().toUpperCase();
    if (urlRoom && urlRoom !== saved.roomCode) {
      // URL explicitly asks for a different room; App.tsx will call joinRoom(urlRoom)
      return;
    }

    if (saved.mode === 'host' && saved.hostToken) {
      hostTokenRef.current = saved.hostToken;
      setMode('host');
      setRoomCode(saved.roomCode);
      setHostBeatIndex(currentBeatRef.current);
      syncRoomParamInUrl(saved.roomCode);
    } else if (saved.mode === 'guest') {
      void joinRoom(saved.roomCode);
    }
  }, [joinRoom]);

  // Smart polling for guests (2s while tab is visible)
  useEffect(() => {
    if (mode !== 'guest' || !roomCode) return;

    let cancelled = false;

    const pollOnce = async () => {
      if (cancelled || document.visibilityState !== 'visible') return;
      try {
        const res = await fetch(
          `/api/room?code=${encodeURIComponent(roomCode)}&clientId=${encodeURIComponent(
            clientIdRef.current
          )}`,
          { cache: 'no-store' }
        );
        if (res.status === 404) {
          if (!cancelled) {
            setMode('idle');
            setRoomCode(null);
            setHostBeatIndex(null);
            setError('Watch-party room expired.');
            saveSession(null);
            syncRoomParamInUrl(null);
          }
          return;
        }
        const data = await parseJsonOrThrow(res);
        if (cancelled) return;
        const remoteBeat = clampBeat(data.beatIndex);
        setWatcherCount(data.watcherCount);
        setHostBeatIndex(remoteBeat);
        if (followHostRef.current && remoteBeat !== currentBeatRef.current) {
          onRemoteBeatRef.current(remoteBeat);
        }
      } catch {
        // Silent retry on transient network hiccup
      }
    };

    const intervalId = window.setInterval(pollOnce, GUEST_POLL_MS);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void pollOnce();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [clampBeat, mode, roomCode]);

  // Lightweight heartbeat for host (8s while visible) to keep watcherCount fresh
  useEffect(() => {
    if (mode !== 'host' || !roomCode || !hostTokenRef.current) return;

    let cancelled = false;

    const beatHeartbeat = async () => {
      if (cancelled || document.visibilityState !== 'visible' || !hostTokenRef.current) return;
      try {
        const res = await fetch('/api/room', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'update',
            code: roomCode,
            hostToken: hostTokenRef.current,
            clientId: clientIdRef.current,
            beatIndex: currentBeatRef.current,
          }),
        });
        const data = await parseJsonOrThrow(res);
        if (!cancelled) {
          setWatcherCount(data.watcherCount);
        }
      } catch {
        // Silent retry on next heartbeat
      }
    };

    const intervalId = window.setInterval(beatHeartbeat, HOST_HEARTBEAT_MS);
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [mode, roomCode]);

  return {
    mode,
    roomCode,
    watcherCount,
    followHost,
    hostBeatIndex,
    isLoading,
    error,
    createRoom,
    joinRoom,
    leaveRoom,
    broadcastBeat,
    setFollowHost,
    clearError,
  };
}
