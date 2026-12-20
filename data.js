/* MAS Dental & Aesthetic Clinic (Mohandessin) - demo content. English opens first.
   Photos: the clinic's Google Maps profile (enhanced). Smile photo: Unsplash. Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'ms', lang: 'en',
 name: { ar: 'عيادة ماس', en: 'MAS Clinic' }, sub: { ar: 'أسنان وتجميل · المهندسين', en: 'Dental & Aesthetic · Mohandessin' },
 title: { ar: 'عيادة ماس للأسنان والتجميل | المهندسين', en: 'MAS Dental & Aesthetic Clinic | Mohandessin' },
 phone: '01044682446', phoneShow: '010 4468 2446', wa: '201044682446',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=MAS+Dental+%26+Aesthetic+Clinic+Mohandessin']],
 rating: '4.9', ratingTxt: { ar: '911 تقييمًا على جوجل', en: '911 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '911', ar: 'تقييمًا', en: 'reviews' }, { v: '2', ar: 'تخصصات في مكان واحد', en: 'specialties, one place' }, { v: '7/7', ar: 'أيام في الأسبوع', en: 'days a week' }],
 marquee: { ar: ['تبييض', 'فينير', 'ابتسامة هوليود', 'زراعة', 'تنظيف', 'هيدرافيشيال', 'ديرمابن', 'المهندسين'], en: ['Whitening', 'Veneers', 'Hollywood smile', 'Implants', 'Cleaning', 'HydraFacial', 'Dermapen', 'Mohandessin'] },
 hero: { mode: 'cine', wide: 'whiten-w', v: ['smile', 'whiten', 'facial'] },
 cats: [{ id: 'dent', ar: 'الأسنان', en: 'Dental' }, { id: 'skin', ar: 'البشرة', en: 'Skin' }],
 services: [
  { id: 'whiten', cat: 'dent', v: 'whiten', ar: 'تبييض الأسنان', en: 'Teeth whitening', dAr: 'تبييض في العيادة بدرجات آمنة، ونتيجة تبان من أول جلسة.', dEn: 'In-clinic whitening at safe levels, with results you see after the first session.', meta: [{ ar: 'جلسة واحدة', en: 'One visit' }], incAr: ['فحص اللثة', 'حماية اللثة', 'متابعة اللون'], incEn: ['Gum check', 'Gum protection', 'Shade follow-up'] },
  { id: 'veneers', cat: 'dent', v: 'smile', ar: 'فينير وابتسامة هوليود', en: 'Veneers & Hollywood smile', dAr: 'تصميم ابتسامة طبيعي على شكل وشك، مش أبيض صناعي.', dEn: 'A smile designed for your face: natural, never fake-white.', meta: [{ ar: 'تصميم رقمي', en: 'Digital design' }], incAr: ['تصميم الابتسامة', 'تجربة قبل التركيب', 'تركيب ومتابعة'], incEn: ['Smile design', 'Try-in first', 'Fitting & follow-up'] },
  { id: 'implant', cat: 'dent', v: 'xray', ar: 'زراعة الأسنان', en: 'Dental implants', dAr: 'أشعة وتخطيط دقيق قبل أي خطوة، وزراعة بثبات طويل.', dEn: 'X-ray and careful planning before every step, for implants that last.', meta: [{ ar: 'بالأشعة', en: 'X-ray planned' }], incAr: ['أشعة', 'خطة علاج', 'تركيبة نهائية'], incEn: ['X-ray', 'Treatment plan', 'Final crown'] },
  { id: 'clean', cat: 'dent', v: 'check', ar: 'كشف وتنظيف', en: 'Check-up & cleaning', dAr: 'كشف شامل وتنظيف جير وتلميع في زيارة واحدة.', dEn: 'A full check-up, scaling and polish in one visit.', meta: [{ ar: '45 دقيقة', en: '45 min' }], incAr: ['كشف', 'تنظيف جير', 'تلميع'], incEn: ['Exam', 'Scaling', 'Polish'] },
  { id: 'hydra', cat: 'skin', v: 'hydra', ar: 'هيدرافيشيال وتنظيف بشرة', en: 'HydraFacial & facial cleaning', dAr: 'تنظيف عميق وترطيب يخلّي البشرة منورة من أول جلسة.', dEn: 'Deep cleansing and hydration for glowing skin from the first session.', meta: [{ ar: 'جلسة', en: 'Per session' }], incAr: ['تنظيف عميق', 'تقشير لطيف', 'ترطيب'], incEn: ['Deep cleanse', 'Gentle peel', 'Hydration'] },
  { id: 'derma', cat: 'skin', v: 'ipl', ar: 'ديرمابن وتجديد البشرة', en: 'Dermapen & skin renewal', dAr: 'لآثار الحبوب والمسام وملمس البشرة، مع دكتورة بتسمعك وتفهمك.', dEn: 'For acne marks, pores and texture, with a doctor who listens.', meta: [{ ar: 'برنامج جلسات', en: 'Course of sessions' }], incAr: ['تقييم البشرة', 'جلسات', 'روتين منزلي'], incEn: ['Skin assessment', 'Sessions', 'Home routine'] }
 ],
 works: [
  { v: 'whiten', ar: 'التبييض', en: 'Whitening', sAr: 'في العيادة', sEn: 'In clinic' },
  { v: 'shade', ar: 'دليل الألوان', en: 'Shade guide', sAr: 'نختار اللون صح', sEn: 'The right shade' },
  { v: 'explain', ar: 'الخطة', en: 'The plan', sAr: 'نشرح كل خطوة', sEn: 'Every step explained' },
  { v: 'clinic', ar: 'العيادة', en: 'The clinic', sAr: 'نضافة وتعقيم', sEn: 'Clean & sterile' },
  { v: 'facial', ar: 'البشرة', en: 'Skin', sAr: 'لمسة هادية', sEn: 'A gentle touch' },
  { v: 'hydra', ar: 'هيدرافيشيال', en: 'HydraFacial', sAr: 'بشرة منورة', sEn: 'Glowing skin' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'الاستقبال', en: 'Reception' }, { img: 'media/g6.jpg', ar: 'عيادة الأسنان', en: 'Dental room' }, { img: 'media/g3.jpg' }, { img: 'media/g2.jpg', ar: 'غرفة البشرة', en: 'Skin room' }, { img: 'media/g4.jpg' }, { img: 'media/g1.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g9.jpg' }],
 why: [
  { ar: 'أسنان وبشرة في مكان واحد', en: 'Teeth and skin, one place', dAr: 'ابتسامتك وبشرتك مع فريق واحد ومتابعة واحدة.', dEn: 'Your smile and your skin with one team and one follow-up.' },
  { ar: 'نضافة على أعلى مستوى', en: 'Spotless and upscale', dAr: 'زوارنا بيوصفوا المكان: راقي ونضيف جدًا.', dEn: 'Visitors describe it as very upscale and very clean.' },
  { ar: 'دكاترة بيسمعوك', en: 'Doctors who listen', dAr: 'نفهم مشكلتك الأول، وبعدين نقترح الحل المناسب.', dEn: 'We understand your concern first, then suggest the right solution.' },
  { ar: 'نتيجة طبيعية', en: 'Natural results', dAr: 'ابتسامة وبشرة شبهك، مش شكل صناعي.', dEn: 'A smile and skin that look like you, never artificial.' }
 ],
 reviews: [
  { n: 'Ruaa Ismail', en: 'The place is very upscale and clean, and the reception is absolutely wonderful. Dr. Dina really listens, understands your skin concerns, and provides the perfect solution.', ar: 'المكان راقي ونضيف جدًا والاستقبال رائع. دكتورة دينا بتسمع فعلًا وبتفهم مشكلة البشرة وبتقدّم الحل المناسب.' },
  { n: 'Amna Aldegail', native: true, en: 'I had a facial, which showed good results, and a Dermapen treatment. Dr. Mena was lovely and professional and made me feel completely comfortable.', ar: 'عملت تنظيف بشرة ونتيجته كانت حلوة، وجلسة ديرمابن. دكتورة مينا لطيفة ومحترفة وخلتني مرتاحة تمامًا.' },
  { n: 'Ali AbouElEzz', native: true, en: 'I had a great experience at MAS Clinic. Thanks to Dr. Omar and the entire team for their professionalism and attention to detail. The results are precise and natural.', ar: 'تجربة ممتازة في عيادة ماس. شكرًا لدكتور عمر والفريق كله على الاحترافية والاهتمام بالتفاصيل. النتيجة دقيقة وطبيعية.' },
  { n: 'Rahma Elmarakby', native: true, en: 'The best clinic ever, lovely staff and very clean.', ar: 'أحسن عيادة، فريق لطيف ونضيفة جدًا.' }
 ],
 visit: { addr: { ar: '55 شارع سوريا، أمام سبينيس، المهندسين، الجيزة', en: '55 Syria St, opposite Spinneys, Mohandessin, Giza' }, hours: { ar: 'كل يوم من 11 الصبح لـ 10 بالليل', en: 'Every day, 11 AM to 10 PM' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0527502,31.1944067', q: '30.0527502,31.1944067' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What would you like?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['11:00', '13:00', '15:00', '17:00', '19:00', '21:00'], ar: 'الساعة', en: 'Time' }
  ]
 },
 T: {
  ar: {
   slogan: 'أسنان وتجميل في المهندسين', navFeat: 'شوف ابتسامتك', navBook: 'احجز استشارة',
   heroKick: 'أسنان وتجميل · المهندسين', heroTitle: 'ابتسامة أفتح، <em>وبشرة أنور.</em>', heroSub: 'تبييض وفينير وزراعة وعناية بالبشرة في عيادة واحدة راقية في المهندسين. شوف ابتسامتك بعد التبييض واحجز استشارتك.',
   heroCta: 'شوف ابتسامتك', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'الأسنان والبشرة، <em>بنفس الدقة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'داخل العيادة', wkTitle: 'كل تفصيلة <em>بعناية.</em>',
   glKick: 'العيادة', glTitle: 'صور حقيقية <em>من ماس.</em>',
   whyKick: 'ليه ماس', whyTitle: '4.9 من <em>911 زائر.</em>',
   rvKick: 'آراء المرضى', rvTitle: '4.9 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'استشارة، <em>وخطة واضحة.</em>', bkSub: 'ابعت الطلب ونأكدلك الميعاد على واتساب.',
   st1: 'اختار الخدمة والميعاد', st2: 'نأكدلك على واتساب', st3: 'استشارة وخطة',
   fNotesPh: 'أي ملاحظة عن أسنانك أو بشرتك',
   viKick: 'العنوان', viTitle: 'شارع سوريا، <em>المهندسين.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. صور العيادة من صفحتها على خرائط جوجل (محسّنة)، وصورة الابتسامة من Unsplash ومعاينة التبييض توضيحية وليست نتيجة مضمونة، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Dental & aesthetic clinic in Mohandessin', navFeat: 'Smile preview', navBook: 'Book a consultation',
   heroKick: 'Dental & Aesthetic · Mohandessin', heroTitle: 'A brighter smile. <em>Glowing skin.</em>', heroSub: 'Whitening, veneers, implants and skin care in one upscale clinic in Mohandessin. Preview your whiter smile and book your consultation.',
   heroCta: 'Preview your smile', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Teeth and skin, <em>with the same precision.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Inside the clinic', wkTitle: 'Every detail, <em>with care.</em>',
   glKick: 'The clinic', glTitle: 'Real photos <em>from MAS.</em>',
   whyKick: 'Why MAS', whyTitle: '4.9 from <em>911 visitors.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'A consultation, <em>and a clear plan.</em>', bkSub: 'Send your request and we confirm the time on WhatsApp.',
   st1: 'Pick the service and time', st2: 'We confirm on WhatsApp', st3: 'Consultation & plan',
   fNotesPh: 'Anything about your teeth or skin',
   viKick: 'Address', viTitle: 'Syria Street, <em>Mohandessin.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Clinic photos are from its Google Maps page (enhanced). The smile photo is from Unsplash and the whitening preview is illustrative, not a guaranteed result. Videos are free Pexels stock clips for display only. Reviews are from Google.'
  }
 },
 crm: {
  prefix: 'MS', start: 3100, money: true,
  item: { ar: 'مريض', en: 'patient' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'consult', ar: 'استشارة', en: 'Consultation' }, { id: 'plan', ar: 'خطة علاج', en: 'Treatment plan' }, { id: 'treat', ar: 'في العلاج', en: 'In treatment' }, { id: 'done', ar: 'خلص', en: 'Completed' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'ما كملش', en: 'Not continued' },
  kpi: ['new', 'consult', 'treat'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'زيارات النهارده' : 'Visits today', I.filter(j => j.date === DB.off(0) && j.status !== 'lost').length]],
  sources: ['website', 'instagram', 'facebook', 'whatsapp', 'google', 'tiktok', 'referral'],
  fields: [
   { k: 'dept', type: 'select', ar: 'القسم', en: 'Department', card: true, opts: [{ v: 'dent', ar: 'أسنان', en: 'Dental' }, { v: 'skin', ar: 'بشرة', en: 'Skin' }] },
   { k: 'doc', type: 'select', ar: 'الدكتور', en: 'Doctor', card: true, opts: [{ v: 'd1', ar: 'دكتور أسنان 1', en: 'Dentist 1' }, { v: 'd2', ar: 'دكتور أسنان 2', en: 'Dentist 2' }, { v: 'd3', ar: 'دكتورة جلدية', en: 'Dermatologist' }] },
   { k: 'shade', type: 'select', ar: 'اللون الحالي', en: 'Current shade', opts: [{ v: '', ar: '—', en: '—' }, { v: 'A1', ar: 'A1', en: 'A1' }, { v: 'A2', ar: 'A2', en: 'A2' }, { v: 'A3', ar: 'A3', en: 'A3' }, { v: 'A3.5', ar: 'A3.5', en: 'A3.5' }] },
   { k: 'sessions', type: 'number', ar: 'عدد الجلسات', en: 'Sessions' },
   { k: 'allergy', grp: 'cust', ar: 'حساسية / تاريخ مرضي', en: 'Allergies / history' }
  ],
  blank: { dept: 'dent', doc: 'd1', source: 'website' },
  custCol: 'allergy',
  line: (j, h) => h.svN(j) + (j.shade ? ' · ' + j.shade : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الميعاد', en: 'Confirm', text: `أهلًا ${j.name}، ميعادك في عيادة ماس ${h.fmtD(j.date)} الساعة ${j.time || ''}. العنوان: 55 شارع سوريا أمام سبينيس، المهندسين.` },
   { ar: 'تذكير', en: 'Reminder', text: `أهلًا ${j.name}، تذكير بميعادك بكرة الساعة ${j.time || ''} في عيادة ماس. لو محتاج تغيّره قولنا.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hello ${j.name}, your appointment at MAS Clinic is ${h.fmtD(j.date)} at ${j.time || ''}. Address: 55 Syria St, opposite Spinneys, Mohandessin.` },
   { ar: 'تذكير', en: 'Reminder', text: `Hello ${j.name}, a reminder of your appointment tomorrow at ${j.time || ''} at MAS Clinic. Tell us if you need to change it.` }
  ],
  follow: { days: 180, ar: 'تذكير الكشف الدوري', en: '6-month check-up', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, it has been 6 months since your last visit to MAS Clinic. Shall we book your check-up and cleaning?` : `أهلًا ${j.name}، عدّى 6 شهور على آخر زيارة لعيادة ماس. نحجزلك كشف وتنظيف؟` },
  print: { ar: 'ملخص الزيارة', en: 'Visit summary' },
  T: {
   ar: { newItem: '+ مريض جديد', v_board: 'المرضى', s_board: 'من الاستشارة لنهاية العلاج', v_agenda: 'جدول العيادة', s_agenda: 'المواعيد بالساعة', v_cust: 'ملفات المرضى', bySvc: 'الخدمات الأكثر طلبًا', d_info: 'الزيارة' },
   en: { newItem: '+ New patient', v_board: 'Patients', s_board: 'From consultation to completed treatment', v_agenda: 'Clinic schedule', s_agenda: 'Appointments by time', v_cust: 'Patient files', bySvc: 'Most requested', d_info: 'Visit' }
  },
  seed: [
   { name: 'Nour Hamdy', phone: '01011223344', services: ['whiten'], d: 0, time: '13:00', status: 'consult', dept: 'dent', doc: 'd1', shade: 'A3', source: 'instagram' },
   { name: 'Karim Fawzy', phone: '01122334455', services: ['veneers'], d: 0, time: '17:00', status: 'plan', dept: 'dent', doc: 'd2', shade: 'A3.5', sessions: 3, source: 'website', total: 64000, paid: 20000 },
   { name: 'Salma Adel', phone: '01233445566', services: ['hydra'], d: 0, time: '19:00', status: 'treat', dept: 'skin', doc: 'd3', sessions: 1, source: 'tiktok', total: 2200, paid: 2200 },
   { name: 'Omar Sharaf', phone: '01544556677', services: ['implant'], d: 1, time: '15:00', status: 'treat', dept: 'dent', doc: 'd1', sessions: 2, source: 'referral', total: 38000, paid: 19000, allergy: 'Diabetic, controlled' },
   { name: 'Hagar Mostafa', phone: '01066778899', services: ['derma'], d: 2, time: '21:00', status: 'treat', dept: 'skin', doc: 'd3', sessions: 4, source: 'instagram', total: 9000, paid: 4500 },
   { name: 'Youssef Nabil', phone: '01277889900', services: ['clean'], d: 0, status: 'new', dept: 'dent', source: 'google' },
   { name: 'Mariam Tarek', phone: '01188990011', services: ['whiten', 'clean'], d: 1, status: 'new', dept: 'dent', shade: 'A2', source: 'website' },
   { name: 'Ahmed Samy', phone: '01099001122', services: ['clean'], d: -182, status: 'done', dept: 'dent', doc: 'd2', source: 'repeat', total: 900, paid: 900 },
   { name: 'Dina Lotfy', phone: '01200112233', services: ['whiten'], d: -9, status: 'done', dept: 'dent', doc: 'd1', shade: 'A3', source: 'facebook', total: 6500, paid: 6500 },
   { name: 'Hany Fouad', phone: '01511223344', services: ['implant'], d: -3, status: 'lost', dept: 'dent', source: 'google' }
  ]
 }
};
