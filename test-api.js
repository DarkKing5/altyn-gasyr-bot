// Quick connectivity test
const TOKEN = '8601921318:AAFZ1hMlK9x__wlmgTCl935zgZRQIpSd1Hs';

console.log('Testing Telegram API...');
console.log('Token (first 20 chars):', TOKEN.substring(0, 20) + '...');

fetch(`https://api.telegram.org/bot${TOKEN}/getMe`)
  .then(r => r.json())
  .then(data => {
    console.log('✅ Connection OK!');
    console.log('Bot info:', JSON.stringify(data, null, 2));
  })
  .catch(err => {
    console.error('❌ Connection failed:', err.message);
  });
