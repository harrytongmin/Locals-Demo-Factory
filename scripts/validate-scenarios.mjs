import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const requiredTopLevel = [
  'id',
  'title',
  'phase',
  'platform',
  'feature',
  'audience',
  'goal',
  'knowledge_refs',
  'steps',
  'outputs',
];

const scenarioDir = path.resolve('scenarios');
const files = (await readdir(scenarioDir)).filter((file) => file.endsWith('.yaml')).sort();
const issues = [];

for (const file of files) {
  const text = await readFile(path.join(scenarioDir, file), 'utf8');
  for (const field of requiredTopLevel) {
    if (!new RegExp(`^${field}:`, 'm').test(text)) {
      issues.push(`${file}: missing ${field}`);
    }
  }

  const id = text.match(/^id:\s*(.+)$/m)?.[1]?.trim();
  if (!id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    issues.push(`${file}: invalid kebab-case id`);
  }

  const stepCount = (text.match(/^\s+- id:/gm) ?? []).length;
  if (stepCount < 1) {
    issues.push(`${file}: no steps found`);
  }
}

const result = {
  ok: issues.length === 0,
  files: files.length,
  issues,
};

console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);
