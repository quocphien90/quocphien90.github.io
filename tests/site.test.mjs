import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const html = readFileSync('dist/index.html','utf8');

test('Page has unique IDs and every fragment has a target', () => {
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
  for (const [,path] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) assert.ok(existsSync('dist'+path), path);
});

test('Management and engineering examples have distinct roles and return links', () => {
  assert.match(html, /Aug 2026 – Present/);
  for (const [project,role] of [['ai-leadership','engineering-manager'],['ai-evaluation','senior-software-engineer'],['sdks','software-engineer'],['delivery','fullstack-developer']]) {
    const work = html.split('<details id="'+project+'"')[1]?.split('</details>')[0];
    assert.ok(work?.includes('href="#'+role+'"'), project);
    const job = html.split('id="'+role+'"')[1]?.split('</article>')[0].split('class="ref"')[1];
    assert.ok(job?.includes('href="#'+project+'"'), role);
  }
});

test('The public build contains no original documents or private contact fields', () => {
  assert.doesNotMatch(html, /mailto:|tel:|[\w.]+@[\w.]+\.[a-z]+|\+84[ \d-]{9,}/i);
  assert.equal(readdirSync('dist',{recursive:true}).filter(file=>/\.(docx?|pdf|env|md)$/i.test(file)).length,0);
});
