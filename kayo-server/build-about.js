// يعيد توليد about.json من src/data.js:  node kayo-server/build-about.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../src/data.js'), 'utf8').replace('export const content =', 'return');
const all = new Function(src)();
const pick = ({ personalData, storyData, certificatesData, projectsData, skillsData }) => ({ personalData, storyData, certificatesData, projectsData, skillsData });
fs.writeFileSync(path.join(__dirname, 'about.json'), JSON.stringify({ en: pick(all.en), ar: pick(all.ar) }));
