import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Headphones,
  Instagram,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  BRAND,
  COPY,
  Lang,
  PROCESS_STEPS,
  SERVICES,
  ServiceItem,
} from './data/content';

const LANGS: Lang[] = ['uz', 'ru', 'en'];

function validatePhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('pride-card-lang') as Lang | null;
      return saved && LANGS.includes(saved) ? saved : 'uz';
    } catch {
      return 'uz';
    }
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [clientName, setClientName] = useState('');
  const [carModel, setCarModel] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Inline quick-reservation form state in Contact section
  const [inlineServiceId, setInlineServiceId] = useState<string>(SERVICES[0].id);
  const [inlineName, setInlineName] = useState('');
  const [inlineCar, setInlineCar] = useState('');
  const [inlinePhone, setInlinePhone] = useState('+998 ');
  const [inlineError, setInlineError] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('pride-card-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const openModalWithService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSubmitted(false);
    setFormError('');
    setModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(phone)) {
      setFormError(COPY.booking.invalidPhone[lang]);
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(inlinePhone)) {
      setInlineError(COPY.booking.invalidPhone[lang]);
      return;
    }
    setInlineError('');
    setInlineSubmitted(true);
  };

  const getServiceTitle = (id: string) => {
    const found = SERVICES.find((s) => s.id === id);
    return found ? found.title[lang] : SERVICES[0].title[lang];
  };

  const buildTelegramShareHref = (serviceId: string, name: string, car: string, tel: string) => {
    const text = [
      `PRIDE DETAILING RRH`,
      `${COPY.booking.serviceLabel[lang]}: ${getServiceTitle(serviceId)}`,
      name ? `${COPY.booking.nameLabel[lang]}: ${name}` : '',
      car ? `${COPY.booking.carLabel[lang]}: ${car}` : '',
      tel ? `${COPY.booking.phoneLabel[lang]}: ${tel}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `${BRAND.telegram}?text=${encodeURIComponent(text)}`;
  };

  const currentYear = new Date().getFullYear();

  return (
    <div id="top" className="min-h-screen bg-[#090B0A] text-[#F3F1ED]">
      {/* Fixed 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#090B0A]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28B463]"
          >
            <img
              src="/logo.jpg"
              alt="PRIDE DETAILING RRH"
              className="w-9 h-9 rounded-full object-cover border border-white/20"
            />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-wider uppercase text-[#F3F1ED]">
              {BRAND.name}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A3ABA4]"
          >
            <a
              href="#xizmatlar"
              className="hover:text-[#F3F1ED] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#28B463]"
            >
              {COPY.nav.services[lang]}
            </a>
            <a
              href="#jarayon"
              className="hover:text-[#F3F1ED] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#28B463]"
            >
              {COPY.nav.process[lang]}
            </a>
            <a
              href="#aloqa"
              className="hover:text-[#F3F1ED] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#28B463]"
            >
              {COPY.nav.contact[lang]}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openModalWithService(SERVICES[0].id)}
            className="px-4 sm:px-5 py-2.5 min-h-[40px] bg-[#1F8A4D] hover:bg-[#259E59] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {COPY.nav.bookCta[lang]}
          </button>
        </div>
      </header>

      <main>
        {/* Hero Split */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-[#A3ABA4] tracking-wide">
                    {COPY.hero.eyebrow[lang]}
                  </span>

                  <div
                    role="group"
                    aria-label="Language"
                    className="inline-flex items-center p-1 bg-[#121614] border border-white/[0.08] rounded-md"
                  >
                    {LANGS.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`px-3 py-1.5 min-h-[34px] text-xs font-mono uppercase rounded transition-colors duration-150 cursor-pointer ${
                          lang === code
                            ? 'bg-[#F3F1ED] text-[#090B0A] font-medium'
                            : 'text-[#A3ABA4] hover:text-[#F3F1ED]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-bold uppercase leading-[1.03] tracking-tight text-[#F3F1ED] [text-wrap:balance]">
                  {COPY.hero.headline[lang]}
                </h1>

                <p className="text-[15px] sm:text-base leading-[1.7] text-[#A3ABA4] max-w-xl">
                  {COPY.hero.sub[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => openModalWithService(SERVICES[0].id)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] bg-[#1F8A4D] hover:bg-[#259E59] text-white text-sm font-semibold rounded-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>{COPY.hero.primaryBtn[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#121614] hover:bg-[#191F1C] border border-white/[0.12] text-[#F3F1ED] text-sm font-mono tabular-nums rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#28B463]" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Instant Vizitka Direct Links Bar */}
              <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-3">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-3.5 py-2.5 min-h-[44px] bg-[#111512] hover:bg-[#171C18] border border-white/[0.08] rounded-md text-xs font-medium text-[#E0DDD7] transition-colors duration-150"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Instagram className="w-4 h-4 text-[#28B463] shrink-0" />
                    <span className="truncate">Instagram</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7F8880] group-hover:text-white shrink-0" />
                </a>

                <a
                  href={BRAND.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-3.5 py-2.5 min-h-[44px] bg-[#111512] hover:bg-[#171C18] border border-white/[0.08] rounded-md text-xs font-medium text-[#E0DDD7] transition-colors duration-150"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Send className="w-4 h-4 text-[#28B463] shrink-0" />
                    <span className="truncate">Telegram</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7F8880] group-hover:text-white shrink-0" />
                </a>

                <a
                  href={BRAND.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-3.5 py-2.5 min-h-[44px] bg-[#111512] hover:bg-[#171C18] border border-white/[0.08] rounded-md text-xs font-medium text-[#E0DDD7] transition-colors duration-150"
                >
                  <span className="flex items-center gap-2 truncate">
                    <MapPin className="w-4 h-4 text-[#28B463] shrink-0" />
                    <span className="truncate">{COPY.channels.location.title[lang]}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7F8880] group-hover:text-white shrink-0" />
                </a>

                <a
                  href={BRAND.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-3.5 py-2.5 min-h-[44px] bg-[#111512] hover:bg-[#171C18] border border-white/[0.08] rounded-md text-xs font-medium text-[#E0DDD7] transition-colors duration-150"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Headphones className="w-4 h-4 text-[#28B463] shrink-0" />
                    <span className="truncate">Admin</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7F8880] group-hover:text-white shrink-0" />
                </a>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-white/[0.08] bg-[#111512] min-h-[280px] sm:min-h-[380px] lg:min-h-full">
              <img
                src={BRAND.heroImage}
                alt="PRIDE DETAILING RRH Studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/85 via-[#090B0A]/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo.jpg"
                    alt="PRIDE DETAILING RRH"
                    className="w-11 h-11 rounded-full object-cover border border-white/25"
                  />
                  <div>
                    <div className="font-display text-base uppercase tracking-wider text-white">
                      {BRAND.name}
                    </div>
                    <div className="text-xs text-[#C7CBC6]">
                      {COPY.hero.heroCaption[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {COPY.metrics.map((metric, idx) => (
              <div
                key={metric.value}
                className={`flex flex-col gap-1.5 ${
                  idx > 0 ? 'lg:border-l lg:border-white/[0.08] lg:pl-7' : ''
                } ${idx < 3 ? 'lg:pr-7' : ''}`}
              >
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#F3F1ED] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs sm:text-sm text-[#A3ABA4]">
                  {metric.label[lang]}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Services Bento Grid */}
        <section
          id="xizmatlar"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.08]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-[#F3F1ED]">
                {COPY.sections.servicesTitle[lang]}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A3ABA4] max-w-2xl">
                {COPY.sections.servicesSub[lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {SERVICES.map((service, index) => {
              // Asymmetric Bento spans: 0 & 3 wide (7 cols), 1 & 2 (5 cols), 4 & 5 (6 cols each)
              const colSpan =
                index === 0 || index === 3
                  ? 'lg:col-span-7'
                  : index === 1 || index === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

              return (
                <ServiceCard
                  key={service.id}
                  service={service}
                  lang={lang}
                  colSpan={colSpan}
                  onSelect={() => openModalWithService(service.id)}
                />
              );
            })}
          </div>
        </section>

        {/* Precision Protocol */}
        <section
          id="jarayon"
          className="bg-[#0D100E] border-y border-white/[0.08]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-[#F3F1ED] mb-10">
              {COPY.sections.processTitle[lang]}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="border-t border-white/[0.12] pt-5 flex flex-col gap-3"
                >
                  <span className="font-mono text-sm text-[#28B463] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-display text-xl font-medium uppercase tracking-wide text-[#F3F1ED]">
                    {step.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A3ABA4]">
                    {step.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official Vizitka Channels + Quick Booking */}
        <section
          id="aloqa"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Official Channels */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-[#F3F1ED]">
                  {COPY.sections.contactTitle[lang]}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#A3ABA4] leading-relaxed">
                  {COPY.sections.contactSub[lang]}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <ChannelRow
                  href={BRAND.instagram}
                  external
                  icon={<Instagram className="w-5 h-5 text-[#28B463]" />}
                  title={COPY.channels.instagram.title}
                  subtitle={COPY.channels.instagram.sub[lang]}
                />
                <ChannelRow
                  href={BRAND.telegram}
                  external
                  icon={<Send className="w-5 h-5 text-[#28B463]" />}
                  title={COPY.channels.telegram.title}
                  subtitle={COPY.channels.telegram.sub[lang]}
                />
                <ChannelRow
                  href={BRAND.maps}
                  external
                  icon={<MapPin className="w-5 h-5 text-[#28B463]" />}
                  title={COPY.channels.location.title[lang]}
                  subtitle={COPY.channels.location.sub[lang]}
                />
                <ChannelRow
                  href={BRAND.phoneHref}
                  icon={<Phone className="w-5 h-5 text-[#28B463]" />}
                  title={COPY.channels.phone.title[lang]}
                  subtitle={COPY.channels.phone.sub}
                  monoSubtitle
                />
                <ChannelRow
                  href={BRAND.telegram}
                  external
                  icon={<Headphones className="w-5 h-5 text-[#28B463]" />}
                  title={COPY.channels.admin.title[lang]}
                  subtitle={COPY.channels.admin.sub[lang]}
                />
              </div>
            </div>

            {/* Quick Reservation Card */}
            <div className="lg:col-span-6 bg-[#111512] border border-white/[0.08] rounded-lg p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-[#F3F1ED]">
                {COPY.booking.cardTitle[lang]}
              </h3>
              <p className="mt-2 text-sm text-[#A3ABA4] leading-relaxed">
                {COPY.booking.cardDesc[lang]}
              </p>

              {inlineSubmitted ? (
                <div className="mt-6 p-5 bg-[#151D18] border border-[#1F8A4D]/50 rounded-md flex flex-col gap-4">
                  <div className="flex items-center gap-2.5 text-[#28B463] font-semibold text-base">
                    <Check className="w-5 h-5 shrink-0" />
                    <span>{COPY.booking.successTitle[lang]}</span>
                  </div>
                  <p className="text-sm text-[#C7CBC6] leading-relaxed">
                    {COPY.booking.successBody[lang]}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={buildTelegramShareHref(
                        inlineServiceId,
                        inlineName,
                        inlineCar,
                        inlinePhone
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#1F8A4D] hover:bg-[#259E59] text-white text-xs font-semibold rounded-md transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>{COPY.booking.tgBtn[lang]}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setInlineSubmitted(false)}
                      className="px-4 py-2.5 min-h-[42px] bg-transparent border border-white/15 hover:border-white/30 text-xs font-medium text-[#E0DDD7] rounded-md cursor-pointer"
                    >
                      OK
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInlineSubmit} className="mt-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="inline-service"
                      className="text-xs font-medium text-[#A3ABA4]"
                    >
                      {COPY.booking.serviceLabel[lang]}
                    </label>
                    <select
                      id="inline-service"
                      value={inlineServiceId}
                      onChange={(e) => setInlineServiceId(e.target.value)}
                      className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] focus:outline-none focus:border-[#28B463]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.num}. {s.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="inline-name"
                        className="text-xs font-medium text-[#A3ABA4]"
                      >
                        {COPY.booking.nameLabel[lang]}
                      </label>
                      <input
                        id="inline-name"
                        type="text"
                        required
                        value={inlineName}
                        onChange={(e) => setInlineName(e.target.value)}
                        placeholder={COPY.booking.namePlaceholder[lang]}
                        className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="inline-car"
                        className="text-xs font-medium text-[#A3ABA4]"
                      >
                        {COPY.booking.carLabel[lang]}
                      </label>
                      <input
                        id="inline-car"
                        type="text"
                        required
                        value={inlineCar}
                        onChange={(e) => setInlineCar(e.target.value)}
                        placeholder={COPY.booking.carPlaceholder[lang]}
                        className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="inline-phone"
                      className="text-xs font-medium text-[#A3ABA4]"
                    >
                      {COPY.booking.phoneLabel[lang]}
                    </label>
                    <input
                      id="inline-phone"
                      type="tel"
                      required
                      value={inlinePhone}
                      onChange={(e) => setInlinePhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm font-mono tabular-nums text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                    />
                  </div>

                  {inlineError && (
                    <p className="text-xs text-[#F87171]">{inlineError}</p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 h-12 px-5 bg-[#1F8A4D] hover:bg-[#259E59] text-white text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer"
                    >
                      {COPY.booking.submitBtn[lang]}
                    </button>
                    <a
                      href={buildTelegramShareHref(
                        inlineServiceId,
                        inlineName,
                        inlineCar,
                        inlinePhone
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-12 px-5 inline-flex items-center justify-center gap-2 bg-[#090B0A] hover:bg-[#171C18] border border-white/[0.12] text-sm font-medium text-[#F3F1ED] rounded-md transition-colors duration-150 whitespace-nowrap"
                    >
                      <Send className="w-4 h-4 text-[#28B463]" />
                      <span>{COPY.booking.tgBtn[lang]}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/[0.08] bg-[#070908]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7F8880]">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="PRIDE DETAILING RRH"
              className="w-7 h-7 rounded-full object-cover border border-white/15"
            />
            <span className="font-display text-sm tracking-wider uppercase text-[#E0DDD7]">
              PRIDE DETAILING RRH
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">© {currentYear} {COPY.footer.rights[lang]}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3F1ED] transition-colors"
            >
              Instagram
            </a>
            <a
              href={BRAND.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3F1ED] transition-colors"
            >
              Telegram
            </a>
            <a
              href={BRAND.phoneHref}
              className="font-mono tabular-nums text-[#C7CBC6] hover:text-[#F3F1ED] transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Reservation Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#111512] border border-white/[0.12] rounded-lg p-6 sm:p-7 relative shadow-2xl">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-md text-[#A3ABA4] hover:text-white hover:bg-white/[0.06] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="modal-title"
              className="font-display text-2xl font-semibold uppercase tracking-wide text-[#F3F1ED]"
            >
              {COPY.booking.cardTitle[lang]}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#A3ABA4]">
              {COPY.booking.cardDesc[lang]}
            </p>

            {submitted ? (
              <div className="mt-6 p-5 bg-[#151D18] border border-[#1F8A4D]/50 rounded-md flex flex-col gap-4">
                <div className="flex items-center gap-2.5 text-[#28B463] font-semibold text-base">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>{COPY.booking.successTitle[lang]}</span>
                </div>
                <p className="text-sm text-[#C7CBC6] leading-relaxed">
                  {COPY.booking.successBody[lang]}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildTelegramShareHref(
                      selectedServiceId,
                      clientName,
                      carModel,
                      phone
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#1F8A4D] hover:bg-[#259E59] text-white text-xs font-semibold rounded-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{COPY.booking.tgBtn[lang]}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 min-h-[42px] border border-white/15 hover:border-white/30 text-xs font-medium text-[#E0DDD7] rounded-md cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="mt-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-service"
                    className="text-xs font-medium text-[#A3ABA4]"
                  >
                    {COPY.booking.serviceLabel[lang]}
                  </label>
                  <select
                    id="modal-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] focus:outline-none focus:border-[#28B463]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.num}. {s.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-name"
                    className="text-xs font-medium text-[#A3ABA4]"
                  >
                    {COPY.booking.nameLabel[lang]}
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={COPY.booking.namePlaceholder[lang]}
                    className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-car"
                    className="text-xs font-medium text-[#A3ABA4]"
                  >
                    {COPY.booking.carLabel[lang]}
                  </label>
                  <input
                    id="modal-car"
                    type="text"
                    required
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder={COPY.booking.carPlaceholder[lang]}
                    className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-phone"
                    className="text-xs font-medium text-[#A3ABA4]"
                  >
                    {COPY.booking.phoneLabel[lang]}
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full h-11 px-3.5 bg-[#090B0A] border border-white/[0.12] rounded-md text-sm font-mono tabular-nums text-[#F3F1ED] placeholder:text-[#667067] focus:outline-none focus:border-[#28B463]"
                  />
                </div>

                {formError && <p className="text-xs text-[#F87171]">{formError}</p>}

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="w-full h-12 bg-[#1F8A4D] hover:bg-[#259E59] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {COPY.booking.submitBtn[lang]}
                  </button>
                  <a
                    href={buildTelegramShareHref(
                      selectedServiceId,
                      clientName,
                      carModel,
                      phone
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 border border-white/[0.12] hover:bg-white/[0.04] text-xs font-medium text-[#E0DDD7] rounded-md transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#28B463]" />
                    <span>{COPY.booking.tgBtn[lang]}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface ServiceCardProps {
  service: ServiceItem;
  lang: Lang;
  colSpan: string;
  onSelect: () => void;
}

function ServiceCard({ service, lang, colSpan, onSelect }: ServiceCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`${colSpan} bg-[#111512] border border-white/[0.08] rounded-lg overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5`}
    >
      <div>
        {service.image && !imgFailed ? (
          <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#171C18]">
            <img
              src={service.image}
              alt={service.title[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111512] via-[#111512]/20 to-transparent pointer-events-none" />
          </div>
        ) : (
          <div className="h-24 w-full bg-gradient-to-br from-[#171C18] via-[#111512] to-[#0C1410] border-b border-white/[0.06] px-6 flex items-center justify-between">
            <span className="font-display text-3xl text-[#28B463]/80 tabular-nums">
              {service.num}
            </span>
            <span className="font-mono text-xs text-[#A3ABA4] tabular-nums">
              {service.duration[lang]}
            </span>
          </div>
        )}

        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs text-[#A3ABA4]">
            <span className="font-mono text-[#28B463] tabular-nums">{service.num}</span>
            <span aria-hidden="true">·</span>
            <span>{service.category[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{service.duration[lang]}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-[#F3F1ED]">
            {service.title[lang]}
          </h3>

          <p className="text-sm leading-relaxed text-[#A3ABA4]">
            {service.summary[lang]}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#C7CBC6]">
          <span>{service.specs[lang][0]}</span>
          <span aria-hidden="true" className="text-[#566058]">·</span>
          <span>{service.specs[lang][1]}</span>
        </div>

        <button
          type="button"
          onClick={onSelect}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#28B463] hover:text-[#42D67F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{COPY.nav.bookCta[lang]}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}

interface ChannelRowProps {
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  monoSubtitle?: boolean;
}

function ChannelRow({
  href,
  external,
  icon,
  title,
  subtitle,
  monoSubtitle,
}: ChannelRowProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group flex items-center justify-between gap-4 px-5 py-4 min-h-[68px] bg-[#111512] hover:bg-[#171C18] border border-white/[0.08] rounded-lg transition-transform duration-150 hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-10 h-10 rounded-md bg-[#090B0A] border border-white/[0.08] flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-display text-base font-medium uppercase tracking-wider text-[#F3F1ED]">
            {title}
          </span>
          <span
            className={`text-xs sm:text-sm text-[#A3ABA4] truncate ${
              monoSubtitle ? 'font-mono tabular-nums' : ''
            }`}
          >
            {subtitle}
          </span>
        </div>
      </div>

      <ArrowUpRight className="w-4 h-4 text-[#7F8880] group-hover:text-[#F3F1ED] transition-colors shrink-0" />
    </a>
  );
}
