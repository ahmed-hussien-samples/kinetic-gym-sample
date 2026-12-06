'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { timetable } from '@/lib/content';

export function ScheduleTabs({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const day = timetable[active];
  const ar = locale === 'ar';

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={ar ? 'أيام الأسبوع' : 'Days of the week'}>
        {timetable.map((entry, index) => (
          <button
            key={entry.day.en}
            type="button"
            role="tab"
            className="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
          >
            {entry.day[locale]}
          </button>
        ))}
      </div>
      <table className="sched">
        <thead>
          <tr>
            <th>{ar ? 'الوقت' : 'Time'}</th>
            <th>{ar ? 'الحصة' : 'Session'}</th>
            <th>{ar ? 'الكوتش' : 'Coach'}</th>
            <th>{ar ? 'المكان' : 'Room'}</th>
          </tr>
        </thead>
        <tbody>
          {day.rows.map((row) => (
            <tr key={row.time + row.name.en}>
              <td className="time" dir="ltr">
                {row.time}
              </td>
              <td>{row.name[locale]}</td>
              <td className="muted">{row.coach}</td>
              <td className="muted">{row.room[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
