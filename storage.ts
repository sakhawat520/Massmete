
import { AppData, UserRole } from './types';

const STORAGE_KEY = 'mess_mate_data_v1';

const INITIAL_DATA: AppData = {
  users: [
    { id: '1', name: 'Tanvir Ahmed', email: 'tanvir@mess.com', password: '123', role: UserRole.MANAGER, avatar: 'https://picsum.photos/seed/1/100/100' },
    { id: '2', name: 'Rakib Hossain', email: 'rakib@mess.com', password: '123', role: UserRole.MEMBER, avatar: 'https://picsum.photos/seed/2/100/100' },
    { id: '3', name: 'Sabbir Khan', email: 'sabbir@mess.com', password: '123', role: UserRole.MEMBER, avatar: 'https://picsum.photos/seed/3/100/100' },
    { id: '4', name: 'Zaman Ali', email: 'zaman@mess.com', password: '123', role: UserRole.MEMBER, avatar: 'https://picsum.photos/seed/4/100/100' },
  ],
  meals: [],
  expenses: [],
  deposits: [],
  messages: []
};

export const getStoredData = (): AppData => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : INITIAL_DATA;
};

export const saveStoredData = (data: AppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
