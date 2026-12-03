import { readFile, writeFile } from 'node:fs/promises';

const samples = [
  ['src/components/library/Card/FoldingLetters.tsx', 'src/data/code/foldingLettersCode.ts', 'foldingLettersCode'],
  ['src/components/library/Folder/Folder1.tsx', 'src/data/code/glassFolderCode.ts', 'glassFolderCode'],
];
for (const [sourcePath, targetPath, exportName] of samples) {
  const source = await readFile(sourcePath, 'utf8');
  const escaped = source.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  await writeFile(targetPath, `// Generated from ${sourcePath} by scripts/sync-showcase-sources.mjs.\nexport const ${exportName} = \`${escaped}\`;\n`);
}
await writeFile('public/code/figma-canvas.tsx.txt', await readFile('src/components/library/Canvas/FigmaCanvas/FigmaCanvas.tsx', 'utf8'));
