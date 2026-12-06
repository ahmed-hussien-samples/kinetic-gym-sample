import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { plans, faqs } from '@/lib/content';

const copy = {
  kicker: { en: 'Membership', ar: 'الاشتراك' },
  title: { en: 'One price, nothing hidden', ar: 'سعر واحد، مفيش حاجة مخفية' },
  lead: {
    en: 'No joining fee, no contract, no annual admin charge. Cancel with two weeks notice and the rest of the month is refunded pro rata.',
    ar: 'مفيش رسوم اشتراك، مفيش عقد، مفيش رسوم سنوية. تلغي بإشعار أسبوعين والباقي من الشهر بيرجع بالتناسب.',
  },
  choose: { en: 'Choose', ar: 'اختار' },
  faq: { en: 'Before you sign up', ar: 'قبل ما تشترك' },
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function PlansPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];
  const ar = locale === 'ar';
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="page-head">
            <p className="kicker">{l('kicker')}</p>
            <h1>{l('title')}</h1>
            <p className="lead">{l('lead')}</p>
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
                  {l('choose')}
                </Link>
              </div>
            ))}
          </div>
          <table className="sched compare">
            <thead>
              <tr>
                <th>{ar ? 'البند' : 'Item'}</th>
                <th>{ar ? 'يومي' : 'Day pass'}</th>
                <th>{ar ? 'شهري' : 'Monthly'}</th>
                <th>{ar ? 'سنوي' : 'Annual'}</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  label: { en: 'Gym floor + classes', ar: 'الصالة + الحصص' },
                  values: ['✓', '✓', '✓'],
                },
                {
                  label: { en: 'Pool lane', ar: 'حارة البيسين' },
                  values: ['—', '✓', '✓'],
                },
                {
                  label: { en: 'Coach check-in', ar: 'متابعة كوتش' },
                  values: ['—', ar ? 'شهري' : 'Monthly', ar ? 'أسبوعي' : 'Weekly'],
                },
                {
                  label: { en: 'Guest pass', ar: 'دخول صاحب' },
                  values: ['—', '—', ar ? '٢ شهرياً' : '2 / month'],
                },
                {
                  label: { en: 'Freeze', ar: 'تجميد' },
                  values: ['—', ar ? '٧ أيام' : '7 days', ar ? '٣٠ يوم' : '30 days'],
                },
              ].map((row) => (
                <tr key={row.label.en}>
                  <td>{row.label[locale]}</td>
                  {row.values.map((value, index) => (
                    <td key={index} className="muted">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap faq-wrap">
          <h2>{l('faq')}</h2>
          {faqs.map((faq) => (
            <details key={faq.q.en} className="faq">
              <summary>{faq.q[locale]}</summary>
              <p>{faq.a[locale]}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
