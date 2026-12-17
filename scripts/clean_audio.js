/* =========================================================================
   AUDIO CLEANUP SCRIPT
   Scans public/assets/audio/ and deletes any .mp3 files not referenced in
   src/utils/audioMap.js (such as leftovers from previous modules).
   ========================================================================= */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT_DIR, 'public', 'assets', 'audio');

function main() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.log('No public/assets/audio directory found; nothing to clean.');
    return;
  }

  const validFilenames = new Set(
    Object.values(audioMap).map((urlPath) => path.basename(urlPath))
  );

  const files = fs.readdirSync(AUDIO_DIR);
  let deletedCount = 0;

  for (const file of files) {
    if (!file.toLowerCase().endsWith('.mp3')) continue;
    if (!validFilenames.has(file)) {
      fs.unlinkSync(path.join(AUDIO_DIR, file));
      deletedCount += 1;
      console.log(`Deleted orphaned audio: ${file}`);
    }
  }

  console.log(
    `Audio cleanup complete. Retained: ${validFilenames.size} files | Deleted: ${deletedCount} orphaned .mp3 files.`
  );
}

main();
