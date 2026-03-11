import type { User } from '../types';
import { mockUsers } from '../data/mockUsers';
import { apiGet } from './api';

export async function getUsers(): Promise<User[]> {
  return apiGet(mockUsers);
}

export async function getUserById(id: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find((u) => u.id === id);
}

export async function searchUsers(query: string): Promise<User[]> {
  const users = await getUsers();
  const lower = query.toLowerCase();
  return users.filter(
    (u) =>
      u.name.toLowerCase().includes(lower) ||
      u.email.toLowerCase().includes(lower) ||
      u.role.toLowerCase().includes(lower)
  );
}
