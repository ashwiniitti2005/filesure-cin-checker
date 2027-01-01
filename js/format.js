/* Turns results into text for the clipboard and CSV files. */
(function (root) {
  'use strict';

  var HEADERS = ['Line', 'Identifier', 'Type', 'Format check', 'Listing status', 'State / ROC',
    'Year', 'Company type', 'Industry code', 'Registration no.', 'Details'];

  function details(r) {
    var parts = r.errors.concat(r.notes);
    if (r.duplicateOf !== null && r.duplicateOf !== undefined) parts.push('Duplicate of line ' + r.duplicateOf + '.');
    return parts.join(' ');
  }

  // LLPINs carry no state, year or type, so those show as unavailable rather than guessed.
  function field(r, key) {
    if (r[key]) return r[key];
    return r.type === 'LLPIN' ? 'Not encoded in LLPIN' : '';
  }

  function row(r) {
    return [r.line, r.identifier, r.type, r.valid ? 'Valid' : 'Invalid',
      field(r, 'listing'), field(r, 'state'), field(r, 'year'), field(r, 'companyType'),
      field(r, 'industry'), field(r, 'registration'), details(r)];
  }

  // Quote every cell, and defuse spreadsheet formulas (CSV injection).
  function csvCell(value) {
    var s = String(value === null || value === undefined ? '' : value);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function toCSV(results) {
    return [HEADERS].concat(results.map(row))
      .map(function (cells) { return cells.map(csvCell).join(','); })
      .join('\r\n');
  }

  function toText(r) {
    return row(r).map(function (v, i) { return v === '' ? null : HEADERS[i] + ': ' + v; })
      .filter(Boolean).join('\n') + '\nFormat check only. Not verified against MCA records.';
  }

  var api = { toCSV: toCSV, toText: toText, details: details, field: field };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Format = api;
})(this);
