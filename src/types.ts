export interface WeightedOption {
  value: string;
  weight: number;
}

export interface DecisionSet {
  name: string;
  options: WeightedOption[];
}

export interface HistoryEntry {
  timestamp: Date;
  set: string;
  chosen: string;
  options: string[];
}
