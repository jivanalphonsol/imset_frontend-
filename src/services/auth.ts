// Client for the IMSET API: api/Auth/Login. The JWT is kept in sessionStorage for the tab.
const base = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:5080').replace(/\/+$/, '');
console.log('IMSET API BASE URL:', base);

export interface LoginResult {
  ok: boolean;
  message: string;
  userFullName?: string;
}

export async function login(username: string, password: string): Promise<LoginResult> {
  try {
    const res = await fetch(`${base}/api/Auth/Login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    let data: { success?: boolean; message?: string; token?: string; userFullName?: string; userName?: string } = {};
    try {
      data = await res.json();
    } catch {
      /* non-JSON body */
    }
    if (res.ok && data.success && data.token) {
      try {
        sessionStorage.setItem('imset_token', data.token);
        sessionStorage.setItem('imset_user', data.userFullName || data.userName || username);
      } catch {
        /* storage unavailable */
      }
      return { ok: true, message: 'Login successful.', userFullName: data.userFullName || data.userName };
    }
    return { ok: false, message: data.message || 'Invalid username or password.' };
  } catch {
    return { ok: false, message: 'Could not reach the server. Please try again later.' };
  }
}
