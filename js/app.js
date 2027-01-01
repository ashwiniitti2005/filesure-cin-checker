/* Page behaviour: read input, call the validator, draw results. */
(function () {
  'use strict';
  var MAX_LINES = 5000;
  // Invented examples that show the formats. They are not real companies.
  var SAMPLE = [
    'U62011KA2021PTC123456', 'L24100MH1995PLC012345', 'U72900UW2026PTC256000', 'AAB-1234',
    'U62011KA2021PTC123456', 'U74999XX2015PTC000123', 'X15100GJ2010PTC654321',
    'U01100TN2099OPC111111', 'AAC1234', 'U12345DL2010ABC000001'
  ].join('\n');

  function $(id) { return document.getElementById(id); }
  var input = $('input'), body = $('rows'), search = $('search');
  var results = [], filter = 'all';

  // Build elements with textContent only, so pasted text can never run as HTML.
  function el(tag, text, className) {
    var node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function lineCount() {
    return input.value.split(/\r\n|\r|\n/).filter(function (l) { return l.trim(); }).length;
  }

  function updateCount() {
    var n = lineCount();
    $('count').textContent = n + (n === 1 ? ' identifier entered' : ' identifiers entered');
  }

  function say(message) { $('status').textContent = message; }

  function visible() {
    var q = search.value.trim().toLowerCase();
    return results.filter(function (r) {
      if (filter === 'valid' && !r.valid) return false;
      if (filter === 'invalid' && r.valid) return false;
      if (!q) return true;
      return [r.identifier, r.type, r.listing, r.state, r.year, r.companyType, Format.details(r)]
        .join(' ').toLowerCase().indexOf(q) !== -1;
    });
  }

  function cell(label, content, className) {
    var td = el('td', undefined, className);
    td.dataset.label = label; // used as the row label in the mobile card layout
    if (typeof content === 'string') td.textContent = content;
    else td.appendChild(content);
    return td;
  }

  function detailsContent(r) {
    var box = el('div');
    r.errors.forEach(function (e) { box.appendChild(el('p', e, 'error')); });
    r.notes.forEach(function (n) { box.appendChild(el('p', n, 'note')); });
    if (r.duplicateOf !== null) box.appendChild(el('p', 'Duplicate of line ' + r.duplicateOf + '.', 'note'));
    if (r.type === 'CIN' && r.industry) box.appendChild(el('p', 'Industry code ' + r.industry));
    if (r.type === 'CIN' && r.registration) box.appendChild(el('p', 'Registration no. ' + r.registration));
    if (r.type === 'LLPIN' && r.valid) box.appendChild(el('p', 'An LLPIN does not encode state, year or company type.'));
    var copy = el('button', 'Copy', 'link');
    copy.type = 'button';
    copy.setAttribute('aria-label', 'Copy result for line ' + r.line);
    copy.addEventListener('click', function () { copyText(Format.toText(r), 'Copied line ' + r.line + '.'); });
    box.appendChild(copy);
    return box;
  }

  function render() {
    var shown = visible();
    body.textContent = '';
    var fragment = document.createDocumentFragment();
    shown.forEach(function (r) {
      var tr = el('tr', undefined, r.valid ? '' : 'bad');
      var na = r.type === 'LLPIN' ? 'Not available' : '—';
      tr.appendChild(cell('Identifier', r.identifier || '(empty)', 'mono'));
      tr.appendChild(cell('Type', r.type));
      tr.appendChild(cell('Format', el('span', r.valid ? 'Valid format' : 'Invalid', 'badge ' + (r.valid ? 'ok' : 'no'))));
      tr.appendChild(cell('Listing', r.listing || na));
      tr.appendChild(cell('State / ROC', r.state || na));
      tr.appendChild(cell('Year', r.year || na));
      tr.appendChild(cell('Company type', r.companyType || na));
      tr.appendChild(cell('Details', detailsContent(r), 'details'));
      fragment.appendChild(tr);
    });
    body.appendChild(fragment);
    $('no-match').hidden = shown.length > 0;
  }

  function showResults(show) {
    $('results').hidden = !show;
    $('empty').hidden = show;
  }

  function run() {
    var n = lineCount();
    if (!n) { say('Paste at least one CIN or LLPIN first.'); input.focus(); return; }
    if (n > MAX_LINES) { say('Please check at most ' + MAX_LINES + ' identifiers at a time.'); return; }
    var button = $('validate');
    button.disabled = true;
    button.textContent = 'Checking…';
    setTimeout(function () { // let the browser paint the button state first
      results = Validator.validateBatch(input.value);
      var s = Validator.summarise(results);
      ['total', 'valid', 'invalid', 'cin', 'llpin'].forEach(function (k) { $('s-' + k).textContent = s[k]; });
      search.value = '';
      setFilter('all');
      showResults(true);
      say(s.total + ' checked: ' + s.valid + ' valid format, ' + s.invalid + ' invalid' +
        (s.duplicates ? ', ' + s.duplicates + ' duplicate' : '') + '.');
      button.disabled = false;
      button.textContent = 'Validate';
      $('results').scrollIntoView({ block: 'start' });
    }, 30);
  }

  function setFilter(value) {
    filter = value;
    document.querySelectorAll('[data-filter]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filter === value));
    });
    render();
  }

  function fallbackCopy(text) {
    var area = el('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    var ok = document.execCommand('copy');
    area.remove();
    return ok;
  }

  function copyText(text, success) {
    var promise = navigator.clipboard
      ? navigator.clipboard.writeText(text)
      : Promise.reject(new Error('no clipboard'));
    promise.then(function () { say(success); })
      .catch(function () { say(fallbackCopy(text) ? success : 'Copy failed. Please use Export CSV.'); });
  }

  function exportCSV() {
    var blob = new Blob(['\uFEFF' + Format.toCSV(results)], { type: 'text/csv;charset=utf-8' });
    var link = el('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'cin-llpin-results.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    say('CSV with all ' + results.length + ' results downloaded.');
  }

  function clearResults() { results = []; body.textContent = ''; showResults(false); say(''); }

  input.addEventListener('input', updateCount);
  $('validate').addEventListener('click', run);
  $('clear').addEventListener('click', function () { input.value = ''; updateCount(); clearResults(); input.focus(); });
  $('sample').addEventListener('click', function () { input.value = SAMPLE; updateCount(); say('Sample loaded. Press Validate.'); });
  $('clear-results').addEventListener('click', clearResults);
  $('copy-all').addEventListener('click', function () {
    copyText(results.map(Format.toText).join('\n\n'), 'Copied all ' + results.length + ' results.');
  });
  $('export').addEventListener('click', exportCSV);
  search.addEventListener('input', render);
  document.querySelectorAll('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () { setFilter(b.dataset.filter); });
  });

  var menu = $('menu'), links = $('links');
  function setMenu(open) { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); }
  menu.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function () { setMenu(false); });

  updateCount();
})();
