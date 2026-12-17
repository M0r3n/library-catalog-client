import { request } from './client';
import { session } from './session';
export async function login(user: string, password: string) {
  const reply = await request<{ token: string }>('login', {method:'POST', body: JSON.stringify({user,password})}, false);
  session.set(reply.token);
}
export function logout() { session.clear(); location.hash='/login' }
