#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { chooseWeighted, parseOptions } from './decider';
import { spinReveal, quickReveal } from './animation';
import {
  getSet,
  saveSet,
  listSets,
  deleteSet,
  addHistory,
  clearHistory
} from './config';
import { displayHistory, showStats } from './history';

const program = new Command();

program
  .name('decide')
  .description('A terminal-based decision helper with weighted randomization')
  .version('1.0.0');

// Quick decision command
program
  .argument('[options...]', 'Options to choose from')
  .option('-q, --quick', 'Skip animation for quick result')
  .action(async (options: string[]) => {
    const opts = program.opts();
    const quick = opts.quick as boolean;

    if (options.length === 0) {
      console.log(chalk.yellow('Usage: decide <option1> <option2> <option3>...'));
      console.log(chalk.gray('Example: decide pizza sushi tacos'));
      console.log(chalk.gray('Weighted: decide pizza:2 sushi:1 tacos:1'));
      console.log();
      console.log(chalk.gray('Or use a saved set: decide lunch'));
      return;
    }

    try {
      const parsed = parseOptions(options);
      const chosen = chooseWeighted(parsed);

      // Log to history
      addHistory({
        timestamp: new Date(),
        set: 'custom',
        chosen,
        options: options
      });

      if (quick) {
        quickReveal(chosen);
      } else {
        await spinReveal(chosen);
      }
    } catch (error) {
      console.error(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

// Use saved set command
const useCmd = program
  .command('use <name>')
  .description('Use a saved decision set')
  .option('-q, --quick', 'Skip animation for quick result')
  .action(async (name: string) => {
    const opts = useCmd.opts();
    const quick = opts.quick as boolean;
    const set = getSet(name);

    if (!set) {
      console.error(chalk.red(`Decision set "${name}" not found`));
      console.log(chalk.gray('Use: decide ls to see available sets'));
      console.log(chalk.gray('Or: decide save <name> to create a new set'));
      process.exit(1);
    }

    try {
      const chosen = chooseWeighted(set.options);

      // Log to history
      addHistory({
        timestamp: new Date(),
        set: set.name,
        chosen,
        options: set.options.map(o => o.value)
      });

      if (quick) {
        quickReveal(chosen);
      } else {
        await spinReveal(chosen);
      }
    } catch (error) {
      console.error(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

// Save a new set
program
  .command('save <name>')
  .description('Save a new decision set')
  .argument('[options...]', 'Options for the set')
  .action(async (name: string, options: string[]) => {
    if (options.length === 0) {
      console.error(chalk.red('Please provide at least one option'));
      return;
    }

    try {
      const parsed = parseOptions(options);
      saveSet({
        name,
        options: parsed
      });

      console.log(chalk.green(`✓ Saved decision set "${name}" with ${options.length} options`));
      console.log(chalk.gray(`Options: ${options.join(', ')}`));
    } catch (error) {
      console.error(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

// Interactive save
program
  .command('add <name>')
  .description('Interactively create a decision set')
  .action(async (name: string) => {
    console.log(chalk.cyan(`Creating decision set "${name}"...\n`));

    const options: string[] = [];

    while (true) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: `Current options (${options.length}): ${options.join(', ') || 'none'}`,
          choices: [
            { name: 'Add option', value: 'add' },
            { name: 'Finish & save', value: 'finish' },
            { name: 'Cancel', value: 'cancel' }
          ]
        }
      ]);

      if (action === 'cancel') {
        console.log(chalk.yellow('Cancelled'));
        return;
      }

      if (action === 'finish') {
        if (options.length < 2) {
          console.log(chalk.yellow('Please add at least 2 options'));
          continue;
        }
        break;
      }

      const { option, weight } = await inquirer.prompt([
        {
          type: 'input',
          name: 'option',
          message: 'Enter option:',
          validate: (input: string) => input.trim().length > 0 || 'Option cannot be empty'
        },
        {
          type: 'number',
          name: 'weight',
          message: 'Enter weight (default: 1):',
          default: 1,
          validate: (input: number) => input > 0 || 'Weight must be positive'
        }
      ]);

      options.push(`${option}:${weight}`);
    }

    try {
      const parsed = parseOptions(options);
      saveSet({
        name,
        options: parsed
      });

      console.log(chalk.green(`\n✓ Saved decision set "${name}" with ${options.length} options`));
    } catch (error) {
      console.error(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

// List saved sets
program
  .command('ls')
  .description('List saved decision sets')
  .action(() => {
    const sets = listSets();

    if (sets.length === 0) {
      console.log(chalk.gray('No saved decision sets yet.'));
      console.log(chalk.gray('Use: decide save <name> <options...>'));
      return;
    }

    console.log(chalk.bold('📁 Saved Decision Sets:\n'));

    sets.forEach(set => {
      const options = set.options.map(o => {
        const weightStr = o.weight > 1 ? chalk.yellow(`(${o.weight}x)`) : '';
        return `${o.value}${weightStr}`;
      }).join(', ');

      console.log(chalk.bold(`  ${set.name}`));
      console.log(chalk.gray(`    ${options}`));
      console.log();
    });
  });

// Delete a set
program
  .command('rm <name>')
  .description('Delete a decision set')
  .action(async (name: string) => {
    const set = getSet(name);

    if (!set) {
      console.error(chalk.red(`Decision set "${name}" not found`));
      process.exit(1);
    }

    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: `Delete decision set "${name}"?`,
        default: false
      }
    ]);

    if (confirm) {
      deleteSet(name);
      console.log(chalk.green(`✓ Deleted "${name}"`));
    } else {
      console.log(chalk.yellow('Cancelled'));
    }
  });

// Show history
program
  .command('history [limit]')
  .description('Show decision history')
  .action((limit: string = '10') => {
    displayHistory(parseInt(limit) || 10);
  });

// Show stats
program
  .command('stats')
  .description('Show decision statistics')
  .action(() => {
    showStats();
  });

// Clear history
program
  .command('clear')
  .description('Clear decision history')
  .action(async () => {
    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Clear all decision history?',
        default: false
      }
    ]);

    if (confirm) {
      clearHistory();
      console.log(chalk.green('✓ History cleared'));
    } else {
      console.log(chalk.yellow('Cancelled'));
    }
  });

// Parse arguments
program.parse(process.argv);

// If no arguments, show help
if (process.argv.length <= 2) {
  program.help();
}
