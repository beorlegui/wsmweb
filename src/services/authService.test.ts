import axios from 'axios';
import authService from './authService';

jest.mock('axios', () => ({ __esModule: true, default: { post: jest.fn() } }));

const post = axios.post as jest.Mock;

const crearToken = (datos: object) =>
  `e30.${Buffer.from(JSON.stringify(datos)).toString('base64url')}.firma`;

const dentroDe = (segundos: number) => Math.floor(Date.now() / 1000) + segundos;

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'error').mockImplementation(() => {});
  post.mockReset();
  authService.logout();
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

test('sin token no hay sesión', () => {
  expect(authService.isAuthenticated()).toBe(false);
  expect(authService.getUserRoles()).toEqual([]);
});

test('un token caducado no vale', () => {
  localStorage.setItem('access_token', crearToken({ exp: dentroDe(-10) }));

  expect(authService.isAuthenticated()).toBe(false);
});

test('un token mal formado no vale', () => {
  localStorage.setItem('access_token', 'no-es-un-token');

  expect(authService.isAuthenticated()).toBe(false);
  expect(authService.getCurrentUser()).toBeNull();
});

test('los roles salen del token', () => {
  localStorage.setItem('access_token', crearToken({ exp: dentroDe(600), roles: ['admin'] }));

  expect(authService.isAuthenticated()).toBe(true);
  expect(authService.hasRole('admin')).toBe(true);
  expect(authService.hasRole('user')).toBe(false);
});

test('al iniciar sesión se guardan los tokens y al salir se borran', async () => {
  const token = crearToken({ exp: dentroDe(600) });
  post.mockResolvedValue({ data: { access_token: token, refresh_token: 'r1', expires_in: 600 } });

  expect(await authService.login('ana', 'x')).toBe(true);
  expect(localStorage.getItem('access_token')).toBe(token);

  authService.logout();
  expect(localStorage.getItem('access_token')).toBeNull();
  expect(localStorage.getItem('refresh_token')).toBeNull();
});

test('si falla el inicio de sesión no se guarda nada', async () => {
  post.mockRejectedValue(new Error('401'));

  expect(await authService.login('ana', 'x')).toBe(false);
  expect(localStorage.getItem('access_token')).toBeNull();
});

test('si no se puede renovar el token se cierra la sesión', async () => {
  localStorage.setItem('access_token', crearToken({ exp: dentroDe(600) }));
  localStorage.setItem('refresh_token', 'r1');
  post.mockRejectedValue(new Error('400'));

  expect(await authService.refreshToken()).toBe(false);
  expect(authService.isAuthenticated()).toBe(false);
});
