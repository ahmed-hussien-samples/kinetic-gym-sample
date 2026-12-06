import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { coaches } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function CoachesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-head">
          <p className="kicker">{ar ? 'الكوتشز' : 'Coaches'}</p>
          <h1>{ar ? 'أربعة على الأرض، مش مكتب' : 'Four on the floor, none in an office'}</h1>
          <p className="lead">
            {ar
              ? 'كل كوتش هنا بياخد ٨ أفراد كحد أقصى في الحصة، وبيعرف اسمك وأرقامك في أول أسبوع.'
              : 'Every coach here takes eight people maximum, and knows your name and your numbers by the end of week one.'}
          </p>
        </div>
        <div className="coach-list">
          {coaches.map((coach) => (
            <article key={coach.name} className="coach-row">
              <div className="coach-photo">
                <img src={coach.image} alt="" />
              </div>
              <div>
                <h2>{coach.name}</h2>
                <p className="role">{coach.role[locale]}</p>
                <p>{coach.line[locale]}</p>
                <Link className="btn btn--ghost" href={`/${locale}/join`}>
                  {ar ? 'احجز معاه' : 'Book with them'}
                </Link>
              </div>
              <div className="coach-when">
                <h4>{ar ? 'مواعيده' : 'On the floor'}</h4>
                <p>{coach.slots[locale]}</p>
                <h4>{ar ? 'المجموعة' : 'Group'}</h4>
                <p>{ar ? '٨ أفراد كحد أقصى' : '8 maximum'}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
