js
// Small validation helpers (can swap to Joi later)
export function requireFields(obj, fields) {
const missing = fields.filter(f => obj[f] === undefined || obj[f] === null);
if (missing.length) throw new Error('Missing fields: ' + missing.join(', '));
}
```