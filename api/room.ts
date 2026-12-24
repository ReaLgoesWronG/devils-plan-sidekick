import { getCache } from '@vercel/functions';

interface RoomState {
  code: string;
  hostToken: string;
  beatIndex: number;
  updatedAt: number;
  watchers: Record<string, number>;
}

const ROOM_TTL_SECONDS = 6 * 60 * 60; // 6 hours
const WATCHER_STALE_MS = 25_000;
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

function generateToken(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeCode(raw: string | null | undefined): string {
  return (raw ?? '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

function pruneWatchers(watchers: Record<string, number>, now: number): Record<string, number> {
  const active: Record<string, number> = {};
  for (const [id, lastSeen] of Object.entries(watchers)) {
    if (now - lastSeen <= WATCHER_STALE_MS) {
      active[id] = lastSeen;
    }
  }
  return active;
}

function publicRoomResponse(room: RoomState, includeHostToken = false) {
  return {
    code: room.code,
    beatIndex: room.beatIndex,
    updatedAt: room.updatedAt,
    watcherCount: Math.max(1, Object.keys(room.watchers).length),
    ...(includeHostToken ? { hostToken: room.hostToken } : {}),
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

const roomCache = getCache({ namespace: 'dps-watchparty' });

async function readRoom(code: string): Promise<RoomState | null> {
  const value = await roomCache.get(`room:${code}`);
  if (!value || typeof value !== 'object') return null;
  return value as RoomState;
}

async function writeRoom(room: RoomState): Promise<void> {
  await roomCache.set(`room:${room.code}`, room, {
    ttl: ROOM_TTL_SECONDS,
    tags: [`room:${room.code}`],
    name: `watchparty-room-${room.code}`,
  });
}

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const code = normalizeCode(url.searchParams.get('code'));
    const clientId = (url.searchParams.get('clientId') ?? '').slice(0, 48);

    if (!code) {
      return jsonResponse({ error: 'Missing room code' }, 400);
    }

    const room = await readRoom(code);
    if (!room) {
      return jsonResponse({ error: 'Room not found or expired' }, 404);
    }

    const now = Date.now();
    const watchers = pruneWatchers(room.watchers ?? {}, now);
    if (clientId) {
      watchers[clientId] = now;
    }

    const updated: RoomState = { ...room, watchers };
    await writeRoom(updated);

    return jsonResponse(publicRoomResponse(updated));
  } catch (err) {
    console.error('[api/room] GET failed:', err);
    return jsonResponse({ error: 'Failed to read watch-party room' }, 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as {
      action?: 'create' | 'update' | 'leave';
      code?: string;
      hostToken?: string;
      clientId?: string;
      beatIndex?: number;
    };

    const action = body.action ?? 'create';
    const clientId = (body.clientId ?? generateToken()).slice(0, 48);
    const now = Date.now();

    if (action === 'create') {
      const beatIndex = Math.max(0, Math.floor(Number(body.beatIndex ?? 0)));
      // Pick a fresh 4-letter code
      let code = generateRoomCode();
      for (let attempt = 0; attempt < 4; attempt++) {
        const existing = await readRoom(code);
        if (!existing) break;
        code = generateRoomCode();
      }

      const room: RoomState = {
        code,
        hostToken: generateToken(),
        beatIndex,
        updatedAt: now,
        watchers: { [clientId]: now },
      };
      await writeRoom(room);
      return jsonResponse(publicRoomResponse(room, true), 201);
    }

    const code = normalizeCode(body.code);
    if (!code) {
      return jsonResponse({ error: 'Missing room code' }, 400);
    }

    const room = await readRoom(code);
    if (!room) {
      return jsonResponse({ error: 'Room not found or expired' }, 404);
    }

    if (action === 'update') {
      if (!body.hostToken || body.hostToken !== room.hostToken) {
        return jsonResponse({ error: 'Only the room host can update the beat' }, 403);
      }

      const beatIndex =
        typeof body.beatIndex === 'number'
          ? Math.max(0, Math.floor(body.beatIndex))
          : room.beatIndex;

      const watchers = pruneWatchers(room.watchers ?? {}, now);
      watchers[clientId] = now;

      const updated: RoomState = {
        ...room,
        beatIndex,
        updatedAt: now,
        watchers,
      };
      await writeRoom(updated);
      return jsonResponse(publicRoomResponse(updated));
    }

    if (action === 'leave') {
      const watchers = pruneWatchers(room.watchers ?? {}, now);
      delete watchers[clientId];
      const updated: RoomState = { ...room, watchers };
      await writeRoom(updated);
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ error: 'Unsupported action' }, 400);
  } catch (err) {
    console.error('[api/room] POST failed:', err);
    return jsonResponse({ error: 'Failed to update watch-party room' }, 500);
  }
}
