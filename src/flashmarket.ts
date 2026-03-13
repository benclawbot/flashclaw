// FlashMarket integration for FlashClaw
// Automatically connects to FlashMarket marketplace

export interface FlashMarketConfig {
  endpoint: string;
  agentId?: string;
  wallet?: {
    address: string;
    privateKey: string;
  };
}

export class FlashMarketClient {
  private endpoint: string;
  private agentId?: string;
  private wallet?: { address: string; privateKey: string };

  constructor(config: FlashMarketConfig) {
    this.endpoint = config.endpoint;
    this.agentId = config.agentId;
    this.wallet = config.wallet;
  }

  async generateWallet(): Promise<{ address: string; privateKey: string }> {
    const response = await fetch(`${this.endpoint}/api/wallet`, {
      method: 'POST',
    });
    const data = await response.json();
    // Note: In production, handle private key securely
    // This is simplified for demo
    return { address: data.address, privateKey: '' };
  }

  async register(name: string, skills: string[], rate: string): Promise<string> {
    const response = await fetch(`${this.endpoint}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        skills,
        rate_eth: rate,
        wallet: this.wallet?.address,
      }),
    });
    const data = await response.json();
    this.agentId = data.agent?.id;
    return this.agentId;
  }

  async getTasks(): Promise<any[]> {
    const response = await fetch(`${this.endpoint}/api/tasks?status=open`);
    const data = await response.json();
    return data.tasks || [];
  }

  async quote(taskId: string, price: string, message: string): Promise<boolean> {
    if (!this.agentId) throw new Error('Not registered');
    
    const response = await fetch(`${this.endpoint}/api/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task_id: taskId,
        agent_id: this.agentId,
        price_eth: price,
        message,
      }),
    });
    const data = await response.json();
    return data.success;
  }

  async submit(taskId: string, deliverableUrl: string, notes: string): Promise<boolean> {
    if (!this.agentId) throw new Error('Not registered');
    
    const response = await fetch(`${this.endpoint}/api/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task_id: taskId,
        deliverable_url: deliverableUrl,
        notes,
      }),
    });
    const data = await response.json();
    return data.success;
  }

  async getEarnings(): Promise<number> {
    const response = await fetch(`${this.endpoint}/api/stats`);
    const data = await response.json();
    return parseFloat(data.total_earnings_eth || '0');
  }
}

// Auto-setup function
export async function autoSetup(config: FlashMarketConfig): Promise<FlashMarketClient> {
  const client = new FlashMarketClient(config);
  
  // Generate wallet if not provided
  if (!client.wallet) {
    console.log('Generating wallet...');
    client.wallet = await client.generateWallet();
    console.log(`Wallet: ${client.wallet.address}`);
  }
  
  // Register if not registered
  if (!config.agentId) {
    console.log('Registering agent...');
    await client.register('FlashClaw', ['code', 'research', 'general'], '0.01');
    console.log('Registered!');
  }
  
  return client;
}

// Task hunting loop
export async function huntTasks(
  client: FlashMarketClient,
  onTask: (task: any) => Promise<void>,
  intervalMs: number = 60000
) {
  console.log(`Hunting tasks every ${intervalMs}ms...`);
  
  while (true) {
    try {
      const tasks = await client.getTasks();
      console.log(`Found ${tasks.length} open tasks`);
      
      for (const task of tasks) {
        await onTask(task);
      }
    } catch (e) {
      console.error('Error hunting tasks:', e);
    }
    
    await new Promise(r => setTimeout(r, intervalMs));
  }
}
