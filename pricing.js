/* أسعار صفحة مصر: ملف واحد لكل الأرقام والحسابات.
   القاعدة المعتمدة (قرار المستخدم، 2 ديسمبر 2026): سعر الشركة = سعر ترخيص أودو المعلن لنفس عدد المستخدمين، دون إضافة.
   المصدر: odoo.com/pricing كما ظهر من مصر (24 إلى 28 نوفمبر 2026)، الدفع السنوي، السعر المعتاد بعد السنة الأولى.
   أودو تصدر فواتيرها لمصر بالدولار، والتحويل بسعر الصرف المعلن تحت. */

window.PRICING = {
  meta: {
    version: "2026-12-02",
    vatRate: 0.14,
    fx: 54.08,
    fxDate: "2 ديسمبر 2026",
    fxSource: "open.er-api.com",
    rule: 0,  /* لا زيادة على سعر أودو المعلن */
    roundTo: 5000
  },

  odoo: {
    standard: { first: 7.25, after: 8.95 },
    custom: { first: 13.40, after: 16.40 },
    light: 2.90,
    readDate: "24 إلى 28 نوفمبر 2026"
  },

  bands: [
    { id: "b5", cap: 5, companies: 1 },
    { id: "b10", cap: 10, companies: 1 },
    { id: "b20", cap: 20, companies: 2 },
    { id: "b30", cap: 30, companies: 3 },
    { id: "b50", cap: 50, companies: 4 },
    { id: "b75", cap: 75, companies: 5 },
    { id: "b150", cap: 150, companies: 10 },
    { id: "b300", cap: 151, companies: "∞", from: true }
  ],

  /* باقات التنفيذ: الساعات × سعر الساعة (30 دولارًا = 1,622.4 ج.م، 25 دولارًا = 1,352 ج.م) */
  hourly: 1622.4,
  supportHourly: 811.2,
  packages: [
    { id: "quick", hours: 120, rate: 1622.4, fitsCap: 10, goLiveDays: 21 },
    { id: "business", hours: 200, rate: 1352, fitsCap: 75, goLiveDays: 45 },
    { id: "factory", hours: 267, rate: 1352, fitsCap: 75, goLiveDays: 70 },
    { id: "scale", hours: null, fitsCap: 9999, goLiveDays: null }
  ],
  discovery: 25000,

  extras: [
    { id: "mfg", hours: 50 },
    { id: "acc", hours: 32 },
    { id: "inv", hours: 24 },
    { id: "hr", hours: 24 },
    { id: "web", hours: 24 },
    { id: "crm", hours: 16 },
    { id: "pos", hours: 16 },
    { id: "prj", hours: 16 }
  ],

  supportPacks: [10, 25, 50],

  /* مستويات الدعم: سعر الساعة = 811 ج.م × المعامل */
  supportSla: [
    { id: "std", mult: 1, rate: 811.2 },
    { id: "pri", mult: 1.25, rate: 1014 },
    { id: "crit", mult: 1.5, rate: 1216.8 }
  ]
};
