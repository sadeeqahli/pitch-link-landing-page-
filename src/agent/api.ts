import { session } from './session';

export const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');

/** An API error with the server's message and any detail it sent back. */
export class ApiError extends Error {
  constructor(public status: number, message: string, public body: any = null) {
    super(message);
  }
}

const parse = async (res: Response) => {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
};

const raw = async (method: string, path: string, body?: unknown, token?: string) => {
  const isForm = body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        ...(isForm || body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "Can't reach PitchLink right now. Check your connection and try again.");
  }
  return { res, json: await parse(res) };
};

// Parallel requests that all hit an expired token share one refresh: the backend
// rotates refresh tokens, so a second refresh with the old one would sign us out.
let refreshing: Promise<boolean> | null = null;
const refresh = () => {
  if (!refreshing) {
    refreshing = (async () => {
      const s = session.get();
      if (!s) return false;
      const { res, json } = await raw('POST', '/agent/auth/refresh', { refreshToken: s.refreshToken });
      if (res.ok && json?.responseBody?.accessToken) {
        session.updateTokens(json.responseBody.accessToken, json.responseBody.refreshToken);
        return true;
      }
      session.end(res.status === 403 ? json?.responseMessage : 'Your session has ended. Please sign in again.');
      return false;
    })().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
};

/** Call the API; returns responseBody. Signed-in calls refresh the token once on 401. */
export const api = async <T = any>(method: string, path: string, body?: unknown, opts: { auth?: boolean } = {}): Promise<T> => {
  const auth = opts.auth ?? true;
  let { res, json } = await raw(method, path, body, auth ? session.get()?.accessToken : undefined);

  if (auth && res.status === 401 && session.get()) {
    if (await refresh()) ({ res, json } = await raw(method, path, body, session.get()?.accessToken));
  }
  // Suspended while signed in: the backend refuses every request from now on.
  if (auth && res.status === 403 && /agent account/i.test(json?.responseMessage ?? '')) {
    session.end(json.responseMessage);
  }
  if (!res.ok || json?.responseSuccessful === false) {
    throw new ApiError(res.status, json?.responseMessage || 'Something went wrong. Please try again.', json?.responseBody);
  }
  return json?.responseBody as T;
};

export const errorText = (err: unknown) => (err instanceof Error ? err.message : 'Something went wrong. Please try again.');
