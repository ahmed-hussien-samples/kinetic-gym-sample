import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { programBySlug, programDetail, programs } from '@/lib/content';

export function generateStaticParams() {
  return locales.flatMap((locale) => programs.map((program) => ({ locale, slug: program.slug })));
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const program = programBySlug(slug);
  const detail = programDetail[slug];
  if (!program || !detail) notFound();
  const ar = locale === 'ar';

  return (
    <>
      <section className="prog-hero">
        <img src={program.image} alt="" />
        <div className="wrap">
          <Link className="back" href={`/${locale}/programs`}>
            {ar ? 'كل البرامج' : 'All programs'}
          </Link>
          <span className="tag">{program.level[locale]}</span>
          <h1>{program.name[locale]}</h1>
          <p className="lead">{program.tagline[locale]}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap prog-detail">
          <div>
            <h2>{ar ? 'إيه اللي هيحصل' : 'What the block looks like'}</h2>
            <ol className="steps">
              {detail.weeks.map((week) => (
                <li key={week.title.en}>
                  <strong>{week.title[locale]}</strong>
                  <p>{week.body[locale]}</p>
                </li>
              ))}
            </ol>
            <h2>{ar ? 'اللي بتاخده معاك' : 'What you take with you'}</h2>
            <ul className="checks">
              {detail.outcomes.map((outcome) => (
                <li key={outcome.en}>{outcome[locale]}</li>
              ))}
            </ul>
            <h2>{ar ? 'إيه اللي في الحصة' : 'Included in the session'}</h2>
            <ul className="checks">
              {program.includes.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>
          </div>
          <aside className="prog-card">
            <h3>{ar ? 'التفاصيل' : 'The details'}</h3>
            <dl>
              <div>
                <dt>{ar ? 'المدة' : 'Block'}</dt>
                <dd>{program.length[locale]}</dd>
              </div>
              <div>
                <dt>{ar ? 'المجموعة' : 'Group size'}</dt>
                <dd>{ar ? '٨ أفراد كحد أقصى' : '8 maximum'}</dd>
              </div>
              <div>
                <dt>{ar ? 'المستوى' : 'Level'}</dt>
                <dd>{program.level[locale]}</dd>
              </div>
              <div>
                <dt>{ar ? 'السعر' : 'Price'}</dt>
                <dd dir="ltr">{detail.price}</dd>
              </div>
            </dl>
            <h4>{ar ? 'المواعيد' : 'Session times'}</h4>
            <ul className="slots">
              {program.slots.map((slot) => (
                <li key={slot.en}>{slot[locale]}</li>
              ))}
            </ul>
            <Link className="btn btn--lime" href={`/${locale}/join`} style={{ width: '100%' }}>
              {ar ? 'احجز تجربة' : 'Try a session'}
            </Link>
            <p className="muted small">
              {ar
                ? 'أول حصة مجاناً. لو مكمّلتش، مفيش حاجة عليك.'
                : 'First session free. If you do not continue, you owe nothing.'}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
