const { marked } = require('marked');
const fs = require('fs');

if (!fs.existsSync('reporte.md')) {
  console.error('Error: reporte.md no encontrado');
  process.exit(1);
}

const md = fs.readFileSync('reporte.md', 'utf8');

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Elfnote Branded — Análisis Completo de Mazo</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Segoe UI', Arial, sans-serif;
    max-width: 960px;
    margin: 0 auto;
    padding: 2.5rem 3rem;
    color: #1a1a1a;
    font-size: 13px;
    line-height: 1.6;
  }
  h1 {
    font-size: 22px;
    color: #1a2744;
    border-bottom: 3px solid #2e6da4;
    padding-bottom: 0.6rem;
    margin-bottom: 1.2rem;
  }
  h2 {
    font-size: 17px;
    color: #1a2744;
    border-bottom: 1px solid #b0bec5;
    padding-bottom: 0.3rem;
    margin-top: 2.2rem;
    margin-bottom: 0.8rem;
  }
  h3 {
    font-size: 14px;
    color: #2e4a6a;
    margin-top: 1.4rem;
    margin-bottom: 0.5rem;
  }
  h4 {
    font-size: 13px;
    color: #455a70;
    margin-top: 1rem;
    margin-bottom: 0.4rem;
  }
  p { margin-bottom: 0.7rem; }
  ul, ol { margin: 0.5rem 0 0.7rem 1.6rem; }
  li { margin-bottom: 0.25rem; }
  table {
    border-collapse: collapse;
    width: 100%;
    margin: 0.8rem 0 1.2rem 0;
    font-size: 12px;
  }
  th {
    background: #1a2744;
    color: #fff;
    padding: 7px 10px;
    text-align: left;
    font-weight: 600;
  }
  td {
    padding: 5px 10px;
    border: 1px solid #d0d7de;
    vertical-align: top;
  }
  tr:nth-child(even) td { background: #f4f7fb; }
  code {
    background: #eef1f5;
    padding: 1px 5px;
    border-radius: 3px;
    font-family: 'Consolas', 'Courier New', monospace;
    font-size: 11.5px;
    color: #c0392b;
  }
  pre {
    background: #1e2a3a;
    color: #cdd7e4;
    padding: 1rem 1.2rem;
    border-radius: 5px;
    margin: 0.8rem 0;
    overflow-x: auto;
    font-size: 11.5px;
    line-height: 1.55;
  }
  pre code {
    background: none;
    color: inherit;
    padding: 0;
    font-size: inherit;
  }
  blockquote {
    border-left: 4px solid #2e6da4;
    margin: 0.8rem 0;
    padding: 0.5rem 1rem;
    background: #eaf3fb;
    color: #1a3a5c;
    border-radius: 0 4px 4px 0;
  }
  blockquote p { margin-bottom: 0; }
  strong { color: #1a2744; }
  em { color: #555; }
  hr {
    border: none;
    border-top: 1px solid #d0d7de;
    margin: 1.8rem 0;
  }
  a { color: #2e6da4; text-decoration: none; }
  .toc { background: #f4f7fb; border: 1px solid #d0d7de; border-radius: 5px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; }
  @page { margin: 1.8cm 1.5cm; }
  @media print {
    body { max-width: 100%; padding: 0; font-size: 12px; }
    h2 { page-break-before: auto; }
    pre, table, blockquote { page-break-inside: avoid; }
  }
</style>
</head>
<body>
${marked(md)}
</body>
</html>`;

fs.writeFileSync('reporte.html', html, 'utf8');
console.log('OK: reporte.html generado');
