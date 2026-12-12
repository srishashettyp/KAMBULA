// All Kambala events live here.
// To add an event, add one more line using add(...) below.
// Status (Upcoming / Completed) is set automatically from the end date.
//
// add(id, English name, Kannada name, district, start date, end date, image)
//   district: 'udupi' or 'dk'
//   dates: 'YYYY-MM-DD' (for a one-day event, use the same date twice)
//   image: optional, defaults to the events banner
//
// For a completed event, you can add winners afterwards, see the bottom.

var MONTH_EN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MONTH_KN = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];

function formatRange(start, end, months) {
  var a = start.split('-').map(Number), b = end.split('-').map(Number);
  if (start === end) return a[2] + ' ' + months[a[1] - 1] + ' ' + a[0];
  if (a[0] === b[0] && a[1] === b[1]) {
    return a[2] + ' – ' + b[2] + ' ' + months[a[1] - 1] + ' ' + a[0];
  }
  return a[2] + ' ' + months[a[1] - 1] + ' ' + a[0] + ' – ' +
         b[2] + ' ' + months[b[1] - 1] + ' ' + b[0];
}

function statusFor(end) {
  var p = end.split('-').map(Number);
  var endOfDay = new Date(p[0], p[1] - 1, p[2], 23, 59, 59);
  return endOfDay < new Date() ? 'completed' : 'upcoming';
}

var EVENTS = [];

function add(id, en, kn, district, start, end, image) {
  EVENTS.push({
    id: id,
    image: image || 'images/events-hero.jpeg',
    district: district,
    status: statusFor(end),
    start: start,
    end: end,
    name:  { kn: kn + ' ಕಂಬಳ', en: en + ' Kambala' },
    date:  { kn: formatRange(start, end, MONTH_KN), en: formatRange(start, end, MONTH_EN) },
    venue: { kn: kn, en: en },
    about: { kn: '', en: '' },
    winners: []
  });
}

add('panapila',    'Panapila',     'ಪಣಪಿಲ',        'udupi', '2026-11-07', '2026-11-08');
add('sanoor',      'Sanoor',       'ಸಾಣೂರು',       'udupi', '2026-11-14', '2026-11-15');
add('kodange',     'Kodange',      'ಕೊಡಂಗೆ',       'dk',    '2026-11-21', '2026-11-22');
add('kakkepadavu', 'Kakkepadavu',  'ಕಕ್ಕೆಪದವು',    'dk',    '2026-11-28', '2026-11-29');
add('hokkadygoli', 'Hokkadygoli',  'ಹೊಕ್ಕಾಡಿಗೋಳಿ', 'dk',    '2026-12-05', '2026-12-06');
add('baradi-beedu','Baradi Beedu', 'ಬಾರಾಡಿಬೀಡು',   'udupi', '2026-12-12', '2026-12-13');
add('venoor',      'Venoor',       'ವೇಣೂರು',       'dk',    '2026-12-19', '2026-12-20');
add('mulki',       'Mulki',        'ಮುಲ್ಕಿ',       'dk',    '2026-12-26', '2026-12-27');
add('ball-manja',  'Ball Manja',   'ಬಳ್ಳಮಂಜ',      'dk',    '2026-12-27', '2026-12-27');
add('mangaluru',   'Mangaluru',    'ಮಂಗಳೂರು',      'dk',    '2027-01-02', '2027-01-03');
add('miyar',       'Miyar',        'ಮಿಯಾರು',       'udupi', '2027-01-09', '2027-01-10');
add('naringana',   'Naringana',    'ನರಿಂಗಾನ',      'dk',    '2027-01-16', '2027-01-17');
add('moodabidre',  'Moodabidre',   'ಮೂಡುಬಿದಿರೆ',   'dk',    '2027-01-23', '2027-01-24');
add('puttur',      'Puttur',       'ಪುತ್ತೂರು',      'dk',    '2027-01-30', '2027-01-31');
add('aikala',      'Aikala',       'ಐಕಳ',          'dk',    '2027-02-06', '2027-02-07');
add('jappi-mogaru','Jappi Mogaru', 'ಜಪ್ಪಿನಮೊಗರು',  'dk',    '2027-02-13', '2027-02-14');
add('addve',       'Addve',        'ಅಡ್ವೆ',        'udupi', '2027-02-20', '2027-02-21');
add('vamanjoor',   'Vamanjoor',    'ವಾಮಂಜೂರು',     'dk',    '2027-02-27', '2027-02-28');
add('yermal',      'Yermal',       'ಎರ್ಮಾಳ್',      'udupi', '2027-03-06', '2027-03-07');
add('bantwala',    'Bantwala',     'ಬಂಟ್ವಾಳ',      'dk',    '2027-03-13', '2027-03-14');
add('bangadi',     'Bangadi',      'ಬಂಗಾಡಿ',       'dk',    '2027-03-20', '2027-03-21');
add('uppinanagdy', 'Uppinanagdy',  'ಉಪ್ಪಿನಂಗಡಿ',   'dk',    '2027-03-27', '2027-03-28');
add('gurupura',    'Gurupura',     'ಗುರುಪುರ',      'dk',    '2027-04-03', '2027-04-04');
add('balkunje',    'Balkunje',     'ಬಾಳ್ಕುಂಜೆ',    'dk',    '2027-04-10', '2027-04-11');
add('harekala',    'Harekala',     'ಹರೇಕಳ',        'dk',    '2027-04-17', '2027-04-18');
add('badagabettu', 'Badagabettu',  'ಬಡಗಬೆಟ್ಟು',    'udupi', '2027-04-24', '2027-04-25');
add('kandandali',  'Kandandali',   'ಕಡಂದಲಿ',       'dk',    '2027-05-01', '2027-05-02');

// Winners for a completed event (example, remove the // marks and edit):
// EVENTS.filter(function (e) { return e.id === 'panapila'; })[0].winners = [
//   { category: { kn: 'ಹಗ್ಗ ಹಿರಿಯ', en: 'Hagga Senior' }, first: 'Name 1', second: 'Name 2' }
// ];