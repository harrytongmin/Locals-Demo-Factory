import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const scenarioDir = path.resolve('scenarios');
const files = (await readdir(scenarioDir)).filter((file) => file.endsWith('.yaml')).sort();

for (const file of files) {
  const text = await readFile(path.join(scenarioDir, file), 'utf8');
  const id = text.match(/^id:\s*(.+)$/m)?.[1]?.trim() ?? '(missing id)';
  const title = text.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? '(missing title)';
  const platform = text.match(/^platform:\s*(.+)$/m)?.[1]?.trim() ?? '(missing platform)';
  console.log(`${id}\t${platform}\t${title}`);
}
