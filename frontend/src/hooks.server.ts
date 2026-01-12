import type { Handle } from '@sveltejs/kit';
import { getCurrentUser } from '$lib/api/auth';

export const handle: Handle = async ({ event, resolve }) => {
  try {
    const user = await getCurrentUser(event);
    event.locals.user = user;
  } catch {
    event.locals.user = null;
  }

  if (!event.locals.user && event.url.pathname.startsWith('/dashboard')) {
    return Response.redirect(new URL('/login', event.url), 302);
  }

  return resolve(event);
};
