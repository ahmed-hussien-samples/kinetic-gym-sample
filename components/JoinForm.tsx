'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { programs } from '@/lib/content';

export function JoinForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="field">
        <label htmlFor="phone">{ar ? 'الموبايل' : 'Phone'}</label>
        <input id="phone" required inputMode="tel" placeholder="+20 1XX XXX XXXX" dir="ltr" />
      </div>
      <div className="field">
        <label htmlFor="program">{ar ? 'عايز تبدأ بإيه' : 'Start with'}</label>
        <select id="program">
          {programs.map((program) => (
            <option key={program.slug}>{program.name[locale]}</option>
          ))}
          <option>{ar ? 'مش متأكد' : 'Not sure yet'}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="slot">{ar ? 'الوقت المناسب' : 'Preferred time'}</label>
        <select id="slot">
          <option>{ar ? 'صباحاً' : 'Morning'}</option>
          <option>{ar ? 'بعد الضهر' : 'Afternoon'}</option>
          <option>{ar ? 'بالليل' : 'Evening'}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="notes">{ar ? 'حاجة نحتاج نعرفها' : 'Anything we should know'}</label>
        <textarea id="notes" rows={3} placeholder={ar ? 'إصابة قديمة، أول مرة تتمرن...' : 'Old injury, first time training...'} />
      </div>
      <button className="btn btn--lime" type="submit" style={{ width: '100%' }}>
        {ar ? 'احجز أول حصة' : 'Book the first session'}
      </button>
      {sent ? (
        <p className="form-ok show" role="status">
          {ar ? 'وصل الطلب. بنكلمك في نفس اليوم. (نموذج تجريبي، مفيش بيانات اتبعتت.)' : 'Request received. We call back the same day. (Sample form: nothing was sent.)'}
        </p>
      ) : null}
    </form>
  );
}
