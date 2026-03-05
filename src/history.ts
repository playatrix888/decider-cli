import chalk from 'chalk';
import { getHistory } from './config';
import { HistoryEntry } from './types';

export function displayHistory(limit: number = 10): void {
  const history = getHistory().slice(0, limit);

  if (history.length === 0) {
    console.log(chalk.gray('No decision history yet. Make some choices!'));
    return;
  }

  console.log(chalk.bold('📜 Recent Decisions:\n'));

  history.forEach((entry, i) => {
    const time = formatDate(entry.timestamp);
    const optionsStr = entry.options.length > 3
      ? `${entry.options.slice(0, 3).join(', ')} +${entry.options.length - 3} more`
      : entry.options.join(', ');

    console.log(`${chalk.gray(`${i + 1}. ${time}`)}`);
    console.log(`   ${chalk.cyan(entry.set)}: ${chalk.bold(entry.chosen)}`);
    console.log(`   ${chalk.gray(`Options: ${optionsStr}`)}`);
    console.log();
  });
}

export function showStats(): void {
  const history = getHistory();

  if (history.length === 0) {
    console.log(chalk.gray('No data for statistics yet.'));
    return;
  }

  // Count frequency of choices
  const choiceCounts: Record<string, number> = {};
  const setCounts: Record<string, number> = {};

  history.forEach(entry => {
    choiceCounts[entry.chosen] = (choiceCounts[entry.chosen] || 0) + 1;
    setCounts[entry.set] = (setCounts[entry.set] || 0) + 1;
  });

  console.log(chalk.bold('📊 Decision Statistics:\n'));
  console.log(chalk.bold(`Total Decisions: ${history.length}\n`));

  console.log(chalk.bold('Most Chosen Options:'));
  const sortedChoices = Object.entries(choiceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  sortedChoices.forEach(([option, count], i) => {
    const bar = '█'.repeat(Math.min(count, 20));
    console.log(`  ${i + 1}. ${chalk.bold(option)}: ${chalk.yellow(count)} ${bar}`);
  });

  console.log();
  console.log(chalk.bold('Most Used Sets:'));
  const sortedSets = Object.entries(setCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  sortedSets.forEach(([set, count], i) => {
    console.log(`  ${i + 1}. ${chalk.bold(set)}: ${chalk.yellow(count)}`);
  });
}

function formatDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
}
