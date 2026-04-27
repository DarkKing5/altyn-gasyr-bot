import { config } from './config';
import { startBot } from './bot';

/* ═══════════════════════════════════════════════ */
/*  ALTYN GASYR TELEGRAM BOT                       */
/*  Premium Concierge Assistant                    */
/* ═══════════════════════════════════════════════ */

console.log('');
console.log('╔══════════════════════════════════════╗');
console.log('║    ✦  ALTYN GASYR BOT  ✦             ║');
console.log('║    Premium Concierge Assistant        ║');
console.log('╚══════════════════════════════════════╝');
console.log('');

if (!config.botToken || config.botToken === 'YOUR_BOT_TOKEN_HERE') {
  console.error('❌ BOT_TOKEN is not set!');
  console.error('   Create a .env file with: BOT_TOKEN=your_token_here');
  process.exit(1);
}

const bot = startBot();

// Set bot commands menu
bot.setMyCommands([
  { command: 'start', description: '🏠 Главное меню / Main menu' },
  { command: 'menu', description: '📋 Меню / Menu' },
]);

console.log('✅ Bot is running!');
console.log('📡 Polling for updates...');
console.log('');
if (config.adminChatId) {
  console.log(`📨 Admin notifications → Chat ID: ${config.adminChatId}`);
} else {
  console.log('⚠️  ADMIN_CHAT_ID not set — application notifications disabled');
}
console.log('');
console.log('Press Ctrl+C to stop.');
