import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagesDir = path.resolve(__dirname, '../public/images');

async function optimizeImages(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      await optimizeImages(fullPath);
    } else if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const parsedPath = path.parse(fullPath);
      const newPath = path.join(parsedPath.dir, `${parsedPath.name}.webp`);
      
      console.log(`Optimizing: ${fullPath} -> ${newPath}`);
      
      try {
        await sharp(fullPath)
          .webp({ quality: 80 })
          .toFile(newPath);
          
        console.log(`Successfully created ${newPath}`);
        // Remove original file after successful conversion
        fs.unlinkSync(fullPath);
      } catch (err) {
        console.error(`Error optimizing ${file}:`, err);
      }
    }
  }
}

optimizeImages(imagesDir).then(() => {
  console.log('Image optimization complete.');
}).catch(console.error);
