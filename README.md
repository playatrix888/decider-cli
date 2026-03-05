# 🎰 Decider CLI

A terminal-based decision helper that uses weighted randomization to pick from your options when you can't decide. Perfect for daily choices like what to eat, which project to work on, or which movie to watch.

## ✨ Features

- **Quick Decisions** — Instantly pick from options with animated reveal
- **Saved Decision Sets** — Create reusable lists like `lunch`, `movie`, `side-project`
- **Weighted Options** — Assign probabilities (e.g., healthy options 2x more likely)
- **Dramatic Spin Animation** — ASCII wheel spinner for suspenseful reveals
- **History Logging** — Track past decisions to spot patterns
- **Statistics** — See your most-chosen options and favorite sets

## 📦 Installation

### Global Installation (Recommended)

```bash
npm install -g decider-cli
```

### Local Installation

```bash
npm install decider-cli
npx decide --help
```

### From Source

```bash
git clone <repository-url>
cd decider-cli
npm install
npm run build
npm link  # or npm start
```

## 🚀 Usage

### Quick Decisions

Pass any number of options:

```bash
decide pizza sushi tacos
```

Output:
```
/ Spinning the wheel of fate...
- Spinning the wheel of fate...
\ Spinning the wheel of fate...
                                   
The universe has spoken...

  pizza
```

### Weighted Options

Add a `:weight` suffix to any option to control probability:

```bash
decide pizza:3 sushi:1 tacos:1
```

In this example, pizza is 3x more likely to be chosen than sushi or tacos.

### Quick Mode (No Animation)

For fast results without the spinner:

```bash
decide --quick pizza sushi tacos
```

Output:
```
🎯 pizza
```

### Saved Decision Sets

Save a set of options for reuse:

```bash
decide save lunch burger salad pasta
```

List your saved sets:

```bash
decide ls
```

Use a saved set:

```bash
decide use lunch
```

### Interactive Set Creation

Create a set interactively with prompts:

```bash
decide add movie
```

### Managing Sets

List all sets:

```bash
decide ls
```

Delete a set:

```bash
decide rm lunch
```

### History & Statistics

View recent decisions:

```bash
decide history
```

View last 5 decisions:

```bash
decide history 5
```

See statistics:

```bash
decide stats
```

Clear history:

```bash
decide clear
```

## 📝 Examples

### Daily Meal Decisions

```bash
# Quick lunch choice
decide burger salad sandwich

# Weighted by preference (pizza 2x more likely)
decide pizza:2 sushi:1 salad:1

# Save and reuse lunch options
decide save lunch taco burger salad
decide use lunch
```

### Project/Task Selection

```bash
# Pick which project to work on
decide save side-project website mobile-game cli-tool
decide use side-project
```

### Movie Night

```bash
# Weighted by mood
decide action:2 comedy:3 documentary:1 horror:1
```

### Decision Pattern Analysis

After using decider for a while, check your patterns:

```bash
decide stats
```

Output:
```
📊 Decision Statistics:

Total Decisions: 47

Most Chosen Options:
  1. pizza: 15 ████████████
  2. burger: 12 ████████
  3. sushi: 8 █████
  4. tacos: 6 ███
  5. salad: 6 ███

Most Used Sets:
  1. lunch: 25
  2. dinner: 12
  3. movie: 10
```

## 🎨 Dramatic Messages

The spinner randomly displays one of these dramatic messages:

- "The universe has spoken..."
- "Fate has chosen..."
- "The stars have aligned..."
- "Destiny awaits..."
- "The decision is made..."
- "Your fate is sealed..."
- "The answer is clear..."

## 💡 Tips

1. **Use weights strategically**: Make healthy options more likely by assigning them higher weights
2. **Save common sets**: Create sets for recurring decisions (lunch, movie, project)
3. **Check history**: Use `decide stats` to discover your actual preferences
4. **Quick mode**: Use `--quick` for rapid-fire decisions
5. **Share on social**: Screenshots of dramatic reveals make fun posts!

## 🔧 Configuration

Decider stores its data in your system's config directory:
- **Linux**: `~/.config/decider-cli/`
- **macOS**: `~/Library/Application Support/decider-cli/`
- **Windows**: `%APPDATA%\decider-cli\`

Configuration includes:
- Saved decision sets
- Decision history (last 100 entries)

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 🌟 Fun Fact

"The terminal decided my life today" — Decider users, 2025

---

Made with 🎲 by GAMBLEG
