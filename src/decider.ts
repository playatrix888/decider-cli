import { randomInt } from 'crypto';
import { WeightedOption } from './types';

export function chooseWeighted(options: WeightedOption[]): string {
  if (options.length === 0) {
    throw new Error('No options to choose from');
  }

  if (options.length === 1) {
    return options[0].value;
  }

  // Calculate total weight
  const totalWeight = options.reduce((sum, option) => sum + option.weight, 0);

  // Pick random value
  let random = randomInt(0, totalWeight);

  // Find the option that corresponds to the random value
  for (const option of options) {
    random -= option.weight;
    if (random <= 0) {
      return option.value;
    }
  }

  // Fallback (should never reach here)
  return options[0].value;
}

export function parseOptions(args: string[]): WeightedOption[] {
  if (args.length === 0) {
    throw new Error('No options provided');
  }

  return args.map(arg => {
    // Check if option has weight (e.g., "pizza:3" or "sushi:2.5")
    const match = arg.match(/^(.+):(\d+(?:\.\d+)?)$/);
    if (match) {
      return {
        value: match[1],
        weight: parseFloat(match[2])
      };
    }
    // Default weight of 1
    return {
      value: arg,
      weight: 1
    };
  });
}
