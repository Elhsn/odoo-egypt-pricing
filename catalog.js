/* sector-driven Odoo app catalogue: preselects what a sector uses, keeps every manual tick */
(function () {
  var chips = document.querySelectorAll('#sectors .sector');
  var note = document.getElementById('sectorNote');
  var apps = [].slice.call(document.querySelectorAll('#apps .app'));
  if (!chips.length || !apps.length) return;
  var NOTES_ALL = {"ar": {"realestate": "ما يستخدمه المطوّر العقاري عادة: وحدات وإيجارات على Rental، ومشاريع ومستخلصات على Project وTimesheets، وتحصيل على Invoicing.", "trade": "ما يستخدمه الموزع عادة: شراء ومخزون وأسعار متعددة وتحصيل وأعمار ديون.", "retail": "ما تستخدمه سلسلة الفروع عادة: كاشير ومخزون فروع ومرتجعات وبيع أونلاين.", "manufacturing": "ما يستخدمه المصنع عادة: قوائم مواد ومسارات وتكلفة وجودة وصيانة.", "services": "ما تستخدمه شركة الخدمات عادة: مشاريع وساعات وخدمة عملاء وفوترة بالوقت.", "all": "كل تطبيقات أودو، بما فيها ما لا يستخدمه نشاطك افتراضيًا."}, "en": {"realestate": "What a developer usually runs: units and leases on Rental, projects and payment claims on Project and Timesheets, collection on Invoicing.", "trade": "What a distributor usually runs: buying, stock, price lists, collection and aging.", "retail": "What a branch chain usually runs: till, branch stock, returns and online selling.", "manufacturing": "What a plant usually runs: bills of materials, routings, cost, quality and maintenance.", "services": "What a services firm usually runs: projects, hours, helpdesk and time-based billing.", "all": "Odoo's full catalogue, including apps your sector does not use by default."}};
  var NOTES = (document.documentElement.getAttribute('lang') === 'en') ? NOTES_ALL.en : NOTES_ALL.ar;
  var auto = {};          /* apps this script ticked, and the user has not touched */
  var current = null;

  function sectorsOf(el) { return (el.getAttribute('data-sectors') || '').split(',').filter(Boolean); }
  function isOn(el) { var i = el.querySelector('input'); return !!(i && i.checked); }
  function setOn(el, on) {
    var i = el.querySelector('input');
    if (!i || i.checked === on) return false;
    i.checked = on;
    i.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }
  function paint(sector) {
    apps.forEach(function (el) {
      var id = el.getAttribute('data-app');
      var inSector = sector === 'all' || sectorsOf(el).indexOf(sector) > -1;
      var keep = inSector || isOn(el);
      el.classList.toggle('hide', !keep);
      el.classList.toggle('out-of-sector', !inSector && isOn(el));
    });
  }
  function pick(sector) {
    current = sector;
    chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-sector') === sector); });
    if (note) note.textContent = NOTES[sector] || NOTES.all;
    var defaults = {};
    if (sector !== 'all') {
      apps.forEach(function (el) {
        if (sectorsOf(el).indexOf(sector) > -1) defaults[el.getAttribute('data-app')] = true;
      });
    }
    /* untick only apps this script ticked and the user never touched */
    Object.keys(auto).forEach(function (id) {
      if (defaults[id]) return;
      var el = apps.filter(function (x) { return x.getAttribute('data-app') === id; })[0];
      if (el) setOn(el, false);
      delete auto[id];
    });
    Object.keys(defaults).forEach(function (id) {
      var el = apps.filter(function (x) { return x.getAttribute('data-app') === id; })[0];
      if (!el || isOn(el)) return;
      if (setOn(el, true)) auto[id] = true;
    });
    paint(sector);
    var u = document.getElementById('usersInput');
    if (u) u.dispatchEvent(new Event('change', { bubbles: true }));
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () { pick(c.getAttribute('data-sector')); });
  });
  /* the page ships with a sector already chosen: adopt it so the calculator sees it */
  var chipArr = [].slice.call(chips);
  var pre = chipArr.filter(function (c) { return c.classList.contains('on'); })[0] ||
            chipArr.filter(function (c) { return c.getAttribute('data-sector') === 'realestate'; })[0];
  if (pre) pick(pre.getAttribute('data-sector'));
  apps.forEach(function (el) {
    var i = el.querySelector('input');
    if (i) i.addEventListener('change', function () {
      delete auto[el.getAttribute('data-app')];
      if (current) paint(current);
    });
  });
  window.ODOO_CATALOG = { pick: pick, apps: apps, sector: function () { return current; } };
})();
