/* Lookup tables only, no logic. Sources and confidence: see README.md. */
(function (root) {
  'use strict';

  // Characters 7-8 of a CIN. They name the Registrar of Companies (ROC), usually one per state.
  var STATE_CODES = {
    AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh',
    AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh', CT: 'Chhattisgarh',
    DD: 'Daman and Diu', DN: 'Dadra and Nagar Haveli', DL: 'Delhi', GA: 'Goa',
    GJ: 'Gujarat', HP: 'Himachal Pradesh', HR: 'Haryana', JH: 'Jharkhand',
    JK: 'Jammu and Kashmir', KA: 'Karnataka', KL: 'Kerala', LD: 'Lakshadweep',
    LH: 'Ladakh', MH: 'Maharashtra', ML: 'Meghalaya', MN: 'Manipur',
    MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', OR: 'Odisha',
    PB: 'Punjab', PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim', TN: 'Tamil Nadu',
    TG: 'Telangana', TS: 'Telangana', TR: 'Tripura', UP: 'Uttar Pradesh',
    UR: 'Uttarakhand', UT: 'Uttarakhand', WB: 'West Bengal',
    // Separate ROC offices within a state
    PN: 'Maharashtra (ROC Pune)', TZ: 'Tamil Nadu (ROC Coimbatore)',
    // Offices operating from 16 February 2026
    DC: 'Delhi (ROC Delhi-II)', MR: 'Maharashtra (ROC Mumbai-II)',
    ME: 'Maharashtra (ROC Nagpur)', UW: 'Uttar Pradesh (ROC UP-II)',
    WR: 'West Bengal (ROC Kolkata-II)'
  };

  var NEW_ROC_CODES = ['DC', 'MR', 'ME', 'UW', 'WR'];

  // Common mistakes (vehicle/GST abbreviations). Used only to improve the error message.
  var STATE_HINTS = { CG: 'CT', UK: 'UT or UR', UA: 'UT or UR', LA: 'LH' };

  // Characters 13-15 of a CIN.
  var COMPANY_TYPES = {
    PTC: 'Private limited company',
    PLC: 'Public limited company',
    OPC: 'One Person Company',
    NPL: 'Not-for-profit company (Section 8)',
    FTC: 'Private subsidiary of a foreign company',
    FLC: 'Public subsidiary of a foreign company',
    GOI: 'Central Government company',
    SGC: 'State Government company',
    GAP: 'Public company limited by guarantee',
    GAT: 'Private company limited by guarantee',
    ULL: 'Public company with unlimited liability',
    ULT: 'Private company with unlimited liability'
  };

  var api = {
    STATE_CODES: STATE_CODES, NEW_ROC_CODES: NEW_ROC_CODES,
    STATE_HINTS: STATE_HINTS, COMPANY_TYPES: COMPANY_TYPES
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Codes = api;
})(this);
