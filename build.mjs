import { cp, copyFile, mkdir } from 'node:fs/promises';

await mkdir('out', { recursive: true });
await cp('site', 'out', { recursive: true });
await copyFile('llms.txt', 'out/llms.txt');
