import { createClient } from '@supabase/supabase-js';
import { Reminder, RepeatOption } from '@/types';

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

type DbReminder = {
  id: string;
  title: string;
  description: string | null;
  date_time: string;
  repeat: RepeatOption;
  is_completed: boolean;
};

const toReminder = (r: DbReminder): Reminder => ({
  id: r.id,
  title: r.title,
  description: r.description || '',
  dateTime: r.date_time,
  repeat: r.repeat,
  isCompleted: r.is_completed,
});

export async function fetchReminders(): Promise<Reminder[]> {
  const { data, error } = await supabase
    .from('reminders')
    .select('*')
    .order('date_time', { ascending: true });
  if (error) throw error;
  return (data as DbReminder[]).map(toReminder);
}

export async function insertReminder(rem: Omit<Reminder, 'id' | 'isCompleted'>): Promise<Reminder> {
  const payload = {
    title: rem.title,
    description: rem.description,
    date_time: rem.dateTime,
    repeat: rem.repeat,
    is_completed: false,
  };
  const { data, error } = await supabase
    .from('reminders')
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return toReminder(data as DbReminder);
}

export async function updateReminder(rem: Reminder): Promise<Reminder> {
  const payload = {
    title: rem.title,
    description: rem.description,
    date_time: rem.dateTime,
    repeat: rem.repeat,
    is_completed: rem.isCompleted,
  };
  const { data, error } = await supabase
    .from('reminders')
    .update(payload)
    .eq('id', rem.id)
    .select()
    .single();
  if (error) throw error;
  return toReminder(data as DbReminder);
}

export async function deleteReminder(id: string): Promise<void> {
  const { error } = await supabase
    .from('reminders')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

export async function toggleComplete(id: string, next: boolean): Promise<void> {
  const { error } = await supabase
    .from('reminders')
    .update({ is_completed: next })
    .eq('id', id);
  if (error) throw error;
}