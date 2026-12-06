import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  programs: { en: 'Programs', ar: 'البرامج' },
  plans: { en: 'Plans', ar: 'الأسعار' },
  schedule: { en: 'Schedule', ar: 'الجدول' },
  coaches: { en: 'Coaches', ar: 'الكوتشز' },
  join: { en: 'Join', ar: 'اشترك' },
  free: { en: 'First session free', ar: 'أول حصة مجاناً' },
  hours: { en: 'Open 6am to midnight', ar: 'مفتوح من ٦ ص لـ ١٢ م' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  switchTo: { en: 'ع', ar: 'EN' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <>
      <div className="ticker">
        <div className="wrap">
          <span>{l('free')}</span>
          <span style={{ display: 'flex', gap: '1.2rem' }}>
            <span>{l('hours')}</span>
            <a href="tel:+201000000001" dir="ltr">
              +20 100 000 0001
            </a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap header-inner">
          <Link className="brand" href={`/${locale}`}>
            <span className="block">K</span> Kinetic
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href={`/${locale}/programs`}>{l('programs')}</Link>
            <Link href={`/${locale}/plans`}>{l('plans')}</Link>
            <Link href={`/${locale}/schedule`}>{l('schedule')}</Link>
            <Link href={`/${locale}/coaches`}>{l('coaches')}</Link>
          </nav>
          <div className="tools">
            <LocaleSwitch locale={locale} label={l('switchTo')} />
            <ThemeToggle dark={l('dark')} light={l('light')} />
            <Link className="btn" href={`/${locale}/join`}>
              {l('join')}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
