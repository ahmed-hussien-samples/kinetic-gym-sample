import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { coaches, plans, programs, stats, testimonials } from '@/lib/content';
import { ScheduleTabs } from '@/components/ScheduleTabs';

const copy = {
  kicker: { en: 'Alexandria · since 2019', ar: 'الإسكندرية · من ٢٠١٩' },
  h1a: { en: 'TRAIN HARD.', ar: 'اتمرن بجد.' },
  h1b: { en: 'RECOVER WELL.', ar: 'وارتاح كويس.' },
  h1c: { en: 'REPEAT.', ar: 'وكرر.' },
  lead: {
    en: 'A coached strength floor, a boxing ring and a 25 m pool under one roof. No wall of screens, no mirrors everywhere: a plan, a coach and the work.',
    ar: 'صالة أثقال بكوتش، حلبة ملاكمة، وحوض ٢٥ متر تحت سقف واحد. مفيش حيطة شاشات ولا مرايات في كل حتة: خطة وكوتش وشغل.',
  },
  cta: { en: 'Book a free session', ar: 'احجز حصة مجاناً' },
  cta2: { en: 'See the timetable', ar: 'شوف الجدول' },
  programsLabel: { en: 'Programs', ar: 'البرامج' },
  programsTitle: { en: 'Four ways to train', ar: 'أربع طرق للتمرين' },
  programsLead: {
    en: 'Small groups, eight people maximum, every session coached. Pick one and stay with it for eight weeks.',
    ar: 'مجموعات صغيرة، ٨ أفراد كحد أقصى، وكل حصة بكوتش. اختار واحدة وكمّل عليها ٨ أسابيع.',
  },
  allPrograms: { en: 'All programs', ar: 'كل البرامج' },
  schedLabel: { en: 'Timetable', ar: 'الجدول' },
  schedTitle: { en: 'This week on the floor', ar: 'الأسبوع ده في الصالة' },
  fullSched: { en: 'Full timetable', ar: 'الجدول الكامل' },
  plansLabel: { en: 'Membership', ar: 'الاشتراك' },
  plansTitle: { en: 'One price, nothing hidden', ar: 'سعر واحد، مفيش حاجة مخفية' },
  plansLead: {
    en: 'No joining fee, no contract. The day pass is the honest test: try one session before you commit to a month.',
    ar: 'مفيش رسوم اشتراك ولا عقد. تذكرة اليوم هي الاختبار الصادق: جرّب حصة قبل ما تلتزم شهر.',
  },
  plansCta: { en: 'Compare plans', ar: 'قارن الأسعار' },
  coachesLabel: { en: 'Coaches', ar: 'الكوتشز' },
  coachesTitle: { en: 'On the floor, on shift', ar: 'في الصالة، وفي الشيفت' },
  coachesLead: {
    en: 'Everyone coaching here is certified and employed by the gym, not freelancing between three of them.',
    ar: 'كل اللي بيدرّب هنا معاه شهادة وموظف في الجيم، مش بيشتغل بين تلات جيمات.',
  },
  coachesCta: { en: 'Meet the team', ar: 'اعرف الفريق' },
  voicesLabel: { en: 'Members', ar: 'الأعضاء' },
  voicesTitle: { en: 'What people say after a year', ar: 'الناس بتقول إيه بعد سنة' },
  ctaTitle: { en: 'First session is on us.', ar: 'أول حصة علينا.' },
  ctaLead: {
    en: 'Come in, get assessed, try the session. If it is not for you, you owe nothing and we will not call you again.',
    ar: 'تعالى، نقيّمك، وجرب الحصة. لو مش مناسب ليك، مفيش حاجة عليك ومش هنكلمك تاني.',
  },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];

  return (
    <>
      <section className="hero">
        <img src="/img/hero.jpg" alt="" />
        <div className="wrap">
          <p className="kicker">{l('kicker')}</p>
          <h1>
            {l('h1a')}
            <br />
            <span className="out">{l('h1b')}</span>
            <br />
            {l('h1c')}
          </h1>
          <p className="lead">{l('lead')}</p>
          <div className="hero-actions">
            <Link className="btn btn--lime" href={`/${locale}/join`}>
              {l('cta')}
            </Link>
            <Link className="btn btn--ghost" href={`/${locale}/schedule`}>
              {l('cta2')}
            </Link>
          </div>
        </div>
      </section>

      <div className="stats">
        <div className="wrap">
          {stats.map((stat) => (
            <div key={stat.value} className="stat">
              <strong dir="ltr">{stat.value}</strong>
              <span>{stat.label[locale]}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{l('programsLabel')}</p>
              <h2>{l('programsTitle')}</h2>
              <p>{l('programsLead')}</p>
            </div>
            <Link className="btn btn--ghost" href={`/${locale}/programs`}>
              {l('allPrograms')}
            </Link>
          </div>
          <div className="tiles">
            {programs.map((program) => (
              <Link key={program.slug} className="tile" href={`/${locale}/programs/${program.slug}`}>
                <img src={program.image} alt="" />
                <div className="tile-body">
                  <span className="tag">{program.level[locale]}</span>
                  <h3>{program.name[locale]}</h3>
                  <p>{program.tagline[locale]}</p>
                  <span className="tile-meta">{program.length[locale]}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{l('schedLabel')}</p>
              <h2>{l('schedTitle')}</h2>
            </div>
            <Link className="btn btn--ghost" href={`/${locale}/schedule`}>
              {l('fullSched')}
            </Link>
          </div>
          <ScheduleTabs locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{l('plansLabel')}</p>
              <h2>{l('plansTitle')}</h2>
              <p>{l('plansLead')}</p>
            </div>
            <Link className="btn btn--ghost" href={`/${locale}/plans`}>
              {l('plansCta')}
            </Link>
          </div>
          <div className="plans">
            {plans.map((plan) => (
              <div key={plan.name.en} className={`plan${plan.featured ? ' plan--featured' : ''}`}>
                <h3>{plan.name[locale]}</h3>
                <div className="price" dir="ltr">
                  {plan.price}
                  <small>{plan.period[locale]}</small>
                </div>
                <p className="muted">{plan.note[locale]}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature.en}>{feature[locale]}</li>
                  ))}
                </ul>
                <Link className={`btn${plan.featured ? '' : ' btn--ghost'}`} href={`/${locale}/join`}>
                  {locale === 'ar' ? 'اختار الخطة' : 'Choose plan'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{l('coachesLabel')}</p>
              <h2>{l('coachesTitle')}</h2>
              <p>{l('coachesLead')}</p>
            </div>
            <Link className="btn btn--ghost" href={`/${locale}/coaches`}>
              {l('coachesCta')}
            </Link>
          </div>
          <div className="coaches">
            {coaches.map((coach) => (
              <div key={coach.name} className="coach">
                <div className="coach-photo">
                  <img src={coach.image} alt="" />
                </div>
                <h3>{coach.name}</h3>
                <p className="muted">{coach.role[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{l('voicesLabel')}</p>
              <h2>{l('voicesTitle')}</h2>
            </div>
          </div>
          <div className="quotes">
            {testimonials.map((item) => (
              <blockquote key={item.name}>
                <p>{item.quote[locale]}</p>
                <footer>
                  {item.name} · <span className="muted">{item.detail[locale]}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{l('ctaTitle')}</h2>
          <p>{l('ctaLead')}</p>
          <Link className="btn" href={`/${locale}/join`}>
            {l('cta')}
          </Link>
        </div>
      </section>
    </>
  );
}
