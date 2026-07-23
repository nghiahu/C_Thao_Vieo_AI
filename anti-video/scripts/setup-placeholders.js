const fs = require('fs');
const path = require('path');

const assetsDir = path.resolve(__dirname, '../public/assets');

if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// 1x1 transparent PNG base64
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const pngBuffer = Buffer.from(pngBase64, 'base64');

// Tiny valid silent MP3 base64 (tested and parsed correctly by ffprobe)
const mp3Base64 = 'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU2LjM2LjEwMAAAAAAAAAAAAAAA//OEAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAEAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV6urq6urq6urq6urq6urq6urq6urq6urq6v////////////////////////////////8AAAAATGF2YzU2LjQxAAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//MUZAAAAAGkAAAAAAAAA0gAAAAATEFN//MUZAMAAAGkAAAAAAAAA0gAAAAARTMu//MUZAYAAAGkAAAAAAAAA0gAAAAAOTku//MUZAkAAAGkAAAAAAAAA0gAAAAANVVV';
const mp3Buffer = Buffer.from(mp3Base64, 'base64');

for (let i = 1; i <= 8; i++) {
  const bgPath = path.join(assetsDir, `scene${i}_bg.png`);
  const voicePath = path.join(assetsDir, `scene${i}_voice.mp3`);

  fs.writeFileSync(bgPath, pngBuffer);
  fs.writeFileSync(voicePath, mp3Buffer);
  console.log(`Created placeholders for Scene ${i}: bg.png and voice.mp3`);
}
console.log('All placeholder assets generated successfully!');
