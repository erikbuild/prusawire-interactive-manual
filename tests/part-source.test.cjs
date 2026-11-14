// ABOUTME: Tests the CAD name the parts panel shows for a part (tools/part-source.cjs),
// ABOUTME: worked out from the product-tree paths of the solids the part is made of.

const test = require('node:test');
const assert = require('node:assert/strict');
const partSource = require('../tools/part-source.cjs');

test('a single solid is named by its component, without the copy suffixes', () => {
  assert.equal(partSource([['Printer', 'Frame:1', 'plate:1']]), 'plate');
  assert.equal(partSource([['Printer', 'Nuts:1', 'M3_Hexnut (1):2']]), 'M3_Hexnut');
});

test('an unnamed body takes the name of the component it belongs to', () => {
  assert.equal(partSource([['Printer', 'Y Rod Front Left:1', '=>[0:1:1:21]']]), 'Y Rod Front Left');
});

test('several solids with the same name are named once', () => {
  const foot = ['Printer', 'Feet Assembly:1', 'Rubber Foot - 14x11x9mm:1'];

  assert.equal(partSource([foot, foot]), 'Rubber Foot - 14x11x9mm');
});

test('up to three different names are listed', () => {
  const paths = [
    ['Printer', 'M3 Hex Nut Assembly:1', 'M3 hex nut T-Nut 3030:1'],
    ['Printer', 'M3 Hex Nut Assembly:1', 'M3_Hexnut (1):1', 'M3_Hexnut:1']
  ];

  assert.equal(partSource(paths), 'M3 hex nut T-Nut 3030, M3_Hexnut');
});

test('a part of many differently named solids is named by the assembly that holds them all', () => {
  const board = ['Printer', 'Electronics:1', 'Raspberry Pi 4 Model B+:2'];
  const paths = ['PCB:1', 'USB:1', 'HDMI:1', 'GPIO:1', 'GPIO:2'].map(component => [...board, component]);

  assert.equal(partSource(paths), 'Raspberry Pi 4 Model B+ (5 solids)');
});

test('a circuit board of unnamed bodies is named by the board', () => {
  const paths = Array.from({length: 3}, () => ['Printer', 'Rambo Assembly:1', 'Einsy RAMbo:1', '=>[0:1:1:638]']);

  assert.equal(partSource(paths), 'Einsy RAMbo');
});
