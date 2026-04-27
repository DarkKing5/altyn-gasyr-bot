const fs = require('fs');
const path = require('path');

const galleryDir = 'c:\\it_projects\\altyn-gasyr\\public\\images\\gallery';
const almatyDir = 'c:\\it_projects\\altyn-gasyr\\public\\images\\real\\almaty';

async function dl(url, filepath, label) {
  try {
    const res = await fetch(url);
    if (!res.ok) { console.log(`  ❌ ${label} — ${res.status}`); return false; }
    const buf = await res.arrayBuffer();
    fs.writeFileSync(filepath, Buffer.from(buf));
    console.log(`  ✅ ${label} (${Math.round(buf.byteLength/1024)}KB)`);
    return true;
  } catch(e) { console.log(`  ❌ ${label} — ERROR`); return false; }
}

async function main() {
  console.log('═══ DOWNLOADING BEAUTIFUL UNIQUE IMAGES ═══\n');

  // ANTALYA (Turkish coastal aesthetics, old town, mediterranean)
  console.log('🌊 ANTALYA gallery');
  await dl('https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'antalya-1.jpg'), 'antalya-1 (Mediterranean coastline)');
  await dl('https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'antalya-2.jpg'), 'antalya-2 (Kaleiçi old town arch)');
  await dl('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'antalya-3.jpg'), 'antalya-3 (Luxury resort view)');

  // TBILISI (Old town charm, architecture, unique distinct views)
  console.log('\n🏛️ TBILISI gallery');
  await dl('https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'tbilisi-1.jpg'), 'tbilisi-1 (European old town vibes)');
  await dl('https://images.unsplash.com/photo-1583946099379-f9c8e899a2d3?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'tbilisi-2.jpg'), 'tbilisi-2 (Tbilisi mountain view)');
  await dl('https://images.unsplash.com/photo-1565551999748-dd0269ef6439?w=1200&q=85&fit=crop', 
    path.join(galleryDir, 'tbilisi-3.jpg'), 'tbilisi-3 (Narikala & Old town rooftops)');

  // ALMATY (All 4 images: Mountains, Cityscape, Nature)
  console.log('\n🏔️ ALMATY gallery');
  await dl('https://images.unsplash.com/photo-1659651117607-d2b397cf100f?w=1200&q=85&fit=crop', 
    path.join(almatyDir, 'almaty-1.jpg'), 'almaty-1 (City skyline with massive mountains)');
  await dl('https://images.unsplash.com/photo-1577643816920-65b43ba99fba?w=1200&q=85&fit=crop', 
    path.join(almatyDir, 'almaty-2.jpg'), 'almaty-2 (Snowy mountain peak panorama)');
  await dl('https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=1200&q=85&fit=crop', 
    path.join(almatyDir, 'almaty-3.jpg'), 'almaty-3 (Vibrant modern cityscape and mountains)');
  await dl('https://images.unsplash.com/photo-1562413189-2a76d2e24cf4?w=1200&q=85&fit=crop', 
    path.join(almatyDir, 'almaty-4.jpg'), 'almaty-4 (Medeu/Shymbulak cinematic nature view)');

  console.log('\n✅ ALL DONE!');
}

main();
