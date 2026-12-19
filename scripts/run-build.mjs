import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const modeArg = process.argv.find((arg) => arg.startsWith('--mode='));
const mode = modeArg ? modeArg.split('=')[1] : 'test';

if (mode !== 'test' && mode !== 'production') {
  console.error(`Invalid --mode value: ${mode}. Expected "test" or "production".`);
  process.exit(1);
}

const astroBin = path.join(rootDir, 'node_modules', 'astro', 'bin', 'astro.mjs');
const result = spawnSync(process.execPath, [astroBin, 'build'], {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    TSCDRIVE_BUILD_MODE: mode,
  },
});

process.exit(result.status ?? 1);
