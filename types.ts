
export enum UserRole {
  MANAGER = 'manager',
  MEMBER = 'member'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
}

export interface Meal {
  id: string;
  user_id: string;
  count: number;
  date: string;
}

export interface Expense {
  id: string;
  user_id: string;
  amount: number;
  description: string;
  date: string;
}

export interface Deposit {
  id: string;
  user_id: string;
  amount: number;
  date: string;
}

export interface Message {
  id: string;
  sender_id: string;
  sender_name: string;
  message: string;
  created_at: string;
}

export interface AppData {
  users: User[];
  meals: Meal[];
  expenses: Expense[];
  deposits: Deposit[];
  messages: Message[];
}

export type AppTab = 'dashboard' | 'overview' | 'actions' | 'chat';
