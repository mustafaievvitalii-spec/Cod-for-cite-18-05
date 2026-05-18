import type { Metadata, Viewport } from 'next';
import './globals.css';


export const metadata: Metadata = {
  metadataBase: new URL('https://docexpert.ua'),
  title: 'DocExpert — дистанційне відновлення посвідчення водія для українців за кордоном',
  description:
    'Професійний супровід відновлення, верифікації та перевипуску посвідчення водія дистанційно для українців за кордоном. Внесення в Дію, перевірка реєстрів МВС, доставка в Європу.',
  openGraph: {
    title: 'DocExpert — відновлення посвідчення водія дистанційно',
    description:
      'Офіційний супровід процедур з посвідченнями водія для українців за кордоном: Дія, МВС, перевипуск пластикового посвідчення та доставка в Європу.',
    url: 'https://docexpert.ua',
    siteName: 'DocExpert',
    locale: 'uk_UA',
    type: 'website'
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#07111f'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className="scroll-smooth">
      <body className="bg-ink text-white antialiased">{children}</body>
    </html>
  );
}
