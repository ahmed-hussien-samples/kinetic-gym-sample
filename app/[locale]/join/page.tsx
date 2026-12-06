import type { Locale } from '@/lib/i18n';
import { JoinForm } from '@/components/JoinForm';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function JoinPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap join-grid">
        <div>
          <p className="kicker">{ar ? 'اشترك' : 'Join'}</p>
          <h1>{ar ? 'أول حصة مجاناً، من غير كارت' : 'First session free, no card needed'}</h1>
          <p className="lead">
            {ar
              ? 'ابعت البيانات وهنكلمك في نفس اليوم نحدد ميعاد. التقييم ٢٠ دقيقة وبعدها تدخل حصة كاملة.'
              : 'Send your details and we call the same day to book you in. The assessment takes 20 minutes, then you join a full session.'}
          </p>
          <ul className="checks">
            <li>{ar ? 'تقييم حركة ٢٠ دقيقة' : 'A 20-minute movement assessment'}</li>
            <li>{ar ? 'حصة كاملة مع المجموعة' : 'A full session with the group'}</li>
            <li>{ar ? 'خطة مكتوبة لو كمّلت' : 'A written plan if you continue'}</li>
            <li>{ar ? 'مفيش مكالمات بعد كده' : 'No calls afterwards'}</li>
          </ul>
          <div className="notice">
            <strong>{ar ? 'العنوان' : 'Where we are'}</strong>
            <p>
              {ar ? '٤٥ شارع تجريبي، الإسكندرية (خيالي)' : '45 Sample Avenue, Alexandria (fictional)'}
              <br />
              <a href="tel:+201000000001" dir="ltr">
                +20 100 000 0001
              </a>
            </p>
          </div>
        </div>
        <div className="form-card">
          <JoinForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
