const alternatives = {
  antalya: [
    'https://images.unsplash.com/photo-1593352216840-1aee13f30f24?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1590076082450-3f5a3e9e44a6?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1624367896218-a0637b9b802d?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?w=1920&q=85&fit=crop',
  ],
  almaty: [
    'https://images.unsplash.com/photo-1577643816920-65b43ba99fba?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1580200131976-112bea9e35a7?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1540326362449-b7b7a6f9e2b3?w=1920&q=85&fit=crop',
    'https://images.unsplash.com/photo-1614531341773-3bff8b7cb3fc?w=1920&q=85&fit=crop',
  ],
};

async function test() {
  for (const [city, urls] of Object.entries(alternatives)) {
    console.log(`\n--- ${city.toUpperCase()} ---`);
    for (const url of urls) {
      try {
        const res = await fetch(url, { method: 'HEAD' });
        const size = res.headers.get('content-length');
        const id = url.split('photo-')[1]?.split('?')[0] || '?';
        console.log(`${res.status === 200 ? '✅' : '❌'} ${id} | ${res.status} | ${Math.round(Number(size)/1024)}KB`);
      } catch (e) {
        console.log(`❌ ERROR`);
      }
    }
  }
}
test();
