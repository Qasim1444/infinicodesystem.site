const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sources = [
    'resources/css/styles/tokens.css',
    'resources/css/styles/base.css',
    'resources/css/styles/utilities.css',
    'resources/css/marketing-layout.css',
    'resources/css/marketing-pages.css',
];

const css = sources
    .map((source) => `/* source: ${source} */\n${fs.readFileSync(path.join(root, source), 'utf8')}`)
    .join('\n');

fs.writeFileSync(path.join(root, 'public/css/marketing.css'), css);
