import { beforeEach, expect, test, vi } from 'vitest';
import { fetchPois, loginUser } from '../src/api';
import { FLOORS } from '../src/config';
import { useAppStore } from '../src/store';

// No real API calls
vi.mock('../src/api', () => ({ fetchPois: vi.fn(), loginUser: vi.fn(), registerUser: vi.fn(), setAuthToken: vi.fn() }));

const store = () => useAppStore.getState();
beforeEach(() => useAppStore.setState(useAppStore.getInitialState()));

test('a visitor starts as a guest in walk mode', () => {
  expect(store().user).toBeNull();
  expect(store().mode).toBe('walk');
});

test('log in keeps the user, log out goes back to guest', async () => {
  loginUser.mockResolvedValue({ token: 'abc', user: { name: 'Sara', role: 'user' } });
  await store().login('sara@example.com', 'password123');
  expect(store().user).toEqual({ name: 'Sara', role: 'user', token: 'abc' });
  store().logout();
  expect(store().user).toBeNull();
});

test('changing the floor starts a fresh visit', () => {
  useAppStore.setState({ mode: 'overview', selectedPoiId: '1' });
  store().setFloor(FLOORS[1].id);
  expect(store()).toMatchObject({ floor: FLOORS[1], mode: 'walk', selectedPoiId: null });
});

test('loads the places, and shows an error when the API is down', async () => {
  fetchPois.mockResolvedValueOnce([{ _id: '1' }]);
  await store().loadPois(FLOORS[0].id);
  expect(store()).toMatchObject({ poisStatus: 'ready', pois: [{ _id: '1' }] });

  vi.spyOn(console, 'error').mockImplementationOnce(() => {});
  fetchPois.mockRejectedValueOnce(new Error('down'));
  await store().loadPois(FLOORS[0].id);
  expect(store().poisStatus).toBe('error');
});
