const TOKEN = '8601921318:AAFZ1hMlK9x__wlmgTCl935zgZRQIpSd1Hs';

async function setup() {
  // Set bot description (what users see BEFORE pressing Start)
  const desc = `Международный центр повышения квалификации Altyn Gasyr.\nСтажировки в Турции, ОАЭ, Грузии, Азербайджане.\n\n🌍 6 направлений\n🏛 Ведущие университеты\n📜 Международные сертификаты\n\n✦ altyngasyr.com`;
  
  const r1 = await fetch(`https://api.telegram.org/bot${TOKEN}/setMyDescription`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description: desc }),
  });
  console.log('Description:', await r1.json());

  // Set bot "about" / short description
  const about = `✦ Altyn Gasyr — международные стажировки для педагогов Казахстана. Турция · ОАЭ · Грузия · Азербайджан | altyngasyr.com`;
  
  const r2 = await fetch(`https://api.telegram.org/bot${TOKEN}/setMyShortDescription`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ short_description: about }),
  });
  console.log('Short description:', await r2.json());

  console.log('\n✅ Bot profile updated!');
}

setup().catch(console.error);
