import type { RequestEvent } from '@sveltejs/kit';

export async function getCurrentUser(event?: RequestEvent) {
  const fetchFn = event ? event.fetch : fetch;

  const res = await fetchFn('/auth/me', {
    credentials: 'include'
  });

  if (!res.ok) {
    throw new Error('Not authenticated');
  }

  return res.json();
}

export async function login(email: string, password: string) {
  const res = await fetch('/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) {
    throw new Error('Invalid credentials');
  }

  return res.json();
}

export async function logout() {
  return fetch('/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
}
