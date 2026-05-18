'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock3,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe2,
  IdCard,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

const phone = '+380963925481';
const normalizedPhone = '380963925481';
const whatsappUrl = `https://wa.me/${normalizedPhone}?text=${encodeURIComponent('Вітаю! Хочу отримати консультацію DocExpert щодо посвідчення водія.')}`;
const viberUrl = `viber://chat?number=%2B${normalizedPhone}`;

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const situations = [
  ['Втрачене посвідчення водія', IdCard],
  ['Посвідчення не відображається в Дії', FileCheck2],
  ['Помилки у базі МВС', AlertTriangle],
  ['Старий зразок посвідчення', FileText],
  ['Відсутність посвідчення в реєстрі', Fingerprint],
  ['Відсутність фото в Дії', UserCheck],
  ['Відмова при замовленні посвідчення через Дію', LockKeyhole],
  ['Допомога для українців за кордоном', Globe2]
] as const;

const timeline = [
  'Перевірка документів та ситуації клієнта',
  'Верифікація посвідчення через державні реєстри',
  'Оновлення посвідчення в Дії',
  'Замовлення нового пластикового посвідчення',
  'Отримання документів в Україні',
  'Доставка документів клієнту за кордон'
];

const documents = ['Фото посвідчення водія', 'Закордонний паспорт', 'Внутрішній паспорт / ID-карта', 'ІПН', 'Прописка', 'Додаткові документи за потреби'];

const nuances = [
  'Посвідчення до 2014 року часто відсутні в електронному реєстрі',
  'Дія може не підтягувати посвідчення автоматично',
  'Помилки у базі МВС можуть блокувати процедуру',
  'Іноді відсутня цифрова фотографія',
  'Посвідчення з окупованих територій можуть вимагати додаткової перевірки',
  'Для деяких процедур необхідна попередня верифікація посвідчення'
];

const notSupported = [
  'Виготовлення посвідчення “з нуля”',
  'Додавання нових категорій',
  'Відновлення після ст.130 КУпАП',
  'Підроблені документи',
  'Процедури, які вимагають складання іспитів в Україні'
];

const terms = [
  'Попередня перевірка документів',
  'Договір про надання послуг',
  'Часткова передплата на фірмовий рахунок компанії',
  'Фото та підтвердження результату',
  'Посвідчення оновлюється в Дії перед фінальним етапом',
  'Фінальна оплата перед відправкою документів',
  'Можливість особистого отримання документів у Польщі або Чехії'
];

const faqs = [
  ['Як ви вносите посвідчення в Дію?', 'Наш юрист подає офіційний запит до МВС з проханням провести верифікацію посвідчення водія. Після оновлення інформації посвідчення з’являється в Дії або оновлюється до нового зразка.'],
  ['Це офіційна процедура?', 'Так. Посвідчення замовляється через державний застосунок «Дія» або Кабінет водія. Ми надаємо організаційний супровід та допомагаємо з доставкою документів у Європу.'],
  ['Як я можу перевірити результат?', 'Перед фінальним етапом посвідчення оновлюється в Дії. Клієнт може самостійно перевірити інформацію у застосунку.'],
  ['Чи можу я відновити посвідчення після обміну на європейське?', 'Ні. Якщо Україна отримала інформацію про офіційний обмін посвідчення на європейське, дистанційне відновлення неможливе.'],
  ['Що робити, якщо я не можу авторизуватись у Дії?', 'Наш менеджер допоможе пройти авторизацію через банк або документи та підкаже, як правильно налаштувати Дію.'],
  ['Що робити, якщо Дія дає відмову при замовленні посвідчення?', 'У більшості випадків проблема пов’язана з помилками або відсутністю даних у реєстрі МВС. Для цього необхідно провести верифікацію посвідчення.'],
  ['Чи допомагаєте ви за відсутності прописки в Україні?', 'Так, у багатьох випадках відсутність прописки не є проблемою. Ситуація перевіряється індивідуально.'],
  ['Чи допомагаєте, якщо в Дії не підтягується фото?', 'Так. Це одна з найпоширеніших проблем. У більшості випадків її можна вирішити через верифікацію даних.'],
  ['Чи потрібно їхати в Україну?', 'У більшості випадків — ні. Процедура проходить дистанційно.'],
  ['Чи можна оплатити послугу при отриманні?', 'Так, у деяких випадках можлива фінальна оплата при особистому отриманні документів у Польщі або Чехії.']
] as const;

