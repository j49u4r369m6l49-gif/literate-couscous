const qs = s => document.querySelector(s);
const today = () => new Date().toISOString().slice(0, 10);

// عناصر النموذج
const pfSex = qs('#pfSex');
const pfAge = qs('#pfAge');
const pfHeight = qs('#pfHeight');
const pfWeight = qs('#pfWeight');
const pfGoal = qs('#pfGoal');
const pfDays = qs('#pfDays');
const pfRestDay = qs('#pfRestDay');

// زر التصدير
const exportJpgBtn = document.createElement('button');
exportJpgBtn.textContent = '📸 تصدير الخطة كصورة JPG';
exportJpgBtn.className = 'btn';
document.querySelector('#profile').appendChild(exportJpgBtn);

// خطة التمرين (استخدم خطتك الحقيقية هنا)
const DAYS = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const plan = {
  'السبت': { isRest: false, exercises: [{ name: 'ضغط صدر', sets: 4, reps: 10, weight: 60, type: 'قوة', muscle: 'صدر' }] },
  'الأحد': { isRest: true, exercises: [] },
  'الاثنين': { isRest: false, exercises: [{ name: 'سكوات', sets: 5, reps: 8, weight: 80, type: 'قوة', muscle: 'أرجل' }] },
  'الثلاثاء': { isRest: true, exercises: [] },
  'الأربعاء': { isRest: false, exercises: [{ name: 'رفرفة جانبي', sets: 3, reps: 12, weight: 10, type: 'هيبرتروفي', muscle: 'أكتاف' }] },
  'الخميس': { isRest: false, exercises: [] },
  'الجمعة': { isRest: true, exercises: [] }
};

// تصدير كصورة JPG
exportJpgBtn.addEventListener('click', () => {
  const canvas = document.createElement('canvas');
  const W = 1600, P = 40, lineH = 28;
  canvas.width = W;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');

  // خلفية
  ctx.fillStyle = '#0f1216';
  ctx.fillRect(0, 0, W, canvas.height);

  // عنوان
  ctx.fillStyle = '#e9eef5';
  ctx.font = '700 32px Cairo';
  ctx.textAlign = 'right';
  ctx.fillText('الخطة الأسبوعية — تتبّع الروتين الرياضي', W - P, P + 10);

  // معلومات المستخدم
  ctx.font = '400 18px Cairo';
  const info = [
    `الجنس: ${pfSex.value}`,
    `العمر: ${pfAge.value}`,
    `الطول: ${pfHeight.value} سم`,
    `الوزن: ${pfWeight.value} كغ`,
    `الهدف: ${pfGoal.value}`,
    `أيام التمرين: ${pfDays.value}`,
    `يوم الراحة: ${pfRestDay.value}`
  ].join('  •  ');
  ctx.fillStyle = '#a8b3c7';
  ctx.fillText(info, W - P, P + 42);

  // خط فاصل
  ctx.strokeStyle = '#2a323d';
  ctx.beginPath();
  ctx.moveTo(P, P + 56);
  ctx.lineTo(W - P, P + 56);
  ctx.stroke();

  // رسم الأيام
  let y = P + 70;
  ctx.font = '400 16px Cairo';
  DAYS.forEach(day => {
    const d = plan[day];
    ctx.fillStyle = '#e9eef5';
    ctx.fillText(day, W - P, y);
    y += lineH;

    if (d.isRest) {
      ctx.fillStyle = '#25c48a';
      ctx.fillText('يوم راحة', W - P, y);
      y += lineH;
    } else if (d.exercises.length === 0) {
      ctx.fillStyle = '#a8b3c7';
      ctx.fillText('لا يوجد تمارين محددة', W - P, y);
      y += lineH;
    } else {
      d.exercises.forEach(ex => {
        const line = `${ex.name} — ${ex.sets}×${ex.reps} @ ${ex.weight}كغ • ${ex.type}`;
        ctx.fillStyle = '#e9eef5';
        ctx.fillText(line, W - P, y);
        y += lineH;
      });
    }

    y += lineH;
  });

  // ضبط الارتفاع النهائي
  canvas.height = y + P;
  const finalCtx = canvas.getContext('2d');
  finalCtx.drawImage(ctx.canvas, 0, 0);

  // حفظ الصورة
  const url = canvas.toDataURL('image/jpeg', 0.95);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gym-plan-${today()}.jpg`;
  a.click();
});
