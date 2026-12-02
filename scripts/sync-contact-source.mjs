import { readFile, writeFile } from 'node:fs/promises';
const source = await readFile('src/components/library/Contact/ContactPage.jsx', 'utf8');
const escaped = source.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
await writeFile('public/code/contact-page.jsx.txt', source);
await writeFile('src/data/code/contactPageCode.ts', '// Generated from ContactPage.jsx by scripts/sync-contact-source.mjs.\nexport const contactPageCode = `' + escaped + '`;\n');
