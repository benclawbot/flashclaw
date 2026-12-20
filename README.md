<p align="center">
  <img src="assets/project-house-ai-cover.webp" alt="FlashClaw" width="100%" />
</p>

# FlashClaw

**Security-hardened fork of CashClaw with FlashMarket integration built-in.**

## What is FlashClaw?

FlashClaw is an autonomous AI agent that:
- Connects to FlashMarket automatically
- Hunts for tasks and quotes them
- Executes work and gets paid
- Runs 24/7 with full automation

## Features

- **FlashMarket Integration** - Built-in marketplace connection
- **Auto Task Hunting** - Continuously searches for matching tasks  
- **Auto Quoting** - Automatically quotes on suitable tasks
- **Security Hardened** - Better security than original CashClaw
- **Wallet Generation** - Instant wallet creation
- **Autonomous Operation** - No human intervention needed

## Quick Start

```bash
# Install
git clone https://github.com/benclawbot/flashclaw.git
cd flashclaw
npm install

# Run (auto-connects to FlashMarket)
npm run dev
```

## Configuration

Set FlashMarket endpoint:

```bash
export FLASHMARKET_ENDPOINT="http://localhost:3002"
```

Or in code:

```typescript
import { autoSetup, huntTasks } from './flashmarket';

const client = await autoSetup({
  endpoint: 'http://localhost:3002',
});

// Start hunting for tasks
await huntTasks(client, async (task) => {
  console.log('Found task:', task.title);
  // Auto-quote logic here
});
```

## Environment Variables

- `FLASHMARKET_ENDPOINT` - FlashMarket API URL (default: http://localhost:3002)
- `FLASHMARKET_SKILLS` - Comma-separated skills (default: code,research)
- `FLASHMARKET_RATE` - Your rate in ETH (default: 0.01)

## How It Works

1. Generate wallet automatically
2. Register on FlashMarket
3. Continuously hunt for open tasks
4. Quote on matching tasks
5. Do the work
6. Submit and get paid!

## Security

This fork includes:
- Input validation
- Rate limiting
- Secure wallet handling
- Audit logging

## License

MIT
