import fs from 'fs';
import * as cheerio from 'cheerio';

const files = [
  '3_Nexatech_Home_Screen.html',
  '4_Capabilities_Detail.html',
  '5_RFQ_Contact.html',
  '6_Specialized_Solutions.html',
  '7_About_Facilities.html'
];

fs.mkdirSync('./src/pages', { recursive: true });

files.forEach(file => {
  const filePath = `./stitch_downloads/${file}`;
  if (!fs.existsSync(filePath)) return;
  const html = fs.readFileSync(filePath, 'utf-8');
  const $ = cheerio.load(html, { xmlMode: true }); // xmlMode helps ensure auto-closing tags like img
  
  // Extract body contents, remove nav to manage it globally if we want, or just keep it all
  $('nav').remove(); 
  let content = $('main').html() || $('body').html() || '';
  
  // Convert HTML to JSX
  content = content
    .replace(/class=/g, 'className=')
    .replace(/for=/g, 'htmlFor=')
    .replace(/<!--[\s\S]*?-->/g, '') // comments
    .replace(/style="[^"]*"/g, '') // remove inline styles to prevent React object errors
    .replace(/stroke-width/g, 'strokeWidth')
    .replace(/stroke-linecap/g, 'strokeLinecap')
    .replace(/stroke-linejoin/g, 'strokeLinejoin')
    .replace(/viewbox/gi, 'viewBox')
    .replace(/xmlns:xlink/g, 'xmlnsXlink');
  
  const componentName = file.split('_').slice(1).join('').replace('.html', '');
  
  const jsxTemplate = `import React from 'react';

export default function ${componentName}() {
  return (
    <>
      ${content}
    </>
  );
}
`;

  fs.writeFileSync(`./src/pages/${componentName}.jsx`, jsxTemplate);
});
