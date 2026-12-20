/* MAS Clinic - realistic smile preview. A real HD smile photo; only the teeth (found by colour: bright, low-saturation pixels) are tinted to the chosen
   "today" shade on a canvas, so lips and skin stay untouched. Drag the slider to compare today vs. after whitening. Then book a consultation. */
window.FEATURE = (() => {
 const SH = [{ id: 'A1', k: .32 }, { id: 'A2', k: .52 }, { id: 'A3', k: .72 }, { id: 'A3.5', k: .92 }];
 const TR = [{ id: 'whiten', ar: 'تبييض في العيادة', en: 'In-clinic whitening' }, { id: 'veneers', ar: 'فينير / ابتسامة هوليود', en: 'Veneers / Hollywood smile' }, { id: 'clean', ar: 'تنظيف وتلميع', en: 'Cleaning & polish' }];
 const st = { shade: 'A3', tr: 'whiten', pos: 50 };
 let base = null, mask = null, cv = null;
 const L = {
  ar: { kick: 'شوف ابتسامتك', title: 'اسحب، <em>وشوف الفرق.</em>', sub: 'اختار لون أسنانك النهارده، واسحب الخط عشان تشوف نفس الابتسامة بعد التبييض. صورة حقيقية، والأسنان بس هي اللي بتتغير.', today: 'النهارده', after: 'بعد التبييض', shade: 'لون أسنانك النهارده', tr: 'الخدمة اللي بتفكر فيها', name: 'الاسم', phone: 'واتساب', book: 'احجز استشارة', need: 'اكتب اسمك ورقمك', ok: 'اتحجزت! رقم الحجز', wa: 'تأكيد على واتساب', note: 'معاينة توضيحية. الدكتور بيحدد اللون الممكن الوصول له بعد الكشف.', drag: 'اسحب' },
  en: { kick: 'Smile preview', title: 'Drag, <em>and see the difference.</em>', sub: 'Pick your shade today, then drag the line to see the same smile after whitening. A real photo: only the teeth change.', today: 'Today', after: 'After whitening', shade: 'Your shade today', tr: 'Treatment you are considering', name: 'Name', phone: 'WhatsApp', book: 'Book a consultation', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', note: 'Illustrative preview. Your dentist confirms the shade you can reach after an exam.', drag: 'Drag' }
 };
 function build(img) {
  const W = Math.min(1400, img.naturalWidth), H = Math.round(W * img.naturalHeight / img.naturalWidth);
  cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, W, H); base = x.getImageData(0, 0, W, H);
  const d = base.data, n = W * H, m = new Float32Array(n);
  for (let i = 0; i < n; i++) {
   const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, s = mx ? (mx - mn) / mx : 0;
   const a = Math.min(1, Math.max(0, (l - .52) / .16)) * Math.min(1, Math.max(0, (.27 - s) / .11)) * (r - b < 48 ? 1 : 0);
   m[i] = a;
  }
  // soften the mask edges (two box-blur passes) so the tint blends like real enamel
  const t = new Float32Array(n), R = 2;
  for (let p = 0; p < 2; p++) {
   for (let y = 0; y < H; y++) { let acc = 0; for (let xx = -R; xx <= R; xx++) acc += m[y * W + Math.min(W - 1, Math.max(0, xx))]; for (let xx = 0; xx < W; xx++) { t[y * W + xx] = acc / (2 * R + 1); acc += m[y * W + Math.min(W - 1, xx + R + 1)] - m[y * W + Math.max(0, xx - R)]; } }
   for (let xx = 0; xx < W; xx++) { let acc = 0; for (let y = -R; y <= R; y++) acc += t[Math.min(H - 1, Math.max(0, y)) * W + xx]; for (let y = 0; y < H; y++) { m[y * W + xx] = acc / (2 * R + 1); acc += t[Math.min(H - 1, y + R + 1) * W + xx] - t[Math.max(0, y - R) * W + xx]; } }
  }
  mask = m;
 }
 function paint() {
  if (!base) return;
  const k0 = SH.find(s => s.id === st.shade).k, x = cv.getContext('2d'), o = x.createImageData(base.width, base.height), s = base.data, d = o.data;
  for (let i = 0, n = mask.length; i < n; i++) {
   const k = mask[i] * k0, r = s[i * 4], g = s[i * 4 + 1], b = s[i * 4 + 2];
   // natural dentin stain: warm yellow-brown, slightly darker, less blue
   d[i * 4] = r * (1 - k * .07); d[i * 4 + 1] = g * (1 - k * .14); d[i * 4 + 2] = b * (1 - k * .34); d[i * 4 + 3] = 255;
  }
  x.putImageData(o, 0, 0);
 }
 function slide(ctx) { const w = ctx.$('#smWrap'); w.style.setProperty('--p', st.pos + '%'); }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat sm-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="sm"><div class="sm-stage"><div class="sm-wrap" id="smWrap" dir="ltr"><img id="smImg" src="media/smile.jpg" alt="" crossorigin="anonymous"><canvas id="smCv"></canvas>
     <span class="sm-tag a">${l.today} · <b id="smTag">${st.shade}</b></span><span class="sm-tag b">${l.after}</span>
     <div class="sm-line"><i></i></div><input type="range" id="smR" min="0" max="100" value="${st.pos}" aria-label="${l.drag}"></div>
     <p class="mut sm-note">${l.note}</p></div>
   <div class="sm-ctl"><p class="sm-l">${l.shade}</p><div class="sm-sh">${SH.map(s => `<button type="button" data-sh="${s.id}" class="${s.id === st.shade ? 'on' : ''}"><i style="--k:${s.k}"></i>${s.id}</button>`).join('')}</div>
    <p class="sm-l">${l.tr}</p><div class="sm-tr">${TR.map(t => `<button type="button" data-tr="${t.id}" class="${t.id === st.tr ? 'on' : ''}">${ctx.nm(t)}</button>`).join('')}</div>
    <div class="sm-2"><label><span>${l.name}</span><input id="smName" autocomplete="name"></label><label><span>${l.phone}</span><input id="smPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="smBook">${l.book}</button><p class="err" id="smErr" hidden>${l.need}</p><div class="sm-ok" id="smOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$, img = $('#smImg'); cv = $('#smCv');
   const go = () => { try { build(img); paint(); } catch (e) { cv.style.display = 'none'; } };
   img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
   slide(ctx);
   $('#smR').oninput = e => { st.pos = +e.target.value; slide(ctx); };
   ctx.$$('[data-sh]').forEach(b => b.onclick = () => { st.shade = b.dataset.sh; ctx.$$('[data-sh]').forEach(x => x.classList.toggle('on', x === b)); $('#smTag').textContent = st.shade; paint(); });
   ctx.$$('[data-tr]').forEach(b => b.onclick = () => { st.tr = b.dataset.tr; ctx.$$('[data-tr]').forEach(x => x.classList.toggle('on', x === b)); });
   $('#smBook').onclick = () => {
    const l = L[ctx.lang], n = $('#smName').value.trim(), ph = $('#smPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#smErr').hidden = false; return; }
    $('#smErr').hidden = true;
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.tr], date: ctx.DB.off(1), time: '17:00', dept: 'dent', shade: st.shade, status: 'new', source: 'website', notes: 'From the smile preview' });
    $('#smOk').hidden = false; $('#smOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`MAS Clinic consultation ${it.id}: ${n}, ${TR.find(t => t.id === st.tr).en}, current shade ${st.shade}`)}">${l.wa}</a>`;
   };
  }
 };
})();
