import Conf from 'conf';
import { DecisionSet, HistoryEntry } from './types';

const config = new Conf({
  projectName: 'decider-cli'
});

export const getSets = (): Record<string, DecisionSet> => {
  return config.get('sets', {}) as Record<string, DecisionSet>;
};

export const getSet = (name: string): DecisionSet | undefined => {
  const sets = getSets();
  return sets[name];
};

export const saveSet = (set: DecisionSet): void => {
  const sets = getSets();
  sets[set.name] = set;
  config.set('sets', sets);
};

export const deleteSet = (name: string): void => {
  const sets = getSets();
  delete sets[name];
  config.set('sets', sets);
};

export const listSets = (): DecisionSet[] => {
  const sets = getSets();
  return Object.values(sets);
};

export const addHistory = (entry: HistoryEntry): void => {
  const history = config.get('history', []) as any[];
  // Convert Date to string for storage
  const entryWithTimestamp: any = {
    ...entry,
    timestamp: entry.timestamp.toISOString()
  };
  history.unshift(entryWithTimestamp);
  // Keep only last 100 entries
  if (history.length > 100) {
    history.pop();
  }
  config.set('history', history);
};

export const getHistory = (): HistoryEntry[] => {
  const history = config.get('history', []) as HistoryEntry[];
  // Parse timestamps back to Date objects
  return history.map(entry => ({
    ...entry,
    timestamp: new Date(entry.timestamp as any)
  }));
};

export const clearHistory = (): void => {
  config.set('history', []);
};
