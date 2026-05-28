import { execFileSync } from 'child_process';
import { createRequire } from 'module';
import { mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const ffmpegPath = require('ffmpeg-static');
const videoPath = join(__dirname, '..', 'Avatar2.mp4');
const outputDir = join(__dirname, '..', 'public', 'avatar-frames');

mkdirSync(outputDir, { recursive: true });
console.log(`Extracting frames from: ${videoPath}`);
console.log(`Output directory:       ${outputDir}`);
console.log('Running ffmpeg...\n');

execFileSync(
  ffmpegPath,
  [
    '-i', videoPath,
    '-vf', 'fps=24',
    '-vcodec', 'libwebp',
    '-lossless', '0',
    '-quality', '82',
    '-compression_level', '4',
    '-preset', 'picture',
    '-an',
    join(outputDir, 'frame-%04d.webp'),
    '-y',
  ],
  { stdio: 'inherit' }
);

const files = readdirSync(outputDir).filter(f => f.endsWith('.webp'));
console.log(`\nDone! Extracted ${files.length} WebP frames to public/avatar-frames/`);
