import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { finished } from 'stream/promises';

const assets = [
  { url: 'http://localhost:3845/assets/026cbbe6145256cbfd62f9d099bb58a0c66e1cf4.svg', name: 'logo-wide.svg' },
  { url: 'http://localhost:3845/assets/5bb23a6165b94bcb39947320b18f8ce8693ccee6.svg', name: 'google-logo.svg' },
  { url: 'http://localhost:3845/assets/831c5a0c832e04a9d5a812e7725f3c8a1b27930b.png', name: 'background.png' },
  { url: 'http://localhost:3845/assets/66bf0a1fc78e1cd7859bfd03164515cb51289339.svg', name: 'us-flag.svg' }
];

const downloadFile = async (url, fileName) => {
  const destPath = path.join(process.cwd(), 'public', fileName);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`unexpected response ${res.statusText}`);
    const fileStream = fs.createWriteStream(destPath, { flags: 'w' });
    await finished(Readable.fromWeb(res.body).pipe(fileStream));
    console.log(`Downloaded ${fileName}`);
  } catch (error) {
    console.error(`Failed to download ${fileName}:`, error);
  }
};

async function main() {
  for (const asset of assets) {
    await downloadFile(asset.url, asset.name);
  }
}

main();
