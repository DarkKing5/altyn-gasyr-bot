const fs = require('fs');
const path = require('path');
const galleryDir = 'c:\\it_projects\\altyn-gasyr\\public\\images\\gallery';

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

async function tryMany(label, filepath, urls) {
  for (const url of urls) {
    if (await dl(url, filepath, label)) return true;
  }
  return false;
}

async function main() {
  console.log('═══ FIXING GALLERY DUPLICATES ═══\n');

  // TBILISI: Need 3 unique photos
  console.log('🇬🇪 TBILISI gallery');
  await tryMany('tbilisi-1 (library/buildings)', 
    path.join(galleryDir, 'tbilisi-1.jpg'),
    ['https://images.unsplash.com/photo-1608499781813-44bd498ed089?w=1200&q=85&fit=crop']  // Tbilisi old town buildings
  );
  await tryMany('tbilisi-2 (sulfur baths/colorful houses)',
    path.join(galleryDir, 'tbilisi-2.jpg'),
    [
      'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&q=85&fit=crop', // Colorful travel
      'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&q=85&fit=crop', // Architecture
      'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=1200&q=85&fit=crop', // Colorful buildings
    ]
  );
  await tryMany('tbilisi-3 (aerial/panorama)',
    path.join(galleryDir, 'tbilisi-3.jpg'),
    [
      'https://images.unsplash.com/photo-1562979314-bee7453e911c?w=1200&q=85&fit=crop', // Tbilisi panorama
      'https://images.unsplash.com/photo-1565551999748-dd0269ef6439?w=1200&q=85&fit=crop', // Tbilisi town
      'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200&q=85&fit=crop', // European old town
    ]
  );

  // ANTALYA: Need 3 unique photos (currently 2 are duplicate canal)
  console.log('\n🇹🇷 ANTALYA gallery');
  await tryMany('antalya-1 (Mediterranean old town)',
    path.join(galleryDir, 'antalya-1.jpg'),
    ['https://images.unsplash.com/photo-1654162201760-2c4383cbde3c?w=1200&q=85&fit=crop'] // Antalya rooftops (same as hero but cropped)
  );
  await tryMany('antalya-2 (Duden waterfall / tunnel)',
    path.join(galleryDir, 'antalya-2.jpg'),
    [
      'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=85&fit=crop', // Old town arch
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=85&fit=crop', // Resort
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=85&fit=crop', // Luxury resort pool
    ]
  );
  await tryMany('antalya-3 (blue coast / marina)',
    path.join(galleryDir, 'antalya-3.jpg'),
    [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&fit=crop', // Beach
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=85&fit=crop', // Sunny beach
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=85&fit=crop', // Sea coast
    ]
  );

  console.log('\n✅ DONE!');
}
main();
