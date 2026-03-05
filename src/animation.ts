import chalk from 'chalk';
import { randomInt } from 'crypto';

const wheels = ['|', '/', '-', '\\'];
const dramaticMessages = [
  'The universe has spoken...',
  'Fate has chosen...',
  'The stars have aligned...',
  'Destiny awaits...',
  'The decision is made...',
  'Your fate is sealed...',
  'The answer is clear...',
];

export async function spinReveal(chosen: string, duration: number = 2000): Promise<void> {
  const startTime = Date.now();
  let index = 0;

  // Spinner phase
  while (Date.now() - startTime < duration) {
    process.stdout.write(`\r${chalk.yellow(wheels[index % wheels.length])} Spinning the wheel of fate...`);
    index++;
    await new Promise(resolve => setTimeout(resolve, 50));
  }

  // Clear spinner
  process.stdout.write('\r' + ' '.repeat(60) + '\r');

  // Dramatic pause
  await new Promise(resolve => setTimeout(resolve, 500));

  // Reveal
  const message = dramaticMessages[randomInt(0, dramaticMessages.length)];
  console.log(chalk.cyan(message));
  console.log();
  console.log(chalk.bgGreen.black.bold('  ' + chosen + '  '));
  console.log();
}

export async function quickReveal(chosen: string): Promise<void> {
  console.log(chalk.yellow('🎯 ') + chalk.bold(chosen));
}
