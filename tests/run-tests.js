const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scriptStart = html.lastIndexOf('<script>');
const scriptEnd = html.indexOf('</script>', scriptStart);
if (scriptStart < 0 || scriptEnd < 0) throw new Error('Could not locate the inline application script.');
const script = html.slice(scriptStart + 8, scriptEnd);
const start = script.indexOf('function parseCSV');
const end = script.indexOf('function render');
if (start < 0 || end < 0 || end <= start) throw new Error('Could not locate parser and validator functions.');
const validatorSource = script.slice(start, end);
const api = new Function(validatorSource + '\nreturn { scan, getIssues: () => issues };')();
const fixtures = name => fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8');
const tests = [
  { name: 'valid simple products', input: fixtures('valid-simple.csv'), expectedErrors: 0 },
  { name: 'valid variable parent and children', input: fixtures('valid-variable.csv'), expectedErrors: 0 },
  { name: 'invalid values are detected', input: fixtures('invalid-values.csv'), expectedErrors: 9, required: ['Invalid Published value', 'Invalid commodity code format'] },
  { name: 'relationship and duplicate SKU risks are detected', input: fixtures('invalid-relationships.csv'), expectedErrors: 2, required: ['Parent not found in this CSV', 'Duplicate SKU: CHILD-001'] },
  { name: 'quoted commas parse without column-count errors', input: fixtures('quoted-values.csv'), expectedErrors: 0, forbidden: ['Inconsistent column count'] },
  { name: 'unsupported Published boolean is rejected', input: 'Type,SKU,Name,Published\nsimple,T-1,Test,true', expectedErrors: 1, required: ['Invalid Published value'] },
  { name: 'supported Published pending status is accepted', input: 'Type,SKU,Name,Published\nsimple,T-2,Test,2', expectedErrors: 0 }
];
let failed = 0;
for (const test of tests) {
  try {
    api.scan(test.input);
    const issues = api.getIssues();
    const errors = issues.filter(x => x.level === 'error');
    const required = (test.required || []).every(title => issues.some(x => x.title === title));
    const forbidden = (test.forbidden || []).every(title => !issues.some(x => x.title === title));
    const pass = errors.length === test.expectedErrors && required && forbidden;
    console.log((pass ? 'PASS' : 'FAIL') + ' - ' + test.name + ' (expected ' + test.expectedErrors + ' errors, got ' + errors.length + ')');
    if (!pass) { failed++; console.log(issues); }
  } catch (error) {
    failed++;
    console.log('FAIL - ' + test.name + ': ' + error.message);
  }
}
console.log('\n' + (tests.length - failed) + '/' + tests.length + ' tests passed.');
if (failed) process.exitCode = 1;
