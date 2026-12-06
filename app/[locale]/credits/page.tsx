import type { Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

const items = [
  'Kinetic Gym is a sample template, not a real gym.',
  'Names, coaches, prices, timetables and reviews are fictional.',
  'Photographs are used under the Unsplash and Pexels licences.',
  'Typefaces: Anton, Inter and Cairo, licensed under the SIL Open Font License.',
  'Built with Next.js and React. No tracking scripts, no analytics, no cookies beyond the theme and language choice.',
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="kicker">{ar ? 'التراخيص' : 'Licences'}</p>
        <h1>{ar ? 'من عمل إيه، وإيه اللي حقيقي' : 'What is real here, and what is not'}</h1>
        <ul className="checks">
          {(ar
            ? [
                'كينيتيك جيم قالب تجريبي، مش جيم حقيقي.',
                'الأسماء والكوتشز والأسعار والجداول والمراجعات خيالية.',
                'الصور مستخدمة بترخيص Unsplash و Pexels.',
                'الخطوط: Anton و Inter و Cairo بترخيص SIL Open Font.',
                'مبني بـ Next.js و React. مفيش تتبع ولا تحليلات ولا كوكيز غير اختيار الثيم واللغة.',
              ]
            : items
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="muted small">
          {ar
            ? 'القالب من صنع أحمد حسين. لو حبيت نسخة لاسمك، التصميم والألوان والصور بتتغير بالكامل.'
            : 'Template by Ahmed Hussien. A version for your own name gets its own palette, photos and type.'}
        </p>
      </div>
    </section>
  );
}
