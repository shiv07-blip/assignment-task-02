import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from './constants';

export function saveToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}
export function getToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}
export function clearToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}
export function saveUser(user: unknown) {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}
export function getUser<T = any>(): T | null {
  const raw = localStorage.getItem(AUTH_USER_KEY);
  return raw ? (JSON.parse(raw) as T) : null;
}
export function clearUser() {
  localStorage.removeItem(AUTH_USER_KEY);
}