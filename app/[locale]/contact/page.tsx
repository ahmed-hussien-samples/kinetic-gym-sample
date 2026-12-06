import type { Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">{ar ? 'تواصل' : 'Contact'}</p>
          <h1>{ar ? 'كلمنا، بنرد بنفسنا' : 'Talk to us, a person answers'}</h1>
          <p className="lead">
            {ar
              ? 'الاستقبال مفتوح من ٦ الصبح لحد نص الليل. لو مشغولين، ابعت واتساب وهنرد في نفس اليوم.'
              : 'The desk is open 6 am to midnight. If the line is busy, message us and we reply the same day.'}
          </p>
          <dl className="contact-list">
            <div>
              <dt>{ar ? 'الموبايل' : 'Phone'}</dt>
              <dd>
                <a href="tel:+201000000001" dir="ltr">
                  +20 100 000 0001
                </a>
              </dd>
            </div>
            <div>
              <dt>{ar ? 'الإيميل' : 'Email'}</dt>
              <dd>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </dd>
            </div>
            <div>
              <dt>{ar ? 'العنوان' : 'Address'}</dt>
              <dd>{ar ? '٤٥ شارع تجريبي، الإسكندرية (خيالي)' : '45 Sample Avenue, Alexandria (fictional)'}</dd>
            </div>
            <div>
              <dt>{ar ? 'المواعيد' : 'Hours'}</dt>
              <dd>{ar ? 'يومياً ٠٦:٠٠ - ٢٤:٠٠ · الجمعة من ١٤:٠٠' : 'Daily 06:00 - 24:00 · Friday from 14:00'}</dd>
            </div>
          </dl>
        </div>
        <div className="map-card">
          <img src="/img/g6.jpg" alt="" />
          <p>
            {ar
              ? 'بعد المترو ٦ دقايق مشي، ورا المبنى ١٢ مكان باركينج. (خريطة تجريبية)'
              : 'Six minutes on foot from the metro, twelve parking spaces behind the building. (Sample map stand-in.)'}
          </p>
        </div>
      </div>
    </section>
  );
}
