import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { programs } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ProgramsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-head">
          <p className="kicker">{ar ? 'البرامج' : 'Programs'}</p>
          <h1>{ar ? 'اختار حاجة واحدة واتقنها' : 'Pick one thing and get good at it'}</h1>
          <p className="lead">
            {ar
              ? 'أربع برامج بكوتش، بلوكات ٨ أسابيع، ٨ أفراد كحد أقصى. تقدر تغيّر في آخر البلوك، مش في نصه.'
              : 'Four coached programs, eight-week blocks, eight people maximum. You can switch at the end of a block, not in the middle of one.'}
          </p>
        </div>
        <div className="stack">
          {programs.map((program) => (
            <article key={program.slug} className="prog-row">
              <span className="prog-num">{program.n}</span>
              <div className="prog-media">
                <img src={program.image} alt="" />
              </div>
              <div className="prog-body">
                <span className="tag">{program.level[locale]}</span>
                <h2>{program.name[locale]}</h2>
                <p>{program.body[locale]}</p>
                <dl className="prog-facts">
                  <div>
                    <dt>{ar ? 'الحصص' : 'Sessions'}</dt>
                    <dd>{program.length[locale]}</dd>
                  </div>
                  <div>
                    <dt>{ar ? 'المجموعة' : 'Group'}</dt>
                    <dd>{ar ? '٨ كحد أقصى' : '8 max'}</dd>
                  </div>
                  <div>
                    <dt>{ar ? 'المواعيد' : 'Slots'}</dt>
                    <dd>{program.slots[0][locale]}</dd>
                  </div>
                </dl>
                <Link className="btn" href={`/${locale}/programs/${program.slug}`}>
                  {ar ? 'افتح البرنامج' : 'Open program'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
