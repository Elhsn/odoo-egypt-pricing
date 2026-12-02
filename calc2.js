/* employees -> suggested light users, companies -> extra implementation hours */
(function () {
  var emp = document.getElementById('empInput');
  var comp = document.getElementById('compInput');
  var line = document.getElementById('compLine');
  var suggest = document.getElementById('lightSuggest');
  var apply = document.getElementById('applySuggest');
  var light = document.getElementById('lightInput');
  if (!emp || !comp) return;
  var en = document.documentElement.getAttribute('lang') === 'en';
  var HOUR_RATE = 1352, FX = 54.08;

  function suggestCount() {
    var e = Math.max(1, parseInt(emp.value, 10) || 1);
    var users = Math.max(1, parseInt((document.getElementById('usersInput') || {}).value, 10) || 1);
    var s = Math.round(e * 0.4);
    var cap = Math.max(0, e - users);
    return Math.min(s, cap);
  }
  function paintSuggest() {
    var e = Math.max(1, parseInt(emp.value, 10) || 1);
    var s = suggestCount();
    var o1 = document.getElementById('empOut'), o2 = document.getElementById('lightSuggestNum');
    if (o1) o1.textContent = e;
    if (o2) o2.textContent = s;
  }
  function paintComp() {
    var c = Math.max(1, parseInt(comp.value, 10) || 1);
    var extra = c - 1;
    var hours = extra * 14;
    var money = hours * HOUR_RATE;
    var fmt = function (n) { return n.toLocaleString('en-US'); };
    if (!line) return;
    if (extra === 0) {
      line.innerHTML = en
        ? 'One company: no extra implementation hours. Add a second company and the extra hours appear here.'
        : 'شركة واحدة: لا ساعات تنفيذ إضافية. أضف شركة ثانية وتظهر الساعات الإضافية هنا.';
      return;
    }
    line.innerHTML = en
      ? ('<b>' + c + '</b> companies means <b>' + extra + '</b> extra: <b>' + fmt(hours) + '</b> implementation hours, about <b>' + fmt(money) + ' EGP</b> at the Business hour rate. The licence itself stays the same.')
      : ('<b>' + c + '</b> شركة تعني <b>' + extra + '</b> إضافية: <b>' + fmt(hours) + '</b> ساعة تنفيذ، بنحو <b>' + fmt(money) + ' ج.م</b> بسعر ساعة باقة الأعمال. الترخيص نفسه لا يتغير.');
  }
  function refresh() { if (light) light.dispatchEvent(new Event('change', { bubbles: true })); }
  emp.addEventListener('input', paintSuggest);
  emp.addEventListener('change', paintSuggest);
  comp.addEventListener('input', function () { paintComp(); refresh(); });
  comp.addEventListener('change', function () { paintComp(); refresh(); });
  if (apply) apply.addEventListener('click', function () {
    if (!light) return;
    light.value = suggestCount();
    light.dispatchEvent(new Event('change', { bubbles: true }));
  });
  paintSuggest(); paintComp(); refresh();
  window.CALC2 = { suggest: suggestCount, companies: function () { return Math.max(1, parseInt(comp.value, 10) || 1); } };
})();
