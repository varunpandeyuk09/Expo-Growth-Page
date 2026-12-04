import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function processLogo() {
  const inputFile = path.resolve('./public/images/logo-option-b.png');
  const trimmedFile = path.resolve('./public/images/logo-trimmed.png');
  const faviconFile = path.resolve('./public/favicon.png');

  try {
    await sharp(inputFile)
      .trim({ threshold: 25 })
      .toFile(trimmedFile);

    console.log('Trimmed logo saved.');

    const { data, info } = await sharp(trimmedFile)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    let globalMinX = info.width, globalMaxX = 0;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const idx = (y * info.width + x) * 4;
        const r = data[idx], g = data[idx+1], b = data[idx+2];
        const isWhite = (r > 240 && g > 240 && b > 240);
        if (!isWhite) { 
          if (x < globalMinX) globalMinX = x;
          if (x > globalMaxX) globalMaxX = x;
        }
      }
    }

    let iconMaxX = globalMinX;
    for (let x = globalMinX; x < globalMaxX; x++) {
      let hasPixels = false;
      for (let y = 0; y < info.height; y++) {
        const idx = (y * info.width + x) * 4;
        const r = data[idx], g = data[idx+1], b = data[idx+2];
        const isWhite = (r > 240 && g > 240 && b > 240);
        if (!isWhite) {
          hasPixels = true;
          break;
        }
      }
      if (!hasPixels && x > globalMinX + 10) {
        iconMaxX = x - 1;
        break;
      }
      iconMaxX = x;
    }

    let iconMinY = info.height, iconMaxY = 0;
    for (let x = globalMinX; x <= iconMaxX; x++) {
      for (let y = 0; y < info.height; y++) {
        const idx = (y * info.width + x) * 4;
        const r = data[idx], g = data[idx+1], b = data[idx+2];
        const isWhite = (r > 240 && g > 240 && b > 240);
        if (!isWhite) {
          if (y < iconMinY) iconMinY = y;
          if (y > iconMaxY) iconMaxY = y;
        }
      }
    }

    const iconWidth = iconMaxX - globalMinX + 1;
    const iconHeight = iconMaxY - iconMinY + 1;

    const extractedIcon = await sharp(trimmedFile)
    .extract({ left: globalMinX, top: iconMinY, width: iconWidth, height: iconHeight })
    .resize(190, 190, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .toBuffer();

    const faviconWidth = 256;
    const faviconHeight = 256;
    const radius = 56;
    const bgData = Buffer.alloc(faviconWidth * faviconHeight * 4);
    
    for (let y = 0; y < faviconHeight; y++) {
      for (let x = 0; x < faviconWidth; x++) {
        let inside = true;
        if (x < radius && y < radius) {
          const dx = radius - x;
          const dy = radius - y;
          if (dx*dx + dy*dy > radius*radius) inside = false;
        } else if (x > faviconWidth - radius && y < radius) {
          const dx = x - (faviconWidth - radius);
          const dy = radius - y;
          if (dx*dx + dy*dy > radius*radius) inside = false;
        } else if (x < radius && y > faviconHeight - radius) {
          const dx = radius - x;
          const dy = y - (faviconHeight - radius);
          if (dx*dx + dy*dy > radius*radius) inside = false;
        } else if (x > faviconWidth - radius && y > faviconHeight - radius) {
          const dx = x - (faviconWidth - radius);
          const dy = y - (faviconHeight - radius);
          if (dx*dx + dy*dy > radius*radius) inside = false;
        }
        
        const idx = (y * faviconWidth + x) * 4;
        bgData[idx] = 255;
        bgData[idx + 1] = 255;
        bgData[idx + 2] = 255;
        bgData[idx + 3] = inside ? 255 : 0;
      }
    }

    await sharp(bgData, {
      raw: { width: faviconWidth, height: faviconHeight, channels: 4 }
    })
      .composite([
        { input: extractedIcon, gravity: 'center' }
      ])
      .png()
      .toFile(faviconFile);

    console.log('Favicon created with perfectly centered, larger icon.');
  } catch (error) {
    console.error('Error processing image:', error);
  }
}

processLogo();
