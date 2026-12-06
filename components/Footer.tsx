import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'Coached strength floor, boxing ring and a 25 m pool under one roof. First session is free.',
    ar: 'صالة أثقال بكوتش، حلبة ملاكمة، وحوض ٢٥ متر تحت سقف واحد. أول حصة مجاناً.',
  },
  train: { en: 'Train', ar: 'اتمرن' },
  programs: { en: 'Programs', ar: 'البرامج' },
  plans: { en: 'Plans', ar: 'الأسعار' },
  schedule: { en: 'Schedule', ar: 'الجدول' },
  coaches: { en: 'Coaches', ar: 'الكوتشز' },
  gym: { en: 'Gym', ar: 'الجيم' },
  join: { en: 'Join', ar: 'اشترك' },
  contact: { en: 'Contact', ar: 'تواصل' },
  licences: { en: 'Licences', ar: 'التراخيص' },
  visit: { en: 'Visit', ar: 'زورنا' },
  address: { en: '45 Sample Avenue, Alexandria (fictional)', ar: '٤٥ شارع تجريبي، الإسكندرية (خيالي)' },
  hours: { en: 'Daily 06:00 - 24:00 · Friday from 14:00', ar: 'يومياً ٠٦:٠٠ - ٢٤:٠٠ · الجمعة من ١٤:٠٠' },
  note: {
    en: 'Sample template: names, prices, coaches and reviews are fictional. Photos are real and openly licensed.',
    ar: 'قالب تجريبي: الأسماء والأسعار والكوتشز والمراجعات خيالية. الصور حقيقية بترخيص مفتوح.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand" style={{ marginBottom: '.7rem', color: 'var(--bone)' }}>
              <span className="block">K</span> Kinetic
            </div>
            <p style={{ maxWidth: '32ch' }}>{l('blurb')}</p>
          </div>
          <div>
            <h4>{l('train')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/programs`}>{l('programs')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/plans`}>{l('plans')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/schedule`}>{l('schedule')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/coaches`}>{l('coaches')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('gym')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/join`}>{l('join')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`}>{l('contact')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/credits`}>{l('licences')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('visit')}</h4>
            <ul>
              <li>
                <a href="tel:+201000000001" dir="ltr">
                  +20 100 000 0001
                </a>
              </li>
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li>{l('address')}</li>
              <li>{l('hours')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Kinetic Gym</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
