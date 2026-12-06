import type { Locale } from '@/lib/i18n';
import { timetable } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function SchedulePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-head">
          <p className="kicker">{ar ? 'الجدول' : 'Timetable'}</p>
          <h1>{ar ? 'الأسبوع كامل، مش على المزاج' : 'The whole week, written down'}</h1>
          <p className="lead">
            {ar
              ? 'كل الحصص بكوتش ومحدودة العدد. الحجز بيفتح ٤٨ ساعة قبل الحصة من الاستقبال أو على الموبايل.'
              : 'Every session is coached and capped. Booking opens 48 hours ahead, at the desk or from your phone.'}
          </p>
        </div>
        <div className="week">
          {timetable.map((day) => (
            <div key={day.day.en} className="day">
              <h2>{day.day[locale]}</h2>
              <ul>
                {day.rows.map((row) => (
                  <li key={row.time + row.name.en}>
                    <span className="time" dir="ltr">
                      {row.time}
                    </span>
                    <span className="day-name">{row.name[locale]}</span>
                    <span className="muted">
                      {row.coach} · {row.room[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="notice">
          <strong>{ar ? 'ملاحظة' : 'Note'}</strong>
          <p>
            {ar
              ? 'الجمعة بنفتح ٢ من الضهر. السبارينج الساعة ١١ ص بحجز مسبق بس، ولازم تكون خلصت شهر Boxing.'
              : 'Fridays open at 2 pm. Saturday sparring is 11 am, booked ahead, and only after your first month of Boxing.'}
          </p>
        </div>
      </div>
    </section>
  );
}
