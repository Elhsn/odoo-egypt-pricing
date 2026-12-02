(function () {
  var P = window.PRICING;
  var LANG = (document.documentElement.lang || 'ar').indexOf('en') === 0 ? 'en' : 'ar';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var nf = new Intl.NumberFormat('en-US');
  var money = function (n) { return nf.format(Math.round(n)); };

  var S = {
    ar: {
      cur: 'ج.م', noMarkup: 'بدون زيادة', year: 'في السنة', yearShort: 'سنة', oneTime: 'مرة واحدة', month: 'شهريًا',
      vat: 'مع ضريبة 14%', from: 'من ', users: 'مستخدم',
      bands: { b5: 'حتى 5 مستخدمين يوميًا', b10: 'حتى 10 مستخدمين', b20: 'حتى 20 مستخدمًا', b30: 'حتى 30 مستخدمًا', b50: 'حتى 50 مستخدمًا', b75: 'حتى 75 مستخدمًا', b150: 'حتى 150 مستخدمًا', b300: 'من 151 إلى 300' },
      pkgs: {
        quick: { name: 'الانطلاق', fits: 'حتى 10 مستخدمين', scope: 'مستودع واحد، محاسبة وضريبة وفاتورة إلكترونية شغالة، 3 جلسات تدريب، نماذج طباعة قياسية' },
        business: { name: 'الأعمال', fits: 'حتى 75 مستخدمًا', scope: 'تعدد المستودعات والموافقات، CRM، الموارد البشرية والرواتب، سنة تاريخ من النظام القديم، 6 جلسات، نموذجا طباعة' },
        factory: { name: 'المصنع', fits: 'حتى 75 مستخدمًا مع التصنيع', scope: 'نطاق الأعمال زائدًا حتى 300 قائمة مواد، مسارات التشغيل، فحوص الجودة، التشغيل لدى الغير، 8 جلسات' },
        scale: { name: 'التوسع', fits: 'أكثر من 76 مستخدمًا', scope: 'يُقدَّر بعد استكشاف مدفوع بـ 25,000 ج.م، يُخصم كاملًا من سعر الباقة' }
      },
      extras: { mfg: 'التصنيع وقوائم المواد والجودة', acc: 'المحاسبة والفاتورة الإلكترونية', inv: 'المخزون والمشتريات', hr: 'الموارد البشرية والرواتب', web: 'الموقع والتجارة الإلكترونية', crm: 'المبيعات وCRM', pos: 'نقاط البيع', prj: 'المشاريع وخدمة العملاء' },
      exact: {
        same: 'عددك مطابق لسقف الشريحة، فسعر أودو المعلن للسنة الأولى وسعر الشريحة واحد.',
        line: 'عددك: {u} مستخدمًا. بسعر أودو المعلن للسنة الأولى لنفس العدد = <b>{a} {cur}</b> في السنة الأولى. الشريحة التي تندرج تحتها (حتى {cap}) = <b>{b} {cur}</b>. الفرق <b>{d} {cur}</b> مقابل إدارة الاشتراك والدعم بالعربية بدل التعامل مع أودو مباشرة.'
      },
      planA: {
        title: 'سعر الشركة', sub: 'سعر واحد لكل الشركة: ترخيص أودو بسعره المعلن للسنة الأولى، بلا أي زيادة',
        lightRow: 'مستخدمون خفيفون',
        licRow: 'ترخيص أودو (السنة الأولى، السعر المعلن)', renewRow: 'التجديد من السنة الثانية (ترخيص + خفيف، بلا تنفيذ)', diffMore: 'نفس السعر المعلن على odoo.com لنفس العدد، بلا زيادة',
        subRow: 'الاشتراك السنوي', pkgRow: 'التنفيذ: باقة', compRow: 'الشركات المشمولة',
        first: 'السنة الأولى كاملة', withVat: 'مع ضريبة القيمة المضافة 14%',
        usersIncluded: 'المستخدمون المشمولون', perUser: 'للمستخدم شهريًا'
      },
      planB: {
        title: 'تفصيل التكلفة', sub: 'ترخيص أودو بسعرها + تنفيذ بسعر ثابت + دعم بالساعة',
        licRow: 'ترخيص أودو Standard (السنة الأولى)', licBasis: '7.25$ × 12 شهرًا × 54.08',
        lightRow: 'مستخدمون خفيفون (2.90$)', lightBasis: '2.90$ × 12 شهرًا × 54.08',
        pkgRow: 'تنفيذ ديجيتال إيكونوميكس: باقة', pkgBasis: 'الساعات × 1,622 ج.م',
        first: 'السنة الأولى كاملة', withVat: 'مع ضريبة القيمة المضافة 14%',
        nextYear: 'السنة الثانية (بلا تنفيذ): الترخيص بالسعر المعتاد + الدعم',
        supportRow: 'دعم إضافي (اختياري)'
      },
      tables: {
        aHead: ['المستخدمون يوميًا', 'الشركات', 'سعر الشركة في السنة', 'مع الضريبة', 'للمستخدم شهريًا', 'المستخدم الخفيف في السنة', 'الزيادة على سعر أودو'],
        bHead: ['المستخدمون', 'ترخيص أودو Standard في السنة', 'ترخيص Custom في السنة', 'التنفيذ المقترح', 'السنة الأولى كاملة', 'مع الضريبة'],
        pkgHead: ['الباقة', 'السعر', 'الساعات', 'سعر الساعة', 'تناسب', 'التشغيل', 'أهم ما فيها'],
        extraHead: ['مجموعة التطبيقات', 'الساعات', 'السعر'],
        supHead: ['حزمة الدعم', 'السعر', 'ما يعادلها']
      }
    },
    en: {
      cur: 'EGP', noMarkup: 'none', year: 'a year', yearShort: 'year', oneTime: 'one-time', month: 'a month',
      vat: 'with 14% VAT', from: 'from ', users: 'users',
      bands: { b5: 'Up to 5 daily users', b10: 'Up to 10 daily users', b20: 'Up to 20 daily users', b30: 'Up to 30 daily users', b50: 'Up to 50 daily users', b75: 'Up to 75 daily users', b150: 'Up to 150 daily users', b300: '151 to 300 users' },
      pkgs: {
        quick: { name: 'QuickStart', fits: 'Up to 10 users', scope: 'One warehouse, accounting, tax and e-invoicing live, 3 training sessions, standard print formats' },
        business: { name: 'Business', fits: 'Up to 75 users', scope: 'Multi-warehouse and approvals, CRM, HR and payroll, one year of old history, 6 sessions, 2 print formats' },
        factory: { name: 'Factory', fits: 'Up to 75 users with manufacturing', scope: 'Business scope plus up to 300 BOMs, routings, quality checks, subcontracting, 8 sessions' },
        scale: { name: 'Scale', fits: 'More than 76 users', scope: 'Scoped after a paid EGP 25,000 discovery, credited in full against the package' }
      },
      extras: { mfg: 'Manufacturing, BOMs and quality', acc: 'Accounting and e-invoicing', inv: 'Inventory and purchase', hr: 'HR and payroll', web: 'Website and eCommerce', crm: 'Sales and CRM', pos: 'Point of sale', prj: 'Projects and helpdesk' },
      exact: {
        same: "Your count sits exactly on the band ceiling, so Odoo's published first-year price and the band price are the same.",
        line: "Your count: {u} users. At Odoo's published first-year price that is <b>{a} {cur}</b> a year. The band you fall in (up to {cap}) is <b>{b} {cur}</b>. The difference of <b>{d} {cur}</b> covers managing the subscription and Arabic support instead of dealing with Odoo directly."
      },
      planA: {
        title: 'Company price', sub: "One price for the whole company: Odoo's licence at its published first-year price, no markup",
        lightRow: 'Light users',
        licRow: 'Odoo licence (year one, published price)', renewRow: 'Renewal from year two (licence + light users, no go-live)', diffMore: 'The same price as on odoo.com for the same users, no markup',
        subRow: 'Yearly subscription', pkgRow: 'Go-live:', compRow: 'Companies included',
        first: 'First year, all in', withVat: 'With 14% VAT',
        usersIncluded: 'Users included', perUser: 'per user a month'
      },
      planB: {
        title: 'Cost breakdown', sub: "Odoo's own licence + a fixed-price go-live + support by the hour",
        licRow: 'Odoo Standard licence (year one)', licBasis: '$7.25 x 12 months x 54.08',
        lightRow: 'Light users ($2.90)', lightBasis: '$2.90 x 12 months x 54.08',
        pkgRow: 'Digital Economics go-live:', pkgBasis: 'hours x EGP 1,622',
        first: 'First year, all in', withVat: 'With 14% VAT',
        nextYear: 'Year two (no go-live): licence at list price + support',
        supportRow: 'Extra support (optional)'
      },
      tables: {
        aHead: ['Daily users', 'Companies', 'Company price a year', 'With VAT', 'Per user a month', 'Light user a year', 'Markup over Odoo'],
        bHead: ['Users', 'Odoo Standard a year', 'Odoo Custom a year', 'Suggested go-live', 'First year, all in', 'With VAT'],
        pkgHead: ['Package', 'Price', 'Hours', 'Hourly rate', 'Fits', 'Go-live', 'Scope highlights'],
        extraHead: ['App family', 'Hours', 'Price'],
        supHead: ['Support pack', 'Price', 'Hour equivalent']
      }
    }
  }[LANG];

  var M = P.meta;
  function round5(n) { return Math.round(n / M.roundTo) * M.roundTo; }
  function round1k(n) { return Math.round(n / 1000) * 1000; }
  function odooAnnual(cap, plan, which) {
    var rate = P.odoo[plan || 'standard'][which || 'after'];
    return rate * 12 * cap * M.fx;
  }
  /* سعر الشركة = سعر ترخيص أودو المعلن لنفس العدد، بلا أي زيادة */
  function priceA(cap) { return odooAnnual(cap, 'standard', 'first'); }
  function lightRate() { return P.odoo.light * 12 * M.fx; }
  function lightTotal() { return (state.light || 0) * lightRate(); }
  function bandFor(users) {
    for (var i = 0; i < P.bands.length; i++) if (users <= P.bands[i].cap) return P.bands[i];
    return P.bands[P.bands.length - 1];
  }
  function pkgFor(users, hasMfg) {
    if (users > 75) return P.packages[3];
    if (hasMfg) return P.packages[2];
    if (users <= 10) return P.packages[0];
    return P.packages[1];
  }
  function pkgPrice(p) { return p.hours ? round5(p.hours * (p.rate || P.hourly)) : null; }

  var state = { users: 10, light: 0, apps: ['accounting', 'inventory'], layout: 'a' };

  (function () {
    var q = new URLSearchParams(location.search);
    if (q.get('u')) state.users = Math.max(1, Math.min(300, parseInt(q.get('u'), 10) || 10));
    if (q.get('l')) state.light = Math.max(0, Math.min(500, parseInt(q.get('l'), 10) || 0));
    if (q.get('apps')) state.apps = q.get('apps').split(',').filter(Boolean);
    if (q.get('layout')) state.layout = q.get('layout') === 'b' ? 'b' : 'a';
  })();

  $$('#apps .app').forEach(function (el) {
    var on = state.apps.indexOf(el.getAttribute('data-app')) > -1;
    el.classList.toggle('on', on);
    $('input', el).checked = on;
    $('input', el).addEventListener('change', function (e) {
      var id = el.getAttribute('data-app');
      el.classList.toggle('on', e.target.checked);
      if (e.target.checked) { if (state.apps.indexOf(id) < 0) state.apps.push(id); }
      else state.apps = state.apps.filter(function (a) { return a !== id; });
      render();
    });
  });

  var range = $('#usersRange'), num = $('#usersInput');
  function setUsers(v) {
    v = Math.max(1, Math.min(300, parseInt(v, 10) || 1));
    state.users = v; if (range) range.value = v; if (num) num.value = v; render();
  }
  if (range) range.addEventListener('input', function () { setUsers(range.value); });
  if (num) num.addEventListener('change', function () { setUsers(num.value); });

  var lightIn = $('#lightInput');
  function setLight(v) {
    state.light = Math.max(0, Math.min(500, parseInt(v, 10) || 0));
    if (lightIn) lightIn.value = state.light;
    render();
  }
  if (lightIn) { lightIn.value = state.light; lightIn.addEventListener('change', function () { setLight(lightIn.value); }); }

  /* layout tabs */
  $$('[data-layout-tab]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      state.layout = b.getAttribute('data-layout-tab');
      $$('[data-layout-tab]').forEach(function (x) { x.classList.toggle('active', x === b); });
      $$('[data-layout-block]').forEach(function (x) {
        x.style.display = x.getAttribute('data-layout-block') === state.layout ? '' : 'none';
      });
      render();
    });
  });
  $$('[data-layout-tab]').forEach(function (x) {
    x.classList.toggle('active', x.getAttribute('data-layout-tab') === state.layout);
  });
  $$('[data-layout-block]').forEach(function (x) {
    x.style.display = x.getAttribute('data-layout-block') === state.layout ? '' : 'none';
  });

  function render() {
    var u = state.users, band = bandFor(u), hasMfg = state.apps.indexOf('manufacturing') > -1;
    var pkg = pkgFor(u, hasMfg), pp = pkgPrice(pkg);
    var plan = state.layout === 'a' ? S.planA : S.planB;

    /* plan card */
    var title = $('#planTitle'), sub = $('#planSub'), rows = $('#planRows'), total = $('#planTotal'), foot = $('#planFoot');
    if (state.layout === 'a') {
      var pa = priceA(band.cap);
      var lt = lightTotal();
      var aSum = pa + lt;
      title.textContent = S.bands[band.id];
      sub.textContent = S.planA.sub;
      rows.innerHTML =
        row(S.planA.licRow, (band.from ? S.from : '') + money(pa) + ' ' + S.cur + ' ' + S.year, true) +
        (state.light > 0 ? row(S.planA.lightRow + ' (' + state.light + ' × ' + money(lightRate()) + ')', money(lt) + ' ' + S.cur) : '') +
        row(S.planA.pkgRow + ' ' + S.pkgs[pkg.id].name, (pp ? money(pp) : '—') + ' ' + S.cur) +
        row(S.planA.compRow, band.companies) +
        row(S.planA.renewRow, money(odooAnnual(band.cap, 'standard', 'after') + lt) + ' ' + S.cur, true);
      total.innerHTML =
        '<div><span>' + S.planA.first + '</span><span class="big">' + money(aSum + (pp || 0)) + ' ' + S.cur + '</span></div>' +
        '<div><span>' + S.planA.withVat + '</span><span>' + money((aSum + (pp || 0)) * (1 + M.vatRate)) + ' ' + S.cur + '</span></div>';
      $('#planPrice').textContent = (band.from ? S.from : '') + money(aSum);
      $('#planDiff').textContent = S.planA.diffMore;
    } else {
      var lt = lightTotal();
      var lic = P.odoo.standard.first * 12 * u * M.fx + lt;
      var licAfter = P.odoo.standard.after * 12 * u * M.fx + lt;
      title.textContent = u + ' ' + S.users;
      sub.textContent = S.planB.sub;
      rows.innerHTML =
        row(S.planB.licRow, money(P.odoo.standard.first * 12 * u * M.fx) + ' ' + S.cur, S.planB.licBasis) +
        (state.light > 0 ? row(S.planB.lightRow + ' (' + state.light + ' × ' + money(lightRate()) + ')', money(lt) + ' ' + S.cur, S.planB.lightBasis) : '') +
        row(S.planB.pkgRow + ' ' + S.pkgs[pkg.id].name, (pp ? money(pp) : '—') + ' ' + S.cur, S.planB.pkgBasis) +
        row(S.planB.nextYear, money(licAfter) + ' ' + S.cur);
      total.innerHTML =
        '<div><span>' + S.planB.first + '</span><span class="big">' + money(lic + (pp || 0)) + ' ' + S.cur + '</span></div>' +
        '<div><span>' + S.planB.withVat + '</span><span>' + money((lic + (pp || 0)) * (1 + M.vatRate)) + ' ' + S.cur + '</span></div>';
      $('#planPrice').textContent = money(lic + (pp || 0));
      $('#planDiff').textContent = S.planB.sub;
    }

    /* A table */
    var at = $('#bandsTable tbody');
    if (at) {
      at.innerHTML = '';
      P.bands.forEach(function (b) {
        var p = priceA(b.cap);
        at.innerHTML += '<tr><td><b>' + S.bands[b.id] + '</b></td><td>' + b.companies + '</td>' +
          '<td><b>' + (b.from ? S.from : '') + money(p) + '</b></td>' +
          '<td>' + money(p * (1 + M.vatRate)) + '</td>' +
          '<td><span class="pp">' + money(p / b.cap / 12) + '</span></td>' +
          '<td>' + money(lightRate()) + '</td>' +
          '<td>' + S.noMarkup + '</td></tr>';
      });
    }

    /* exact-count line under the band table */
    var ex = $('#exactLine');
    if (ex) {
      var exact = odooAnnual(u, 'standard', 'first'), bp = priceA(band.cap);
      if (band.from || u === band.cap) {
        ex.innerHTML = S.exact.same;
      } else {
        ex.innerHTML = S.exact.line
          .replace('{u}', u).replace('{a}', money(exact))
          .replace('{cap}', band.cap).replace('{b}', money(bp))
          .replace('{d}', money(bp - exact))
          .replace(/{cur}/g, S.cur);
      }
    }

    /* B table */
    var bt = $('#licenceTable tbody');
    if (bt) {
      bt.innerHTML = '';
      P.bands.forEach(function (b) {
        var std = odooAnnual(b.cap, 'standard', 'first');
        var cus = odooAnnual(b.cap, 'custom', 'first');
        var p = pkgFor(b.cap, false), pp2 = pkgPrice(p);
        var est = (LANG === 'ar' ? 'يُقدَّر بعد الاستكشاف' : 'scoped after discovery');
        bt.innerHTML += '<tr><td><b>' + (b.from ? S.from : '') + b.cap + '</b></td>' +
          '<td>' + money(std) + '</td><td>' + money(cus) + '</td>' +
          '<td>' + S.pkgs[p.id].name + (pp2 ? ' — ' + money(pp2) : '') + '</td>' +
          '<td><b>' + (pp2 ? money(std + pp2) : est) + '</b></td>' +
          '<td>' + (pp2 ? money((std + pp2) * (1 + M.vatRate)) : '—') + '</td></tr>';
      });
    }

    /* packages */
    var pt = $('#packagesTable tbody');
    if (pt) {
      pt.innerHTML = '';
      P.packages.forEach(function (p) {
        var pr = pkgPrice(p), t = S.pkgs[p.id];
        pt.innerHTML += '<tr><td><b>' + t.name + '</b></td>' +
          '<td><b>' + (pr ? money(pr) : S.from + money(P.discovery)) + ' ' + S.cur + '</b></td>' +
          '<td>' + (p.hours ? p.hours : '—') + '</td>' +
          '<td>' + (p.rate ? '$' + Math.round(p.rate / M.fx) : '—') + '</td><td>' + t.fits + '</td>' +
          '<td>' + (p.goLiveDays ? p.goLiveDays + (LANG === 'ar' ? ' يومًا' : ' days') : '—') + '</td>' +
          '<td>' + t.scope + '</td></tr>';
      });
    }

    /* extras */
    var et = $('#extrasTable tbody');
    if (et) {
      et.innerHTML = '';
      P.extras.forEach(function (x) {
        et.innerHTML += '<tr><td>' + S.extras[x.id] + '</td><td>' + x.hours + '</td><td>' + money(round5(x.hours * P.hourly)) + ' ' + S.cur + '</td></tr>';
      });
    }

    /* support packs */
    var st = $('#supportTable tbody');
    if (st) {
      st.innerHTML = '';
      P.supportPacks.forEach(function (h) {
        st.innerHTML += '<tr><td>' + h + (LANG === 'ar' ? ' ساعة' : ' hours') + '</td><td>' + money(round1k(h * P.supportHourly)) + ' ' + S.cur + '</td><td>' + money(P.supportHourly) + ' ' + S.cur + ' / ' + (LANG === 'ar' ? 'ساعة' : 'hour') + '</td></tr>';
      });
    }
  }

  function row(label, value, muted) {
    return '<div class="row"><span' + (muted ? ' class="muted"' : '') + '>' + label + '</span><b>' + value + '</b></div>';
  }

  var fxEl = $('#fx'); if (fxEl) fxEl.textContent = M.fx.toFixed(2);
  var lrEl = $('#lightRate'); if (lrEl) lrEl.textContent = money(lightRate());
  $$('.lr').forEach(function (x) { x.textContent = money(lightRate()); });
  setUsers(state.users);
})();
