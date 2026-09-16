/* Trattoria Lunetta — the room, and the twenty tables in it.
   Every table has a name, a number of seats, and a history. */
(function () {
  'use strict';

  var TABLES = [
    { id: 1,  x: 790, y: 185, seats: 2, zone: 'By the door',
      name: 'The draught',
      story: 'Cold in January, but the first table to catch the smell of the kitchen.' },
    { id: 2,  x: 790, y: 285, seats: 2, zone: 'By the door',
      name: 'The waiting table',
      story: 'Where Nonna sat between services with a coffee and the crossword.' },
    { id: 3,  x: 140, y: 150, seats: 2, zone: 'Window bay',
      name: 'First light',
      story: 'Gets the morning sun through the glass. The only table Marco will eat at.' },
    { id: 4,  x: 250, y: 150, seats: 2, zone: 'Window bay',
      name: 'The newspaper',
      story: 'Aldo read the Gazzetta here every lunchtime for twenty-two years.' },
    { id: 5,  x: 360, y: 150, seats: 2, zone: 'Window bay',
      name: 'The proposal',
      story: 'Four proposals that we know of. Three of them said yes.' },
    { id: 6,  x: 470, y: 150, seats: 2, zone: 'Window bay',
      name: 'Rain watching',
      story: 'Nothing to recommend it except the view of the street in the rain.' },
    { id: 7,  x: 580, y: 150, seats: 2, zone: 'Window bay',
      name: 'The window',
      story: 'Gianni and Rosa, every Thursday, for thirty-one years. Still laid for two.' },
    { id: 8,  x: 140, y: 300, seats: 4, zone: 'The floor',
      name: 'The middle',
      story: 'Loud, central, and the first table we ever laid, in the spring of 1974.' },
    { id: 9,  x: 290, y: 300, seats: 4, zone: 'The floor',
      name: 'The birthday table',
      story: 'Close enough to the kitchen that the candles still arrive lit.' },
    { id: 10, x: 440, y: 300, seats: 4, zone: 'The floor',
      name: 'The quiet four',
      story: 'Far enough from the bar that you can hear each other properly.' },
    { id: 11, x: 590, y: 300, seats: 4, zone: 'The floor',
      name: 'The corner',
      story: 'Two walls and no passing traffic. Ask for it if you are arguing.' },
    { id: 12, x: 140, y: 410, seats: 4, zone: 'The back',
      name: 'The Bertoli table',
      story: 'Three generations of the same family, most Sundays since 1981.' },
    { id: 13, x: 290, y: 410, seats: 4, zone: 'The back',
      name: 'Four oclock',
      story: 'Where the staff eat before dinner service. Yours again from five.' },
    { id: 14, x: 440, y: 410, seats: 4, zone: 'The back',
      name: 'The understudy',
      story: 'The table we give away last, and the one people ask for first.' },
    { id: 15, x: 590, y: 410, seats: 6, zone: 'The back',
      name: 'The long table',
      story: 'Seats six, fits eight. It has never once been a quiet table.' },
    { id: 16, x: 790, y: 380, seats: 4, zone: 'By the pass',
      name: 'The pass',
      story: 'You can watch the kitchen work from here. Some people like that.' },
    { id: 17, x: 790, y: 470, seats: 4, zone: 'By the pass',
      name: 'The hot plate',
      story: 'Nearest the kitchen door, so the food arrives hottest at this one.' },
    { id: 18, x: 120, y: 478, seats: 1, zone: 'At the bar',
      name: 'First stool',
      story: 'For one, with a book. Nobody here will think anything of it.' },
    { id: 19, x: 200, y: 478, seats: 1, zone: 'At the bar',
      name: 'Second stool',
      story: 'Where Salvatore has had the same negroni since 1979.' },
    { id: 20, x: 285, y: 478, seats: 2, zone: 'At the bar',
      name: 'The wobble',
      story: 'This stool has always wobbled. We have decided it is character.' }
  ];

  var LUNCH  = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
  var DINNER = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
  var SUNDAY_LUNCH = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'];
  var PEAK = ['13:00', '13:30', '20:00', '20:30', '21:00'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var state = { date: null, time: null, party: 2, table: null, stage: 'pick' };

  var el = {
    dates:   document.getElementById('dates'),
    party:   document.getElementById('party'),
    times:   document.getElementById('times'),
    timeWrap:document.getElementById('time-step'),
    plan:    document.getElementById('plan'),
    panel:   document.getElementById('panel'),
    note:    document.getElementById('party-note')
  };
  if (!el.plan || !el.panel) return;

  /* --- a stable pseudo-random number from a string --------------------- */
  function rnd(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h / 4294967296;
  }

  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
           '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseIso(s) {
    var p = s.split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function longDate(s) {
    var d = parseIso(s);
    return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTH[d.getMonth()];
  }
  function isClosed(s) { return parseIso(s).getDay() === 1; }

  function servicesFor(s) {
    var day = parseIso(s).getDay();
    if (day === 1) return [];
    if (day === 0) return [{ label: 'Lunch only', times: SUNDAY_LUNCH }];
    return [{ label: 'Lunch', times: LUNCH }, { label: 'Dinner', times: DINNER }];
  }

  /* --- is this table free? --------------------------------------------- */
  function statusOf(t) {
    if (state.party > t.seats) return 'small';
    if (!state.date || !state.time) return 'free';
    var peak = PEAK.indexOf(state.time) > -1;
    return rnd(state.date + '|' + state.time + '|' + t.id) < (peak ? 0.52 : 0.28)
      ? 'taken' : 'free';
  }

  /* --- dates ------------------------------------------------------------ */
  function buildDates() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var html = '';
    for (var i = 0; i < 12; i++) {
      var d = new Date(today.getTime());
      d.setDate(today.getDate() + i);
      var s = iso(d);
      var shut = isClosed(s);
      html += '<button type="button" class="chip chip--date" data-date="' + s + '"' +
        (shut ? ' disabled title="We are closed on Mondays"' : '') +
        ' aria-pressed="false">' +
        '<span>' + (i === 0 ? 'Today' : DAY_SHORT[d.getDay()]) + '</span>' +
        '<b>' + d.getDate() + '</b>' +
        '<span>' + MONTH[d.getMonth()] + '</span>' +
        '</button>';
      if (!state.date && !shut) state.date = s;
    }
    el.dates.innerHTML = html;
  }

  /* --- times ------------------------------------------------------------ */
  function buildTimes() {
    var services = servicesFor(state.date);
    var html = '';
    services.forEach(function (svc) {
      html += '<div class="service-split"><p class="label">' + svc.label + '</p></div><div class="chips">';
      svc.times.forEach(function (t) {
        html += '<button type="button" class="chip" data-time="' + t + '" aria-pressed="false">' + t + '</button>';
      });
      html += '</div>';
    });
    el.times.innerHTML = html;

    var all = services.reduce(function (acc, s) { return acc.concat(s.times); }, []);
    if (all.indexOf(state.time) === -1) state.time = all.length ? all[0] : null;
  }

  /* --- the room --------------------------------------------------------- */
  function buildPlan() {
    var parts = [];
    TABLES.forEach(function (t) {
      var shape;
      if (t.seats === 1) {
        shape = '<circle class="tbl__shape" cx="' + t.x + '" cy="' + t.y + '" r="18"/>';
      } else if (t.seats === 2) {
        shape = '<rect class="tbl__shape" x="' + (t.x - 27) + '" y="' + (t.y - 27) +
                '" width="54" height="54" rx="3"/>';
      } else if (t.seats === 6) {
        shape = '<rect class="tbl__shape" x="' + (t.x - 62) + '" y="' + (t.y - 29) +
                '" width="124" height="58" rx="3"/>';
      } else {
        shape = '<rect class="tbl__shape" x="' + (t.x - 41) + '" y="' + (t.y - 29) +
                '" width="82" height="58" rx="3"/>';
      }
      parts.push(
        '<g class="tbl" data-id="' + t.id + '" role="button" tabindex="0">' +
        '<title></title>' + shape +
        '<text class="tbl__no" x="' + t.x + '" y="' + t.y + '">' + t.id + '</text>' +
        '</g>'
      );
    });
    document.getElementById('plan-tables').innerHTML = parts.join('');
  }

  function paintPlan() {
    TABLES.forEach(function (t) {
      var g = el.plan.querySelector('.tbl[data-id="' + t.id + '"]');
      if (!g) return;
      var st = statusOf(t);
      var out = st !== 'free';
      g.classList.toggle('is-out', out);
      g.classList.toggle('is-sel', state.table === t.id);
      g.setAttribute('tabindex', out ? '-1' : '0');
      g.setAttribute('aria-disabled', String(out));
      var why = st === 'small'
        ? 'seats ' + t.seats + ', too small for ' + state.party
        : st === 'taken' ? 'already booked at ' + state.time : 'free';
      var lbl = 'Table ' + t.id + ' — ' + t.name + ', ' + t.zone.toLowerCase() +
                ', seats ' + t.seats + '. ' + why;
      g.setAttribute('aria-label', lbl);
      g.querySelector('title').textContent = lbl;
    });
  }

  /* --- the panel -------------------------------------------------------- */
  var ARCH_SVG = '<svg viewBox="0 0 60 44" aria-hidden="true" focusable="false">' +
    '<path d="M6 42V24a24 24 0 0 1 48 0v18" fill="none" stroke="#6E2A24" stroke-width="2.4"/>' +
    '<path d="M30 42V4M30 8 8 24M30 8l22 16" fill="none" stroke="#C98A2E" stroke-width="1.6"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderPanel() {
    if (state.stage === 'done') return;

    if (state.party > 6) {
      el.panel.innerHTML =
        '<div class="panel__empty">' + ARCH_SVG +
        '<p>For a party of seven or more we lay the long table by hand. Call us on ' +
        '<a href="tel:+390655221974">06 5522 1974</a> and we will sort it out.</p></div>';
      return;
    }
    if (!state.table) {
      el.panel.innerHTML =
        '<div class="panel__empty">' + ARCH_SVG +
        '<p>Twenty tables, and every one of them has been somebody&rsquo;s favourite. Choose yours from the room.</p></div>';
      return;
    }

    var t = TABLES.filter(function (x) { return x.id === state.table; })[0];

    if (state.stage === 'details') {
      el.panel.innerHTML =
        '<div class="panel__top"><p class="label">Table ' + t.id + ' &middot; ' + esc(t.zone) + '</p>' +
        '<p class="panel__table">' + esc(t.name) + '</p></div>' +
        '<div class="panel__body"><form id="res-form" novalidate>' +
        '<div class="field"><label for="f-name">Name</label>' +
        '<input id="f-name" name="name" type="text" autocomplete="name" required></div>' +
        '<div class="field"><label for="f-email">Email</label>' +
        '<input id="f-email" name="email" type="email" autocomplete="email" required></div>' +
        '<div class="field"><label for="f-phone">Telephone</label>' +
        '<input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>' +
        '<div class="field"><label for="f-note">Anything we should know?</label>' +
        '<textarea id="f-note" name="note" placeholder="Allergies, a birthday, a pushchair&hellip;"></textarea></div>' +
        '<p class="field__err" id="f-err" role="alert"></p>' +
        '<button class="btn btn--solid" type="submit" style="width:100%">Confirm the table</button>' +
        '<button class="btn btn--ghost btn--sm" type="button" id="f-back" style="width:100%;margin-top:9px">Choose a different table</button>' +
        '</form></div>';
      wireForm();
      return;
    }

    el.panel.innerHTML =
      '<div class="panel__top"><p class="label">Table ' + t.id + ' &middot; ' + esc(t.zone) + '</p>' +
      '<p class="panel__table">' + esc(t.name) + '</p></div>' +
      '<div class="panel__body">' +
      '<p class="panel__story">&ldquo;' + esc(t.story) + '&rdquo;</p>' +
      '<dl class="panel__rows">' +
      '<div class="panel__row"><dt>Date</dt><dd>' + longDate(state.date) + '</dd></div>' +
      '<div class="panel__row"><dt>Time</dt><dd>' + state.time + '</dd></div>' +
      '<div class="panel__row"><dt>Party</dt><dd>' + state.party +
        (state.party === 1 ? ' person' : ' people') + '</dd></div>' +
      '<div class="panel__row"><dt>Seats</dt><dd>' + t.seats + '</dd></div>' +
      '</dl>' +
      '<button class="btn btn--solid" type="button" id="to-details" style="width:100%">Take this table</button>' +
      '</div>';

    var go = document.getElementById('to-details');
    if (go) go.addEventListener('click', function () { state.stage = 'details'; renderPanel(); });
  }

  function wireForm() {
    var form = document.getElementById('res-form');
    var back = document.getElementById('f-back');
    if (back) back.addEventListener('click', function () { state.stage = 'pick'; renderPanel(); });
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var err = document.getElementById('f-err');
      if (!name) { err.textContent = 'We need a name for the book.'; form.name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = 'That email does not look right.'; form.email.focus(); return;
      }
      err.textContent = '';
      confirmBooking(name);
    });
  }

  function confirmBooking(name) {
    var t = TABLES.filter(function (x) { return x.id === state.table; })[0];
    var ref = 'LUN-' + String(t.id).padStart(2, '0') + '-' +
      String(Math.floor(rnd(state.date + state.time + t.id + name) * 9000) + 1000);
    state.stage = 'done';
    el.panel.innerHTML =
      '<div class="panel__top"><p class="label">Booked</p>' +
      '<p class="panel__table">' + esc(t.name) + '</p></div>' +
      '<div class="panel__body"><div class="confirm">' +
      '<svg class="confirm__mark" viewBox="0 0 60 44" aria-hidden="true">' +
      '<path d="M6 42V24a24 24 0 0 1 48 0v18" fill="none" stroke="#6E2A24" stroke-width="2.4"/>' +
      '<path d="M18 26l8 8 16-18" fill="none" stroke="#4A5233" stroke-width="3" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<p class="panel__story">Thank you, ' + esc(name.split(' ')[0]) +
      '. Table ' + t.id + ' is yours.</p>' +
      '<p class="confirm__ref">' + ref + '</p></div>' +
      '<dl class="panel__rows">' +
      '<div class="panel__row"><dt>Date</dt><dd>' + longDate(state.date) + '</dd></div>' +
      '<div class="panel__row"><dt>Time</dt><dd>' + state.time + '</dd></div>' +
      '<div class="panel__row"><dt>Party</dt><dd>' + state.party +
        (state.party === 1 ? ' person' : ' people') + '</dd></div>' +
      '</dl>' +
      '<p class="panel__story" style="font-size:15px">We hold the table for fifteen minutes. ' +
      'If you are running late, telephone rather than worry.</p>' +
      '<button class="btn btn--ghost btn--sm" type="button" id="f-again" style="width:100%">Book another table</button>' +
      '</div>';
    var again = document.getElementById('f-again');
    if (again) again.addEventListener('click', function () {
      state.stage = 'pick'; state.table = null; paintPlan(); renderPanel();
    });
  }

  /* --- chip groups ------------------------------------------------------ */
  function markPressed(container, attr, value) {
    var chips = container.querySelectorAll('[' + attr + ']');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed',
        String(chips[i].getAttribute(attr) === String(value)));
    }
  }

  function refreshAll() {
    markPressed(el.dates, 'data-date', state.date);
    markPressed(el.times, 'data-time', state.time);
    markPressed(el.party, 'data-party', state.party);
    el.timeWrap.hidden = isClosed(state.date);
    el.note.textContent = state.party > 6
      ? 'Parties of seven or more are taken by telephone.'
      : '';
    if (state.table) {
      var t = TABLES.filter(function (x) { return x.id === state.table; })[0];
      if (!t || statusOf(t) !== 'free') { state.table = null; state.stage = 'pick'; }
    }
    paintPlan();
    renderPanel();
  }

  /* --- wire it up ------------------------------------------------------- */
  buildDates();
  buildTimes();
  buildPlan();

  el.dates.addEventListener('click', function (e) {
    var b = e.target.closest('[data-date]');
    if (!b || b.disabled) return;
    state.date = b.getAttribute('data-date');
    state.table = null; state.stage = 'pick';
    buildTimes();
    refreshAll();
  });

  el.times.addEventListener('click', function (e) {
    var b = e.target.closest('[data-time]');
    if (!b) return;
    state.time = b.getAttribute('data-time');
    state.stage = 'pick';
    refreshAll();
  });

  el.party.addEventListener('click', function (e) {
    var b = e.target.closest('[data-party]');
    if (!b) return;
    state.party = Number(b.getAttribute('data-party'));
    state.table = null; state.stage = 'pick';
    refreshAll();
  });

  function pick(id) {
    var t = TABLES.filter(function (x) { return x.id === id; })[0];
    if (!t || statusOf(t) !== 'free') return;
    state.table = id;
    state.stage = 'pick';
    paintPlan();
    renderPanel();
  }

  el.plan.addEventListener('click', function (e) {
    var g = e.target.closest('.tbl');
    if (g) pick(Number(g.getAttribute('data-id')));
  });
  el.plan.addEventListener('keydown', function (e) {
    var g = e.target.closest('.tbl');
    if (g && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      pick(Number(g.getAttribute('data-id')));
    }
  });

  refreshAll();
})();
