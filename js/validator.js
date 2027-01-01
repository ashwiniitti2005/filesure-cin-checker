/* Pure validation logic: text in, plain objects out. Never touches the page. */
(function (root) {
  'use strict';
  var Codes = (typeof module !== 'undefined' && module.exports) ? require('./codes.js') : root.Codes;

  var MIN_YEAR = 1850; // sanity floor chosen for this tool, not an MCA rule

  // Trim, remove quotes/commas picked up from spreadsheets, and uppercase.
  function normalise(raw) {
    return String(raw)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .trim()
      .replace(/^["',;\s]+|["',;\s]+$/g, '')
      .toUpperCase();
  }

  function emptyResult(value) {
    return {
      identifier: value, type: 'Unknown', valid: false, errors: [], notes: [],
      listing: null, industry: null, state: null, year: null,
      companyType: null, registration: null
    };
  }

  // 21 characters, or starting like a CIN, means CIN. A hyphen or a short value means LLPIN.
  function detectType(value) {
    if (/^[A-Z]{3}-?\d{4}$/.test(value)) return 'LLPIN';
    if (value.length === 21 || /^[LU]\d{3}/.test(value)) return 'CIN';
    if (value.indexOf('-') !== -1 || value.length <= 9) return 'LLPIN';
    return 'CIN';
  }

  function validateCIN(value, currentYear) {
    var r = emptyResult(value);
    r.type = 'CIN';

    if (/\s/.test(value)) r.errors.push('Contains spaces. A CIN has none.');
    if (value.length !== 21) {
      r.errors.push('Incorrect CIN length: ' + value.length + ' characters, expected 21.');
      return r; // positions are unreliable when the length is wrong
    }

    var listing = value.slice(0, 1), industry = value.slice(1, 6), state = value.slice(6, 8),
        year = value.slice(8, 12), type = value.slice(12, 15), reg = value.slice(15);

    if (listing === 'L') r.listing = 'Listed';
    else if (listing === 'U') r.listing = 'Unlisted';
    else r.errors.push('Invalid first character "' + listing + '": must be L (listed) or U (unlisted).');

    if (/^\d{5}$/.test(industry)) r.industry = industry;
    else r.errors.push('Invalid industry code "' + industry + '" (characters 2-6): must be five digits.');

    if (Object.prototype.hasOwnProperty.call(Codes.STATE_CODES, state)) r.state = Codes.STATE_CODES[state];
    else {
      var hint = Codes.STATE_HINTS[state];
      r.errors.push('Unknown state code "' + state + '" (characters 7-8)' +
        (hint ? ': CINs use ' + hint + ' instead.' : '.'));
    }

    if (!/^\d{4}$/.test(year)) {
      r.errors.push('Invalid incorporation year "' + year + '" (characters 9-12): must be four digits.');
    } else if (Number(year) < MIN_YEAR || Number(year) > currentYear) {
      r.errors.push('Invalid incorporation year ' + year + ': must be between ' + MIN_YEAR + ' and ' + currentYear + '.');
    } else r.year = year;

    if (Object.prototype.hasOwnProperty.call(Codes.COMPANY_TYPES, type)) {
      r.companyType = type + ' - ' + Codes.COMPANY_TYPES[type];
    } else r.errors.push('Unsupported company type code "' + type + '" (characters 13-15).');

    if (/^\d{6}$/.test(reg)) r.registration = reg;
    else r.errors.push('Invalid registration number "' + reg + '" (characters 16-21): must be six digits.');

    if (reg === '000000') r.notes.push('Registration number is all zeros. Please double-check it.');
    if (r.year && Number(r.year) < 2026 && Codes.NEW_ROC_CODES.indexOf(state) !== -1) {
      r.notes.push('Code ' + state + ' belongs to an office opened in 2026 but the year is earlier. Confirm on MCA.');
    }

    r.valid = r.errors.length === 0;
    return r;
  }

  function validateLLPIN(value) {
    var r = emptyResult(value);
    r.type = 'LLPIN';
    if (/^[A-Z]{3}-\d{4}$/.test(value)) r.valid = true;
    else if (/^[A-Z]{3}\d{4}$/.test(value)) {
      r.errors.push('Incorrect LLPIN format: missing hyphen. Did you mean ' + value.slice(0, 3) + '-' + value.slice(3) + '?');
    } else {
      r.errors.push('Incorrect LLPIN format: expected three letters, a hyphen and four digits (AAA-1234).');
    }
    return r;
  }

  function validate(raw, currentYear) {
    var value = normalise(raw);
    if (!value) {
      var r = emptyResult('');
      r.errors.push('Empty identifier: the line has no letters or digits.');
      return r;
    }
    return detectType(value) === 'LLPIN'
      ? validateLLPIN(value)
      : validateCIN(value, currentYear || new Date().getFullYear());
  }

  // Blank lines are skipped, but line numbers still match the textarea.
  function validateBatch(text, currentYear) {
    var firstSeen = new Map();
    var results = [];
    String(text).split(/\r\n|\r|\n/).forEach(function (line, index) {
      if (!line.trim()) return;
      var r = validate(line, currentYear);
      r.line = index + 1;
      r.duplicateOf = null;
      if (r.identifier) {
        if (firstSeen.has(r.identifier)) r.duplicateOf = firstSeen.get(r.identifier);
        else firstSeen.set(r.identifier, r.line);
      }
      results.push(r);
    });
    return results;
  }

  function summarise(results) {
    function count(test) { return results.filter(test).length; }
    return {
      total: results.length,
      valid: count(function (r) { return r.valid; }),
      invalid: count(function (r) { return !r.valid; }),
      cin: count(function (r) { return r.type === 'CIN'; }),
      llpin: count(function (r) { return r.type === 'LLPIN'; }),
      duplicates: count(function (r) { return r.duplicateOf !== null; })
    };
  }

  var api = { normalise: normalise, validate: validate, validateBatch: validateBatch, summarise: summarise };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Validator = api;
})(this);
