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
const api = new Function(validatorSource + '\nreturn { scan, getIssues: () => issues, setMode: value => { importMode = value; } };')();
const fixtures = name => fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8');
const tests = [
  { name: 'valid simple products', input: fixtures('valid-simple.csv'), expectedErrors: 0 },
  { name: 'valid variable parent and children', input: fixtures('valid-variable.csv'), expectedErrors: 0 },
  { name: 'invalid values are detected', input: fixtures('invalid-values.csv'), expectedErrors: 9, required: ['Invalid Published value', 'Invalid commodity code format'] },
  { name: 'relationship and duplicate SKU risks are detected', input: fixtures('invalid-relationships.csv'), expectedErrors: 2, expectedWarnings: 1, required: ['Parent not found in this CSV', 'Duplicate SKU: CHILD-001'] },
  { name: 'ambiguous variation parent SKU is rejected', input: 'Type,SKU,Name,Published,Parent,Attribute 1 name,Attribute 1 value(s)\nvariable,PARENT-1,Shirt,1,,Size,Small|Medium\nvariable,PARENT-1,Shirt duplicate,1,,Size,Small|Medium\nvariation,CHILD-1,Small shirt,1,PARENT-1,Size,Small', expectedErrors: 3, expectedWarnings: 0, required: ['Variation parent reference is ambiguous'] },
  { name: 'quoted commas parse without column-count errors', input: fixtures('quoted-values.csv'), expectedErrors: 0, forbidden: ['Inconsistent column count'] },
  { name: 'Published true is accepted', input: 'Type,SKU,Name,Published\nsimple,T-1,Test,true', expectedErrors: 0 },
  { name: 'Published false is accepted', input: 'Type,SKU,Name,Published\nsimple,T-2,Test,false', expectedErrors: 0 },
  { name: 'unsupported Published value is rejected', input: 'Type,SKU,Name,Published\nsimple,T-3,Test,maybe', expectedErrors: 1, required: ['Invalid Published value'] },
  { name: 'supported Published pending status is accepted', input: 'Type,SKU,Name,Published\nsimple,T-4,Test,2', expectedErrors: 0 },
  { name: 'update mode warns when no matching identifier exists', mode: 'update', input: 'Type,SKU,Name,Published\nsimple,,Unnamed-free-product,1', expectedWarnings: 1, required: ['No product matching identifier'] },
  { name: 'update mode explains GTIN fallback', mode: 'update', input: 'Type,SKU,Name,Published,"GTIN, UPC, EAN, or ISBN"\nsimple,,GTIN item,1,0123456789012', expectedWarnings: 1, required: ['Global Unique ID matching needs extra checks'] },
  { name: 'update mode cautions when ID and SKU are both supplied', mode: 'update', input: 'ID,Type,SKU,Name,Published\n101,simple,ABC,Item,1', expectedWarnings: 1, required: ['Both ID and SKU are supplied'] },
  { name: 'update mode detects duplicate IDs', mode: 'update', input: 'ID,Type,SKU,Name,Published\n101,simple,A,Item A,1\n101,simple,B,Item B,1', expectedErrors: 2, expectedWarnings: 2, required: ['Duplicate product ID in this file'] } ,
  { name: 'update mode warns about blank mapped customs fields', mode: 'update', input: 'ID,Type,SKU,Name,Published,Country of origin\n101,simple,A,Item,1,', expectedWarnings: 2, required: ['Blank mapped customs field may clear existing data'] },
  { name: 'create mode does not show update-only blank customs warnings', mode: 'create', input: 'ID,Type,SKU,Name,Published,Country of origin\n101,simple,A,Item,1,', expectedWarnings: 0 },
  { name: 'update mode warns that GTIN is ignored when SKU is supplied', mode: 'update', input: 'Type,SKU,Name,Published,"GTIN, UPC, EAN, or ISBN"\nsimple,SKU-1,Item,1,0123456789012', expectedWarnings: 1, required: ['Global Unique ID will not be used for matching'] },
  { name: 'update mode checks blank customs fields on GTIN-only files', mode: 'update', input: 'Type,SKU,Name,Published,"GTIN, UPC, EAN, or ISBN",Country of origin\nsimple,,Item,1,0123456789012,', expectedWarnings: 2, required: ['Global Unique ID matching needs extra checks', 'Blank mapped customs field may clear existing data'] },
  { name: 'update mode allows blank parent when retaining an existing variation parent', mode: 'update', input: 'Type,SKU,Name,Published,Parent\nvariation,CHILD-1,Small shirt,1,', expectedWarnings: 1, required: ['Variation parent is blank'] },
  { name: 'new variation requires a parent reference', mode: 'create', input: 'Type,SKU,Name,Published,Parent\nvariation,CHILD-1,Small shirt,1,', expectedErrors: 1, required: ['Variation has no parent'] }
];
let failed = 0;
for (const test of tests) {
  try {
    api.setMode(test.mode || 'unsure');
    api.scan(test.input);
    const issues = api.getIssues();
    const errors = issues.filter(x => x.level === 'error');
    const warnings = issues.filter(x => x.level === 'warning');
    const required = (test.required || []).every(title => issues.some(x => x.title === title));
    const forbidden = (test.forbidden || []).every(title => !issues.some(x => x.title === title));
    const pass = errors.length === (test.expectedErrors ?? 0) && warnings.length === (test.expectedWarnings ?? 0) && required && forbidden;
    console.log((pass ? 'PASS' : 'FAIL') + ' - ' + test.name + ' (errors ' + errors.length + ', warnings ' + warnings.length + ')');
    if (!pass) { failed++; console.log(issues); }
  } catch (error) {
    failed++;
    console.log('FAIL - ' + test.name + ': ' + error.message);
  }
}
console.log('\n' + (tests.length - failed) + '/' + tests.length + ' tests passed.');
if (failed) process.exitCode = 1;
