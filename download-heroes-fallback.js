const fs = require('fs');
const path = require('path');

const galleryDir = 'c:\\it_projects\\altyn-gasyr\\public\\images\\gallery';
const almatyDir = 'c:\\it_projects\\altyn-gasyr\\public\\images\\real\\almaty';

async function tryDl(filepath, urls) {
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const buf = await res.arrayBuffer();
        fs.writeFileSync(filepath, Buffer.from(buf));
        console.log(`✅ Success (${Math.round(buf.byteLength/1024)}KB) -> ${filepath}`);
        return true;
      }
    } catch(e) {}
  }
  console.log(`❌ Failed -> ${filepath}`);
  return false;
}

async function main() {
  console.log('TBILISI-2');
  await tryDl(path.join(galleryDir, 'tbilisi-2.jpg'), [
    'https://images.unsplash.com/photo-1555990793-da11153b2473?w=1200&q=85&fit=crop',
    'https://images.unsplash.com/photo-1582298538104-fe2e74cb28ee?w=1200&q=85&fit=crop'
  ]);

  console.log('TBILISI-3');
  await tryDl(path.join(galleryDir, 'tbilisi-3.jpg'), [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85&fit=crop',
    'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=85&fit=crop'
  ]);

  console.log('ALMATY-4');
  await tryDl(path.join(almatyDir, 'almaty-4.jpg'), [
    'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=1200&q=85&fit=crop',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85&fit=crop'
  ]);
}

main();
