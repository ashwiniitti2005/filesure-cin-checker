// Run from the project folder:  node --test
const test = require('node:test');
const assert = require('node:assert');
const V = require('../js/validator.js');
const F = require('../js/format.js');

const check = (s) => V.validate(s, 2026);
const GOOD = 'U62011KA2021PTC123456';

test('decodes every part of a valid CIN', () => {
  const r = check(GOOD);
  assert.strictEqual(r.valid, true);
  assert.deepStrictEqual(
    [r.listing, r.industry, r.state, r.year, r.registration],
    ['Unlisted', '62011', 'Karnataka', '2021', '123456']);
  assert.match(r.companyType, /^PTC/);
});

test('normalises case, spaces and spreadsheet punctuation', () => {
  assert.strictEqual(check('  "u62011ka2021ptc123456", ').identifier, GOOD);
});

test('gives a specific reason for each CIN mistake', () => {
  const cases = [
    ['U62011KA2021PTC12345', /length/],
    ['X62011KA2021PTC123456', /first character/],
    ['U6201AKA2021PTC123456', /industry code/],
    ['U62011XX2021PTC123456', /Unknown state code/],
    ['U62011CG2021PTC123456', /use CT/],
    ['U62011KA2O21PTC123456', /four digits/],
    ['U62011KA2027PTC123456', /between/],
    ['U62011KA1849PTC123456', /between/],
    ['U62011KA2021XYZ123456', /company type/],
    ['U62011KA2021PTC12345A', /registration number/]
  ];
  for (const [value, reason] of cases) {
    const r = check(value);
    assert.strictEqual(r.valid, false, value);
    assert.match(r.errors.join(' '), reason, value);
  }
});

test('reports several errors at once', () => {
  assert.strictEqual(check('X62011XX2021ZZZ123456').errors.length, 3);
});

test('accepts new ROC codes and flags an impossible year', () => {
  for (const code of ['DC', 'MR', 'ME', 'UW', 'WR']) {
    assert.strictEqual(check(`U62011${code}2026PTC123456`).valid, true, code);
  }
  assert.strictEqual(check('U62011UW2020PTC123456').notes.length, 1);
});

test('LLPIN format', () => {
  assert.strictEqual(check('aab-1234').valid, true);
  assert.strictEqual(check('AAB-1234').state, null);
  assert.match(check('AAB1234').errors[0], /hyphen/);
  for (const bad of ['AA-1234', 'AAB-123', 'AAB-12345', '1AB-1234', 'AAB 1234']) {
    assert.strictEqual(check(bad).valid, false, bad);
  }
});

test('batch: blank lines, empty identifiers, duplicates, counts', () => {
  const rows = V.validateBatch(`${GOOD}\n\n,,\n${GOOD.toLowerCase()}\r\nAAB-1234`, 2026);
  assert.strictEqual(rows.length, 4);
  assert.match(rows[1].errors[0], /Empty identifier/);
  assert.strictEqual(rows[2].duplicateOf, 1);
  assert.deepStrictEqual(V.summarise(rows),
    { total: 4, valid: 3, invalid: 1, cin: 2, llpin: 1, duplicates: 1 });
});

test('CSV quotes cells and defuses formulas', () => {
  const csv = F.toCSV(V.validateBatch('=HYPERLINK("x")', 2026));
  assert.ok(csv.includes('"\'=HYPERLINK(""X"")"'));
});
