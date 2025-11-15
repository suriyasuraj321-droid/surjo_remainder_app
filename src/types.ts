export enum RepeatOption {
  NONE = 'None',
  DAILY = 'Daily',
  WEEKLY = 'Weekly',
  MONTHLY = 'Monthly',
}

export interface Reminder {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  repeat: RepeatOption;
  isCompleted: boolean;
}

export type FilterOption = 'Upcoming' | 'Completed';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}