function Timer() {
  const [seconds, setSeconds] = useState(7200);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const formatted = useMemo(() => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }, [seconds]);

  return (
    <div className="text-center">
      <motion.div animate={{ scale: seconds > 0 ? [1, 1.015, 1] : 1 }} transition={{ duration: 1.8, repeat: seconds > 0 ? Infinity : 0 }} className="font-display text-4xl text-champagne sm:text-5xl">
        {formatted}
      </motion.div>
      <p className="mt-2 text-sm text-white/62">
        {seconds > 0 ? 'Час для пріоритетної безкоштовної перевірки' : 'Залиште заявку — менеджер перевірить доступність консультації'}
      </p>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-120px' }} transition={{ duration: 0.6 }} className="mx-auto mb-12 max-w-3xl text-center">
      <span className="section-label">{eyebrow}</span>
      <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-8 text-white/66">{description}</p> : null}
    </motion.div>
  );
}

function CtaButton({ href, children, variant = 'gold' }: { href: string; children: React.ReactNode; variant?: 'gold' | 'ghost' | 'dark' }) {
  const styles = variant === 'gold' ? 'bg-gradient-to-r from-champagne to-gold text-ink shadow-glow hover:shadow-[0_0_60px_rgba(216,180,106,.32)]' : variant === 'dark' ? 'border border-white/10 bg-white/10 text-white hover:border-gold/40 hover:bg-white/15' : 'border border-gold/30 text-champagne hover:bg-gold/10';
  return (
    <motion.a href={href} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className={`premium-button ${styles}`}>
      <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-[120%] bg-white/30 blur-xl animate-shimmer" />
      <span className="relative z-10 flex items-center gap-2">{children}<ArrowRight className="h-4 w-4" /></span>
    </motion.a>
  );
}

function PremiumCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div variants={fadeIn} whileHover={{ y: -8, transition: { duration: 0.25 } }} className={`glass-panel rounded-[2rem] p-6 transition duration-300 hover:border-gold/30 hover:bg-white/[0.085] ${className}`}>{children}</motion.div>;
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {faqs.map(([question, answer], index) => (
        <motion.div key={question} variants={fadeIn} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.055] backdrop-blur-xl">
          <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left text-lg font-semibold text-white">
            {question}
            <motion.span animate={{ rotate: open === index ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-gold" /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === index ? (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: 'easeInOut' }}>
                <p className="border-t border-white/10 px-6 py-5 leading-8 text-white/68">{answer}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[2rem] p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {['Ім’я', 'Країна перебування', 'Рік видачі посвідчення', 'Телефон або месенджер'].map((label) => (
          <label key={label} className="block text-sm font-medium text-white/72">
            {label}
            <input required className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50 focus:bg-white/[0.1]" placeholder={label} />
          </label>
        ))}
      </div>
      <label className="mt-5 block text-sm font-medium text-white/72">
        Опишіть проблему
        <textarea required rows={5} className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50 focus:bg-white/[0.1]" placeholder="Коротко опишіть вашу ситуацію" />
      </label>
      <button className="premium-button mt-6 w-full bg-gradient-to-r from-champagne to-gold text-ink shadow-glow sm:w-auto" type="submit">
        Надіслати заявку <ArrowRight className="ml-2 h-4 w-4" />
      </button>
      <AnimatePresence>
        {submitted ? (
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
            Дякуємо, ми зв’яжемося з вами найближчим часом.
          </motion.p>
        ) : null}
      </AnimatePresence>
    </form>
  );
}

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 105]);
  const visualY = useTransform(scrollY, [0, 700], [0, -70]);

  return (
    <main className="relative overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-ink" />
      <motion.div style={{ y: heroY }} className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[760px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,180,106,.20),transparent_62%)] blur-3xl" />

      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-ink/60 backdrop-blur-2xl">
        <div className="container-premium flex h-20 items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold"><Scale className="h-5 w-5" /></span>
            <span><strong className="block font-display text-xl">DocExpert</strong><span className="text-xs text-white/54">Юридичний супровід</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-white/66 lg:flex">
            <a className="transition hover:text-champagne" href="#services">Ситуації</a>
            <a className="transition hover:text-champagne" href="#pricing">Вартість</a>
            <a className="transition hover:text-champagne" href="#process">Процедура</a>
            <a className="transition hover:text-champagne" href="#faq">FAQ</a>
          </nav>
          <a href={`tel:${phone}`} className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/78 transition hover:border-gold/40 hover:text-champagne sm:flex"><Phone className="h-4 w-4" /> {phone}</a>
        </div>
      </header>

      <section id="top" className="relative min-h-screen pt-28">
        <div className="absolute inset-0 -z-10 bg-legal-grid bg-[size:72px_72px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="container-premium grid min-h-[calc(100vh-7rem)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.span variants={fadeIn} className="section-label">Для українців за кордоном</motion.span>
            <motion.h1 variants={fadeIn} className="font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Відновлення посвідчення водія <span className="gold-text">дистанційно</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              Допомагаємо внести посвідчення в Дію, перевипустити пластикове посвідчення та виправити помилки в базі МВС без необхідності приїжджати в Україну.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-8 flex flex-wrap gap-3">
              {['Офіційна процедура', 'Робота через державні реєстри', 'Супровід клієнтів по Європі', 'Договір про надання послуг'].map((badge) => (
                <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/75 backdrop-blur-xl"><BadgeCheck className="h-4 w-4 text-gold" />{badge}</span>
              ))}
            </motion.div>
            <motion.div variants={fadeIn} className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <CtaButton href={viberUrl}>Написати у Viber</CtaButton>
              <CtaButton href={whatsappUrl} variant="dark">Написати у WhatsApp</CtaButton>
              <CtaButton href="#form" variant="ghost">Отримати консультацію</CtaButton>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: visualY }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
            <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-6 sm:p-8">
              <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-gold/20 blur-2xl" />
              <div className="rounded-[1.8rem] border border-white/10 bg-midnight/80 p-6">
                <div className="mb-7 flex items-center justify-between">
                  <div><p className="text-xs uppercase tracking-[0.3em] text-gold">Case file</p><h3 className="mt-2 font-display text-3xl">Driver ID</h3></div>
                  <ShieldCheck className="h-10 w-10 text-gold" />
                </div>
                <div className="space-y-4">
                  {['Перевірка реєстрів', 'Верифікація даних МВС', 'Оновлення в Дії', 'Доставка в Європу'].map((item, index) => (
                    <motion.div key={item} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + index * 0.12 }} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                      <span className="text-white/72">{item}</span><Check className="h-5 w-5 text-gold" />
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-4 -left-4 rounded-3xl border border-gold/20 bg-ink/80 p-5 shadow-glow backdrop-blur-xl">
                <p className="text-sm text-white/60">Контактна особа</p><p className="mt-1 text-xl font-semibold text-white">Віталій</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-premium -mt-6 pb-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-panel relative overflow-hidden rounded-[2.2rem] p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gold/12 via-white/[0.03] to-blue-400/10" />
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_auto]">
            <div>
              <span className="mb-4 inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-champagne">Лише 10 місць</span>
              <h2 className="font-display text-3xl text-white sm:text-4xl">Безкоштовна перевірка ситуації для перших 10 заявок</h2>
              <p className="mt-4 max-w-3xl leading-8 text-white/68">Залиште заявку сьогодні — ми безкоштовно перевіримо вашу ситуацію та підкажемо, чи можливо відновити або перевипустити посвідчення дистанційно.</p>
              <p className="mt-3 text-sm text-white/46">Кількість безкоштовних перевірок обмежена через індивідуальний аналіз кожної ситуації.</p>
            </div>
            <Timer />
            <CtaButton href="#form">Залишити заявку</CtaButton>
          </div>
        </motion.div>
      </section>

      <section id="services" className="container-premium py-20">
        <SectionTitle eyebrow="Ситуації" title="З якими ситуаціями ми допомагаємо" description="Аналізуємо документи, реєстрові дані та оптимальний маршрут процедури без зайвого шуму й агресивних обіцянок." />
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {situations.map(([item, Icon]) => <PremiumCard key={item}><Icon className="mb-6 h-8 w-8 text-gold" /><h3 className="text-lg font-semibold leading-7 text-white">{item}</h3></PremiumCard>)}
        </motion.div>
      </section>

      <section id="pricing" className="container-premium py-20">
        <SectionTitle eyebrow="Вартість та терміни" title="Прозорі пакети супроводу" description="Кожна ситуація попередньо аналізується індивідуально." />
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { title: 'Верифікація посвідчення', price: '200€', points: ['Оновлення інформації в державних реєстрах', 'Внесення посвідчення в Дію', 'Термін виконання: до 1 місяця'] },
            { title: 'Перевипуск пластикового посвідчення', price: '300€', points: ['Замовлення нового посвідчення', 'Отримання документів в Україні', 'Доставка в Європу', 'Термін виконання: до 3-х тижнів'] }
          ].map(({ title, price, points }) => (
            <PremiumCard key={title} className="p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><h3 className="font-display text-3xl">{title}</h3><p className="font-display text-5xl text-champagne">{price}</p></div>
              <ul className="mt-8 space-y-4">{points.map((point) => <li key={point} className="flex gap-3 text-white/70"><Check className="mt-1 h-5 w-5 flex-none text-gold" />{point}</li>)}</ul>
              <div className="mt-8"><CtaButton href="#form" variant="ghost">Обрати консультацію</CtaButton></div>
            </PremiumCard>
          ))}
        </div>
      </section>

      <section id="process" className="container-premium py-20">
        <SectionTitle eyebrow="Процедура" title="Як проходить процедура" />
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-gold via-white/20 to-transparent md:left-1/2" />
          {timeline.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className={`relative mb-8 flex ${index % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
              <div className="ml-14 w-full rounded-3xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl md:ml-0 md:w-[46%]">
                <span className="mb-4 inline-grid h-10 w-10 place-items-center rounded-full bg-gold text-ink font-bold">{index + 1}</span>
                <h3 className="text-xl font-semibold leading-8">{step}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-premium grid gap-6 py-20 lg:grid-cols-2">
        <PremiumCard className="p-8"><h2 className="font-display text-4xl">Необхідні документи</h2><List items={documents} icon={<FileText className="h-5 w-5" />} /></PremiumCard>
        <PremiumCard className="p-8"><h2 className="font-display text-4xl">Важливі нюанси</h2><List items={nuances} icon={<Clock3 className="h-5 w-5" />} /></PremiumCard>
      </section>

      <section className="container-premium py-20">
        <div className="rounded-[2.2rem] border border-amber-300/20 bg-amber-400/[0.07] p-6 shadow-premium backdrop-blur-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1fr]"><div><span className="section-label border-amber-300/25 bg-amber-300/10 text-amber-100">Важливо</span><h2 className="font-display text-4xl">У яких випадках ми НЕ допомагаємо</h2></div><List items={notSupported} icon={<AlertTriangle className="h-5 w-5" />} /></div>
        </div>
      </section>

      <section className="container-premium py-20">
        <SectionTitle eyebrow="Співпраця" title="Умови співпраці та оплата" />
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {terms.map((term) => <PremiumCard key={term}><BriefcaseBusiness className="mb-5 h-7 w-7 text-gold" /><p className="leading-7 text-white/74">{term}</p></PremiumCard>)}
        </motion.div>
      </section>

      <section id="faq" className="container-premium py-20">
        <SectionTitle eyebrow="FAQ" title="Поширені питання" description="Відповідаємо спокійно й предметно — без завищених очікувань та неперевірених гарантій." />
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}><FAQ /></motion.div>
      </section>

      <section className="container-premium py-20">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <PremiumCard className="p-8"><span className="section-label">Про нас</span><h2 className="font-display text-4xl">DocExpert</h2><p className="mt-5 text-lg leading-8 text-white/68">Спеціалізуємось на дистанційному супроводі процедур, пов’язаних з посвідченнями водія для українців за кордоном.</p></PremiumCard>
          <PremiumCard className="p-8"><span className="section-label">Фінальний крок</span><h2 className="font-display text-4xl">Потрібна перевірка вашої ситуації?</h2><p className="mt-5 text-lg leading-8 text-white/68">Перед початком роботи ми перевіримо документи та підкажемо, чи можливо відновити або перевипустити посвідчення дистанційно.</p><div className="mt-6 flex flex-wrap gap-3 text-white/72"><span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-gold" />{phone}</span><span className="inline-flex items-center gap-2"><UserCheck className="h-4 w-4 text-gold" />Віталій</span><span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-gold" />Viber / WhatsApp</span></div><div className="mt-8"><CtaButton href="#form">Отримати консультацію</CtaButton></div></PremiumCard>
        </div>
      </section>

      <section id="form" className="container-premium py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}><span className="section-label">Заявка</span><h2 className="font-display text-4xl sm:text-5xl">Залиште дані для перевірки</h2><p className="mt-5 text-lg leading-8 text-white/68">Менеджер уточнить деталі, підкаже перелік документів і запропонує безпечний формат комунікації.</p><div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-white/68"><MapPin className="mb-3 h-6 w-6 text-gold" />Працюємо з клієнтами по Європі. Особисте отримання можливе у Польщі або Чехії за домовленістю.</div></motion.div>
          <LeadForm />
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="container-premium flex flex-col gap-5 text-sm text-white/48 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 DocExpert. Професійний супровід документальних процедур.</p><p>{phone} · Віталій</p></div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <motion.a href={whatsappUrl} aria-label="WhatsApp" whileHover={{ scale: 1.06, y: -2 }} className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl"><MessageCircle className="h-6 w-6" /></motion.a>
        <motion.a href={viberUrl} aria-label="Viber" whileHover={{ scale: 1.06, y: -2 }} className="grid h-14 w-14 place-items-center rounded-full bg-[#7360F2] text-white shadow-2xl"><Phone className="h-6 w-6" /></motion.a>
      </div>
    </main>
  );
}

function List({ items, icon }: { items: string[]; icon: React.ReactNode }) {
  return <ul className="mt-7 space-y-4">{items.map((item) => <li key={item} className="flex gap-3 leading-7 text-white/72"><span className="mt-1 text-gold">{icon}</span>{item}</li>)}</ul>;
}
