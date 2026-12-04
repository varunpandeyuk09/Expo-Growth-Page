import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import ffmpegStatic from 'ffmpeg-static';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const videosDir = path.resolve(__dirname, '../public/videos');

async function optimizeVideos(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      await optimizeVideos(fullPath);
    } else if (file.match(/\.mp4$/i)) {
      const parsedPath = path.parse(fullPath);
      const tempPath = path.join(parsedPath.dir, `${parsedPath.name}_temp.mp4`);
      
      console.log(`Optimizing video: ${fullPath}`);
      
      try {
        // lower CRF for better compression, movflags +faststart for web
        const command = `"${ffmpegStatic}" -i "${fullPath}" -vcodec libx264 -crf 28 -preset fast -movflags +faststart -y "${tempPath}"`;
        execSync(command, { stdio: 'inherit' });
        
        // Overwrite original with the optimized one
        fs.unlinkSync(fullPath);
        fs.renameSync(tempPath, fullPath);
        console.log(`Successfully optimized ${file}`);
      } catch (err) {
        console.error(`Error optimizing ${file}:`, err);
      }
    }
  }
}

optimizeVideos(videosDir).then(() => {
  console.log('Video optimization complete.');
}).catch(console.error);
