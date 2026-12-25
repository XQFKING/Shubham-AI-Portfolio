import test from 'node:test';import assert from 'node:assert/strict';import {data,liveLinks}from'../src/projects.js';import {existsSync}from'node:fs';
test('four documented projects with images, demo links, evidence and limitations',()=>{assert.equal(Object.keys(data).length,4);for(const p of Object.values(data)){for(const key of ['title','repo','demo','problem','approach','evidence','limits'])assert.ok(p[key],key);assert.ok(existsSync('public/'+p.image));assert.ok(p.demo.startsWith('#'));}});
test('enhanced portrait available',()=>assert.ok(existsSync('public/assets/shubham-enhanced.jpg')));

test('portfolio résumé PDF exists',()=>assert.ok(existsSync('public/assets/Shubham-Chaurasia-Resume.pdf')));

test('every flagship has a verified public demo URL',()=>{assert.equal(Object.keys(liveLinks).length,4);for(const k of Object.keys(data))assert.ok(liveLinks[k].url.startsWith('https://')&&liveLinks[k].note)});
