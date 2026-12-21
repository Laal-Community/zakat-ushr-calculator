/* ماشین حساب زکات و عشر — Laal Community
   بدون سرور و بدون کتابخانه؛ اطلاعات فقط در همین مرورگر ذخیره می‌شود. */
(() => {
  'use strict';

  // ---------- ثابت‌های فقهی (حنفی) ----------
  const NISAB_SILVER_G = 612.36;   // ۲۰۰ درهم
  const NISAB_GOLD_G = 87.48;      // ۲۰ مثقال
  const ZAKAT_RATE = 0.025;        // ۲٫۵٪
  const USHR_RATES = { rain: 0.10, cost: 0.05, both: 0.075 };
  const USHR_NISAB_KG = 653;       // ۵ وسق، فقط برای نظر دوم

  const STORE_KEY = 'dari-zakat-ushr:v1';

  // ---------- متن‌ها ----------
  const I18N = {
    fa: {
      title: 'ماشین حساب زکات و عشر',
      desc: 'ماشین حساب رایگان زکات مال و عشر زراعت بر پایهٔ فقه حنفی، به زبان دری و پشتو.',
      lead: 'زکات مال و عشر زراعت را ساده و بر پایهٔ فقه حنفی حساب کنید.',
      langAria: 'زبان',
      tabZakat: 'زکات مال',
      tabUshr: 'عشر زراعت',
      currency: 'واحد پول',
      cur_AFN: 'افغانی', cur_USD: 'دالر امریکایی', cur_PKR: 'روپیهٔ پاکستانی', cur_EUR: 'یورو',
      uG: 'گرام', uKg: 'کیلوگرام',
      metalGold: 'طلا', metalSilver: 'نقره',

      gAssets: 'دارایی‌ها',
      cash: 'پول نقد و پس‌انداز بانکی',
      trade: 'مال تجارت',
      tradeHint: 'ارزش بازاری اجناس برای فروش، نه قیمت خرید.',
      recv: 'طلب‌های قابل وصول',
      recvHint: 'فقط پولی که مطمئن هستید برمی‌گردد.',
      gMetals: 'طلا و نقره',
      metalsHint: 'زیورات و سکه‌ها هم شامل است؛ وزن خالص را بنویسید.',
      goldG: 'وزن طلا',
      silverG: 'وزن نقره',
      gPrices: 'قیمت امروز',
      pricesHint: 'قیمت بازار شهر خود را برای امروز بنویسید.',
      goldPrice: 'قیمت هر گرام طلا',
      silverPrice: 'قیمت هر گرام نقره',
      gConditions: 'قرض و شرایط',
      debts: 'قرض‌های فوری',
      debtsHint: 'قرض‌هایی که موعد پرداخت‌شان رسیده یا به‌زودی می‌رسد.',
      basis: 'معیار نصاب',
      basisSilver: 'نقره (پیشنهادی): ۶۱۲٫۳۶ گرام',
      basisGold: 'طلا: ۸۷٫۴۸ گرام',
      hawl: 'یک سال قمری بر این مال گذشته است',

      rTotal: 'مجموع دارایی',
      rDebts: 'قرض فوری',
      rNet: 'دارایی خالص',
      rNisabSilver: 'نصاب (۶۱۲٫۳۶ گرام نقره)',
      rNisabGold: 'نصاب (۸۷٫۴۸ گرام طلا)',
      rZakatDue: 'زکات واجب',
      sEmpty: 'ارزش‌ها را وارد کنید تا نتیجه نمایش داده شود.',
      sNeedPrice: 'برای ادامه، قیمت هر گرام {metal} را وارد کنید.',
      sBelow: 'دارایی شما کمتر از نصاب است؛ زکات واجب نیست.',
      sNoHawl: 'تا یک سال قمری کامل نشود، زکات واجب نمی‌شود.',
      sDue: 'زکات بر شما واجب است.',

      gHarvest: 'محصول',
      harvest: 'مقدار محصول',
      pricePerKg: 'قیمت هر کیلوگرام (اختیاری)',
      gIrrig: 'نوع آبیاری',
      irrRain: 'باران، رود، چشمه یا کاریز (بدون هزینه) — ۱۰٪',
      irrCost: 'چاه، موتور یا پمپ (با هزینه و زحمت) — ۵٪',
      irrBoth: 'هر دو به‌طور مساوی — ۷٫۵٪',
      gOpinion: 'نظر فقهی دربارهٔ نصاب',
      opHanafi: 'حنفی (امام ابوحنیفه): نصاب ندارد',
      opJumhur: 'نظر دیگر فقها: نصاب ۵ وسق (حدود ۶۵۳ کیلوگرام)',
      rHarvest: 'مقدار محصول',
      rRate: 'نرخ عشر',
      rNisabKg: 'نصاب',
      rUshrKg: 'مقدار عشر',
      rValue: 'ارزش پولی عشر',
      rUshrDue: 'عشر واجب',
      uEmpty: 'مقدار محصول را وارد کنید تا نتیجه نمایش داده شود.',
      uBelow: 'مقدار محصول کمتر از نصاب است؛ عشر واجب نیست.',
      uDue: 'عشر بر محصول شما واجب است.',

      copy: 'کاپی نتیجه',
      reset: 'پاک‌کردن',
      copied: 'کاپی شد',
      copyFooter: 'لعل کامیونیتی — Laal Community',

      notesTitle: 'نکته‌ها و توضیحات',
      notes: [
        'این ابزار فقط برای راهنمایی است. در مسائل پیچیده از عالم دین یا مفتی معتبر بپرسید.',
        'زکات مال ۲٫۵٪ دارایی خالصی است که از نصاب بیشتر باشد و یک سال قمری بر آن بگذرد.',
        'در فقه حنفی برای پول، مال تجارت و ترکیب آن‌ها با طلا و نقره، نصاب نقره پیشنهاد می‌شود؛ چون به نفع نیازمندان است.',
        'عشر بر محصول زمین است و سال قمری ندارد؛ هر بار که محصول برداشت شود، واجب می‌شود.',
        'امام ابوحنیفه برای عشر نصاب را شرط نمی‌داند؛ بعضی فقهای دیگر نصاب ۵ وسق را شرط می‌دانند.',
        'زکات چهارپایان (گوسفند، گاو، شتر) در این ابزار شامل نیست.',
        'مصارف زکات هشت‌گانه است؛ مانند فقیران، مسکینان و وام‌داران (سورهٔ توبه، آیهٔ ۶۰).',
        'قیمت‌ها را خودتان وارد می‌کنید و اطلاعات شما فقط در همین دستگاه می‌ماند؛ به جایی فرستاده نمی‌شود.'
      ],
      install: 'دانلود',
      installTitle: 'نصب ماشین حساب روی صفحهٔ اصلی',
      installOffline: 'بعد از نصب، ماشین حساب بدون انترنت هم کار می‌کند.',
      installed: 'ماشین حساب نصب شد',
      close: 'بستن',
      bannerText: 'ماشین حساب زکات را روی صفحهٔ اصلی نصب کنید؛ بدون انترنت هم کار می‌کند.',
      bannerBtn: 'نصب',
      later: 'بعداً',
      shareHere: 'دکمهٔ اشتراک‌گذاری اینجاست',
      profileHint: 'راه دوم (بدون منوی اشتراک‌گذاری): یک پروفایل کوچک دانلود کنید، بعد در Settings روی «Profile Downloaded» بزنید و Install کنید. آیکن خودش به صفحهٔ اصلی اضافه می‌شود. این پروفایل فقط یک میان‌بر می‌سازد و هیچ تنظیمی را تغییر نمی‌دهد.',
      profileBtn: 'نصب با پروفایل',
      stepsIOS: ['در سفاری، دکمهٔ «اشتراک‌گذاری» (مربع با تیر رو به بالا) را بزنید.', 'گزینهٔ «Add to Home Screen» را انتخاب کنید.', 'در بالا «Add» را بزنید.'],
      stepsIOSOther: ['این صفحه را در سفاری باز کنید؛ در آیفون فقط سفاری می‌تواند برنامه را نصب کند.', 'دکمهٔ «اشتراک‌گذاری» را بزنید و «Add to Home Screen» را انتخاب کنید.'],
      stepsOther: ['منوی مرورگر (⋮) را باز کنید.', 'گزینهٔ «Install app» یا «Add to Home screen» را انتخاب کنید.'],
      footer: 'ساخته‌شده توسط لعل کامیونیتی'
    },

    ps: {
      title: 'د زکات او عشر محاسبه',
      desc: 'د حنفي فقهې پر بنسټ د مال د زکات او کرنې د عشر وړیا محاسبه، په دري او پښتو ژبو.',
      lead: 'د مال زکات او د کرنې عشر د حنفي فقهې پر بنسټ په ساده ډول حساب کړئ.',
      langAria: 'ژبه',
      tabZakat: 'د مال زکات',
      tabUshr: 'د کرنې عشر',
      currency: 'د پیسو واحد',
      cur_AFN: 'افغانۍ', cur_USD: 'امریکايي ډالر', cur_PKR: 'د پاکستان روپۍ', cur_EUR: 'یورو',
      uG: 'ګرام', uKg: 'کیلوګرام',
      metalGold: 'سره زرو', metalSilver: 'سپین زرو',

      gAssets: 'شتمني',
      cash: 'نغدې پیسې او د بانک پس‌انداز',
      trade: 'د سوداګرۍ مال',
      tradeHint: 'د پلورلو توکو بازاري ارزښت، نه د اخیستلو بیه.',
      recv: 'د ترلاسه کېدو وړ پور',
      recvHint: 'یوازې هغه پیسې چې ډاډه یاست بیرته راځي.',
      gMetals: 'سره زر او سپین زر',
      metalsHint: 'زیورات او سکې هم پکې شاملې دي؛ خالص وزن ولیکئ.',
      goldG: 'د سره زرو وزن',
      silverG: 'د سپین زرو وزن',
      gPrices: 'د نن ورځې بیه',
      pricesHint: 'د خپل ښار د بازار د نن ورځې بیه ولیکئ.',
      goldPrice: 'د یو ګرام سره زرو بیه',
      silverPrice: 'د یو ګرام سپین زرو بیه',
      gConditions: 'پور او شرطونه',
      debts: 'سمدستي پورونه',
      debtsHint: 'هغه پورونه چې د ورکړې وخت یې رارسېدلی یا ژر رارسېږي.',
      basis: 'د نصاب معیار',
      basisSilver: 'سپین زر (وړاندیز شوی): ۶۱۲٫۳۶ ګرامه',
      basisGold: 'سره زر: ۸۷٫۴۸ ګرامه',
      hawl: 'پر دې مال یو قمري کال تېر شوی دی',

      rTotal: 'ټوله شتمني',
      rDebts: 'سمدستی پور',
      rNet: 'خالصه شتمني',
      rNisabSilver: 'نصاب (۶۱۲٫۳۶ ګرامه سپین زر)',
      rNisabGold: 'نصاب (۸۷٫۴۸ ګرامه سره زر)',
      rZakatDue: 'واجب زکات',
      sEmpty: 'د پایلې لپاره ارزښتونه ولیکئ.',
      sNeedPrice: 'د ادامې لپاره د یو ګرام {metal} بیه ولیکئ.',
      sBelow: 'ستاسو شتمني له نصاب څخه کمه ده؛ زکات نه دی واجب.',
      sNoHawl: 'ترڅو چې یو قمري کال بشپړ نه شي، زکات نه واجبېږي.',
      sDue: 'پر تاسو زکات واجب دی.',

      gHarvest: 'حاصل',
      harvest: 'د حاصل اندازه',
      pricePerKg: 'د هر کیلوګرام بیه (اختیاري)',
      gIrrig: 'د اوبولو ډول',
      irrRain: 'باران، سیند، چینه یا کاریز (بې لګښته) — ۱۰٪',
      irrCost: 'څاه، موټر یا پمپ (په لګښت او زحمت) — ۵٪',
      irrBoth: 'دواړه په مساوي ډول — ۷٫۵٪',
      gOpinion: 'د نصاب په اړه فقهي نظر',
      opHanafi: 'حنفي (امام ابوحنیفه): نصاب نشته',
      opJumhur: 'د نورو فقهاوو نظر: نصاب ۵ وسقه (شاوخوا ۶۵۳ کیلوګرامه)',
      rHarvest: 'د حاصل اندازه',
      rRate: 'د عشر کچه',
      rNisabKg: 'نصاب',
      rUshrKg: 'د عشر اندازه',
      rValue: 'د عشر پولي ارزښت',
      rUshrDue: 'واجب عشر',
      uEmpty: 'د پایلې لپاره د حاصل اندازه ولیکئ.',
      uBelow: 'د حاصل اندازه له نصاب څخه کمه ده؛ عشر نه دی واجب.',
      uDue: 'پر ستاسو حاصل عشر واجب دی.',

      copy: 'پایله کاپي کړئ',
      reset: 'پاکول',
      copied: 'کاپي شو',
      copyFooter: 'د لعل کمیونټي — Laal Community',

      notesTitle: 'یادونې او توضیحات',
      notes: [
        'دا وسیله یوازې د لارښوونې لپاره ده. په پیچلو مسایلو کې له باوري عالم یا مفتي څخه وپوښتئ.',
        'د مال زکات د هغې خالصې شتمنۍ ۲٫۵٪ دی چې له نصاب څخه زیاته وي او پر هغې یو قمري کال تېر شي.',
        'په حنفي فقه کې د پیسو، د سوداګرۍ د مال او د سره زرو او سپین زرو سره د هغوی د ګډون لپاره د سپین زرو نصاب وړاندیز کېږي؛ ځکه چې د اړمنو په ګټه دی.',
        'عشر د ځمکې پر حاصل دی او قمري کال نه لري؛ هر ځل چې حاصل ټولېږي، واجبېږي.',
        'امام ابوحنیفه د عشر لپاره نصاب شرط نه ګڼي؛ ځینې نور فقهاء د ۵ وسقو نصاب شرط ګڼي.',
        'د څارویو (پسونو، غواګانو، اوښانو) زکات پدې وسیله کې شامل نه دی.',
        'د زکات مصارف اته دي؛ لکه فقیران، مسکینان او پوروړي (د توبې سورت، ۶۰ آیت).',
        'بیې تاسو پخپله لیکئ او ستاسو معلومات یوازې په همدې وسیله کې پاتې کېږي؛ هیڅ ځای ته نه لېږل کېږي.'
      ],
      install: 'ډاونلوډ',
      installTitle: 'حساب ماشین په کور پاڼه (Home Screen) کې نصب کړئ',
      installOffline: 'له نصب وروسته، حساب ماشین پرته له انټرنېټه هم کار کوي.',
      installed: 'حساب ماشین نصب شو',
      close: 'بندول',
      bannerText: 'د زکات حساب ماشین په کور پاڼه کې نصب کړئ؛ پرته له انټرنېټه هم کار کوي.',
      bannerBtn: 'نصب',
      later: 'وروسته',
      shareHere: 'د Share تڼۍ دلته ده',
      profileHint: 'دویمه لاره (پرته له Share مینو): یو کوچنی پروفایل ډاونلوډ کړئ، بیا په Settings کې «Profile Downloaded» کېکاږئ او Install یې کړئ. آیکن پخپله کور پاڼې ته ورزیاتېږي. دا پروفایل یوازې یو شارټ‌کټ جوړوي او هیڅ تنظیم نه بدلوي.',
      profileBtn: 'د پروفایل له لارې نصب',
      stepsIOS: ['په سفاري کې د «Share» تڼۍ (مربع د پورته غشي سره) کېکاږئ.', '«Add to Home Screen» وټاکئ.', 'په سر کې «Add» کېکاږئ.'],
      stepsIOSOther: ['دا پاڼه په سفاري کې پرانیزئ؛ په آیفون کې یوازې سفاري کولی شي نصب یې کړي.', 'د «Share» تڼۍ کېکاږئ او «Add to Home Screen» وټاکئ.'],
      stepsOther: ['د براوزر مینو (⋮) پرانیزئ.', '«Install app» یا «Add to Home screen» وټاکئ.'],
      footer: 'د لعل کمیونټي له خوا جوړ شوی'
    }
  };

  // ---------- حالت ----------
  const state = { lang: 'fa', tab: 'zakat' };
  const results = { zakat: null, ushr: null };
  const archVisible = { zakat: true, ushr: true };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const t = (key, vars) => {
    const dict = I18N[state.lang] || I18N.fa;
    let s = dict[key] !== undefined ? dict[key] : I18N.fa[key];
    if (typeof s !== 'string') return key;
    if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  };

  // ---------- اعداد ----------
  const formatters = {};
  function nf() {
    if (!formatters[state.lang]) {
      const opts = { maximumFractionDigits: 2 };
      try {
        formatters[state.lang] = new Intl.NumberFormat(state.lang === 'ps' ? 'ps-AF' : 'fa-AF', opts);
      } catch (e) {
        formatters[state.lang] = new Intl.NumberFormat('fa', opts);
      }
    }
    return formatters[state.lang];
  }
  const num = n => nf().format(Math.round(n * 100) / 100);

  // ارقام فارسی/عربی و جداکننده‌ها را به عدد معمولی تبدیل می‌کند
  function toNum(v) {
    if (v == null) return 0;
    const s = String(v)
      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776))
      .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
      .replace(/٫/g, '.')
      .replace(/[٬,،\s]/g, '');
    const n = parseFloat(s);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  const curLabel = () => t('cur_' + $('#currency').value);
  const money = n => num(n) + ' ' + curLabel();

  // ---------- محاسبهٔ زکات ----------
  function readZakat() {
    const g = id => toNum($('#' + id).value);
    return {
      cash: g('cash'), trade: g('trade'), recv: g('recv'),
      goldG: g('goldG'), silverG: g('silverG'),
      goldPrice: g('goldPrice'), silverPrice: g('silverPrice'),
      debts: g('debts'),
      basis: $('input[name="basis"]:checked').value,
      hawl: $('#hawl').checked
    };
  }

  function calcZakat(v) {
    const assets = v.cash + v.trade + v.recv + v.goldG * v.goldPrice + v.silverG * v.silverPrice;
    const hasInput = assets > 0 || v.debts > 0 || v.goldG > 0 || v.silverG > 0;
    if (!hasInput) return { status: t('sEmpty'), amount: null, rows: [] };

    let missing = null;
    if (v.goldG > 0 && !v.goldPrice) missing = 'metalGold';
    else if (v.silverG > 0 && !v.silverPrice) missing = 'metalSilver';
    else if (v.basis === 'gold' && !v.goldPrice) missing = 'metalGold';
    else if (v.basis === 'silver' && !v.silverPrice) missing = 'metalSilver';
    if (missing) return { status: t('sNeedPrice', { metal: t(missing) }), amount: null, rows: [] };

    const net = Math.max(assets - v.debts, 0);
    const nisab = v.basis === 'gold' ? NISAB_GOLD_G * v.goldPrice : NISAB_SILVER_G * v.silverPrice;

    let status, due = 0;
    if (net < nisab) status = t('sBelow');
    else if (!v.hawl) status = t('sNoHawl');
    else { due = net * ZAKAT_RATE; status = t('sDue'); }

    const rows = [[t('rTotal'), money(assets)]];
    if (v.debts > 0) rows.push([t('rDebts'), money(v.debts)]);
    rows.push([t('rNet'), money(net)]);
    rows.push([t(v.basis === 'gold' ? 'rNisabGold' : 'rNisabSilver'), money(nisab)]);

    return { status, amount: due, rows };
  }

  // ---------- محاسبهٔ عشر ----------
  function readUshr() {
    return {
      harvest: toNum($('#harvest').value),
      price: toNum($('#pricePerKg').value),
      irrigation: $('input[name="irrigation"]:checked').value,
      opinion: $('input[name="opinion"]:checked').value
    };
  }

  function calcUshr(v) {
    if (!v.harvest) return { status: t('uEmpty'), amount: null, rows: [] };

    const rate = USHR_RATES[v.irrigation];
    const nisabKg = v.opinion === 'jumhur' ? USHR_NISAB_KG : 0;
    const kg = t('uKg');

    const rows = [[t('rHarvest'), num(v.harvest) + ' ' + kg]];
    if (nisabKg) rows.push([t('rNisabKg'), num(nisabKg) + ' ' + kg]);

    if (v.harvest < nisabKg) return { status: t('uBelow'), amount: 0, rows };

    const ushr = v.harvest * rate;
    rows.push([t('rRate'), num(rate * 100) + '٪']);
    rows.push([t('rUshrKg'), num(ushr) + ' ' + kg]);
    if (v.price > 0) rows.push([t('rValue'), money(ushr * v.price)]);

    return { status: t('uDue'), amount: ushr, rows };
  }

  // ---------- نمایش ----------
  function show(tab, out) {
    const unit = tab === 'zakat' ? curLabel() : t('uKg');
    const amountText = out.amount === null ? '—' : num(out.amount);

    $('#status-' + tab).textContent = out.status;
    $('#amount-' + tab).textContent = amountText;
    $('#unit-' + tab).textContent = out.amount === null ? '' : unit;

    const dl = $('#rows-' + tab);
    dl.textContent = '';
    out.rows.forEach(([k, val]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = k;
      dd.textContent = val;
      row.append(dt, dd);
      dl.append(row);
    });

    const label = t(tab === 'zakat' ? 'rZakatDue' : 'rUshrDue');
    const hasResult = out.amount !== null;
    results[tab] = {
      dock: hasResult ? { label, amount: amountText + ' ' + unit } : null,
      text: [
        t('title') + ' — ' + t(tab === 'zakat' ? 'tabZakat' : 'tabUshr'),
        out.status,
        label + ': ' + amountText + (hasResult ? ' ' + unit : ''),
        ...out.rows.map(r => r[0] + ': ' + r[1]),
        '',
        t('copyFooter')
      ].join('\n')
    };
  }

  function renderAll() {
    show('zakat', calcZakat(readZakat()));
    show('ushr', calcUshr(readUshr()));
    updateDock();
  }

  function updateDock() {
    const r = results[state.tab];
    const dock = $('#dock');
    if (r && r.dock && !archVisible[state.tab]) {
      $('#dock-label').textContent = r.dock.label;
      $('#dock-amount').textContent = r.dock.amount;
      dock.hidden = false;
    } else {
      dock.hidden = true;
    }
  }

  // ---------- زبان ----------
  function unitText(kind) {
    if (kind === 'cur') return curLabel();
    if (kind === 'g') return t('uG');
    return t('uKg');
  }

  function applyLang() {
    document.documentElement.lang = state.lang === 'ps' ? 'ps' : 'fa-AF';
    document.documentElement.dir = 'rtl';
    document.title = t('title');
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('desc'));

    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-unit]').forEach(el => { el.textContent = unitText(el.dataset.unit); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    $('.lang').setAttribute('aria-label', t('langAria'));

    const list = $('#notes-list');
    list.textContent = '';
    (I18N[state.lang].notes || []).forEach(text => {
      const li = document.createElement('li');
      li.textContent = text;
      list.append(li);
    });

    renderAll();
  }

  // ---------- زبانه‌ها ----------
  function setTab(tab, focus) {
    state.tab = tab;
    $$('[role="tab"]').forEach(b => {
      const on = b.dataset.tab === tab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    $('#panel-zakat').hidden = tab !== 'zakat';
    $('#panel-ushr').hidden = tab !== 'ushr';
    updateDock();
  }

  // ---------- ذخیره ----------
  function save() {
    try {
      const data = {
        lang: state.lang,
        tab: state.tab,
        currency: $('#currency').value,
        hawl: $('#hawl').checked,
        fields: {},
        choices: {}
      };
      $$('input[type="text"]').forEach(i => { data.fields[i.id] = i.value; });
      ['basis', 'irrigation', 'opinion'].forEach(n => {
        data.choices[n] = $('input[name="' + n + '"]:checked').value;
      });
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) { /* ذخیره‌سازی در دسترس نیست؛ مشکلی نیست */ }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.lang === 'fa' || data.lang === 'ps') state.lang = data.lang;
      if (data.tab === 'zakat' || data.tab === 'ushr') state.tab = data.tab;
      if (data.currency && $('#currency option[value="' + data.currency + '"]')) $('#currency').value = data.currency;
      if (typeof data.hawl === 'boolean') $('#hawl').checked = data.hawl;
      Object.keys(data.fields || {}).forEach(id => {
        const el = document.getElementById(id);
        if (el && el.type === 'text') el.value = String(data.fields[id]).slice(0, 30);
      });
      Object.keys(data.choices || {}).forEach(n => {
        const el = $('input[name="' + n + '"][value="' + data.choices[n] + '"]');
        if (el) el.checked = true;
      });
    } catch (e) { /* داده‌های خراب نادیده گرفته می‌شود */ }
  }

  // ---------- کاپی ----------
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1800);
  }

  async function copy(tab) {
    const r = results[tab];
    if (!r) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(r.text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = r.text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.append(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      toast(t('copied'));
    } catch (e) { /* کاپی ممکن نشد */ }
  }

  function resetTab(tab) {
    const ids = tab === 'zakat'
      ? ['cash', 'trade', 'recv', 'goldG', 'silverG', 'debts']   // قیمت‌ها حفظ می‌شود
      : ['harvest', 'pricePerKg'];
    ids.forEach(id => { $('#' + id).value = ''; });
    renderAll();
    save();
  }

  // ---------- شروع ----------
  // ---------- نصب (PWA) ----------
  // Android/Chrome/Edge/Samsung: one tap opens the system install prompt.
  // iPhone/iPad: Apple gives websites no install API, so we guide the user to Share → Add to Home Screen,
  // with an arrow pointing at Safari's Share button.
  const BANNER_KEY = 'dari-zakat-ushr:banner';
  let deferredPrompt = null;
  const isApp = () => /LaalZakatApp\//.test(navigator.userAgent); // the Android APK (android/)
  const isStandalone = () => isApp() || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIPad = () => /ipad/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIOSSafari = () => isIOS() && !/crios|fxios|edgios|opios|gsa\/|fban|fbav|instagram/i.test(navigator.userAgent);

  function showSheet() {
    const steps = isIOS() ? (isIOSSafari() ? 'stepsIOS' : 'stepsIOSOther') : 'stepsOther';
    const ol = $('#install-steps'); ol.textContent = '';
    I18N[state.lang][steps].forEach(txt => { const li = document.createElement('li'); li.textContent = txt; ol.append(li); });
    $('#install-sheet').hidden = false;
    $('#sheet-close').focus();
    if (isIOSSafari()) {
      const arrow = $('#share-arrow');
      arrow.querySelector('span').textContent = t('shareHere');
      arrow.classList.toggle('top', isIPad());
      arrow.hidden = false;
    }
    $('#profile-opt').hidden = !isIOS();
  }

  function hideSheet() { $('#install-sheet').hidden = true; $('#share-arrow').hidden = true; }

  async function install() {
    hideBanner(false);
    if (deferredPrompt) {
      const p = deferredPrompt; deferredPrompt = null;
      p.prompt();
      try { await p.userChoice; } catch (e) { /* ignore */ }
      return;
    }
    showSheet();
  }

  function showBanner() {
    if (isStandalone()) return;
    let until = 0; try { until = +localStorage.getItem(BANNER_KEY) || 0; } catch (e) {}
    if (Date.now() < until) return;
    $('#install-banner').hidden = false;
  }
  function hideBanner(snooze) {
    $('#install-banner').hidden = true;
    if (snooze) { try { localStorage.setItem(BANNER_KEY, String(Date.now() + 3 * 864e5)); } catch (e) {} }
  }

  function initPWA() {
    const btn = $('#install');
    if (!isStandalone()) btn.hidden = false;
    btn.addEventListener('click', install);
    $('#banner-install').addEventListener('click', install);
    $('#banner-later').addEventListener('click', () => hideBanner(true));
    $('#profile-btn').addEventListener('click', downloadProfile);
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault(); deferredPrompt = e; btn.hidden = false; showBanner();
    });
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null; btn.hidden = true; hideBanner(false); toast(t('installed'));
    });
    // iPhone has no install event, so offer the guide a moment after the page opens.
    if (isIOS() && !isStandalone()) setTimeout(showBanner, 2500);
    $('#sheet-close').addEventListener('click', () => { hideSheet(); btn.focus(); });
    $('#install-sheet').addEventListener('click', e => { if (e.target.id === 'install-sheet') hideSheet(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hideSheet(); });
    if ('serviceWorker' in navigator && !/LaalZakatApp\//.test(navigator.userAgent) && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  // iOS Web Clip profile, built for whatever address this copy is served from (Vercel or GitHub Pages).
  async function downloadProfile() {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const url = new URL('./', location.href).href;
    let icon = '';
    try {
      const b = new Uint8Array(await (await fetch('icons/apple-touch-icon.png')).arrayBuffer());
      let bin = ''; b.forEach(c => { bin += String.fromCharCode(c); }); icon = btoa(bin);
    } catch (e) { /* no icon; iOS uses a screenshot */ }
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()).toUpperCase();
    const label = 'زکات و عشر';
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>PayloadContent</key><array><dict>
<key>FullScreen</key><true/>
${icon ? `<key>Icon</key><data>${icon}</data>` : ''}
<key>IsRemovable</key><true/>
<key>Label</key><string>${label}</string>
<key>PayloadDisplayName</key><string>${label}</string>
<key>PayloadIdentifier</key><string>org.daricommunity.zakat.webclip</string>
<key>PayloadType</key><string>com.apple.webClip.managed</string>
<key>PayloadUUID</key><string>${uuid()}</string>
<key>PayloadVersion</key><integer>1</integer>
<key>Precomposed</key><true/>
<key>URL</key><string>${esc(url)}</string>
</dict></array>
<key>PayloadDescription</key><string>Adds the Zakat &amp; Ushr calculator icon to your Home Screen. It only adds a shortcut; it changes no settings.</string>
<key>PayloadDisplayName</key><string>${label} — Laal Community</string>
<key>PayloadIdentifier</key><string>org.daricommunity.zakat</string>
<key>PayloadOrganization</key><string>Laal Community</string>
<key>PayloadRemovalDisallowed</key><false/>
<key>PayloadType</key><string>Configuration</string>
<key>PayloadUUID</key><string>${uuid()}</string>
<key>PayloadVersion</key><integer>1</integer>
</dict></plist>`;
    location.href = URL.createObjectURL(new Blob([xml], { type: 'application/x-apple-aspen-config' }));
  }

  function init() {
    load();

    $$('.lang button').forEach(b => b.addEventListener('click', () => {
      state.lang = b.dataset.lang;
      applyLang();
      save();
    }));

    $$('[role="tab"]').forEach(b => {
      b.addEventListener('click', () => { setTab(b.dataset.tab); save(); });
      b.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          setTab(b.dataset.tab === 'zakat' ? 'ushr' : 'zakat', true);
          save();
        }
      });
    });

    $$('form').forEach(f => {
      f.addEventListener('submit', e => e.preventDefault());
      f.addEventListener('input', () => { renderAll(); save(); });
      f.addEventListener('change', () => { renderAll(); save(); });
    });

    $('#currency').addEventListener('change', () => { applyLang(); save(); });

    ['zakat', 'ushr'].forEach(tab => {
      $('#copy-' + tab).addEventListener('click', () => copy(tab));
      $('#reset-' + tab).addEventListener('click', () => resetTab(tab));
    });

    $('#dock').addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      $('#arch-' + state.tab).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { archVisible[e.target.dataset.tab] = e.isIntersecting; });
        updateDock();
      }, { threshold: 0.15 });
      $$('.arch').forEach(a => io.observe(a));
    }

    setTab(state.tab);
    initPWA();
    applyLang();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
