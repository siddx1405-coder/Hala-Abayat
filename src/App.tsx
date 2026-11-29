import { useState } from 'react'
import storefront from './assets/customer/879d890c-33b6-4f74-919a-72607a990edc.png'
import lookOne from './assets/customer/051a9af6-3777-47ec-86e7-9ad0e8b857d9.png'
import lookTwo from './assets/customer/ba6de7b5-f023-4e33-88c9-41e885aaf917.png'
import lookThree from './assets/customer/93e254c7-2d2c-45ea-bb4c-45584a386ec0.png'
import lookFour from './assets/customer/e242c0ec-5478-453b-bae5-14c8b09f0931.png'
import lookFive from './assets/customer/d2878a54-72b4-44cd-b63c-b9ee887a8b9a.png'
import lookSix from './assets/customer/44929dfd-7bc0-42a5-b875-d3e48c388c5f.png'
import lookSeven from './assets/customer/91331942-4288-47bc-84cd-2e1cf5a82096.png'
import lookEight from './assets/customer/1e616cc2-515d-4b6a-8b30-31312b91b211.png'
import lookNine from './assets/customer/f369e931-124e-4379-8e3f-82c596a740d4.png'
import lookTen from './assets/customer/ef503c20-9da0-40e8-a21e-391e8e4d3162.png'

const MAP_URL =
  'https://www.google.com/maps/search/Hala%20Abayat/@25.24689483642578,51.472312927246094,17z?hl=en'
const WHATSAPP_URL = 'https://wa.me/97455304270'

type Language = 'ar' | 'en'

const copy = {
  ar: {
    nav: ['الرئيسية', 'المجموعة', 'من نحن', 'تواصل معنا'],
    eyebrow: 'أناقة معاصرة · تفاصيل خالدة',
    title: 'عبايات تحكي\nحكايتكِ',
    intro: 'تصاميم منتقاة بعناية تجمع بين أصالة الذوق العربي وروح المرأة العصرية.',
    explore: 'اكتشفي المجموعة',
    whatsapp: 'تواصلي عبر واتساب',
    collectionKicker: 'مجموعة هالة',
    collectionTitle: 'أناقة لكل مناسبة',
    collectionText: 'من التفاصيل اليومية الهادئة إلى الإطلالات اللافتة، اختاري ما يشبهكِ.',
    all: 'عرض المجموعة',
    category: ['عبايات', 'جلابيات', 'بليزرات'],
    valuesKicker: 'تفاصيلنا',
    valuesTitle: 'صُممت لتبقى',
    values: [
      ['تفصيل متقن', 'نهتم بأدق اللمسات لنقدّم لكِ قطعة استثنائية.'],
      ['اختيارات مميزة', 'تصاميم تجمع بين الراحة، الجودة، والأناقة.'],
      ['خدمة شخصية', 'نسعد بمساعدتكِ لاختيار الإطلالة الأنسب لكِ.'],
    ],
    visitKicker: 'تفضّلي بزيارتنا',
    visitTitle: 'ننتظركِ في متجرنا',
    location: 'سوق الخميس والجمعة، عين خالد، قطر',
    directions: 'عرض الموقع على الخريطة',
    contactTitle: 'هل وجدتِ إطلالتكِ؟',
    contactText: 'تواصلي معنا لمعرفة المزيد عن التصاميم والتوفر.',
    call: 'اتصلي بنا',
    email: 'البريد الإلكتروني',
    footer: 'عبايات · جلابيات · بليزرات',
    rights: 'جميع الحقوق محفوظة',
    cr: 'س.ت 97395',
  },
  en: {
    nav: ['Home', 'Collection', 'About', 'Contact'],
    eyebrow: 'Contemporary elegance · Timeless detail',
    title: 'Abayas that tell\nyour story',
    intro: 'Thoughtfully selected designs that blend the heritage of Arabic style with the spirit of the modern woman.',
    explore: 'Explore the collection',
    whatsapp: 'Chat on WhatsApp',
    collectionKicker: 'The Hala collection',
    collectionTitle: 'Elegance for every occasion',
    collectionText: 'From quiet everyday details to striking looks, discover a piece that feels like you.',
    all: 'View collection',
    category: ['Abayas', 'Jalabiyas', 'Blazers'],
    valuesKicker: 'Our details',
    valuesTitle: 'Designed to last',
    values: [
      ['Refined tailoring', 'Every detail is considered to create an exceptional piece.'],
      ['Distinctive choices', 'Designs that bring comfort, quality, and elegance together.'],
      ['Personal service', 'We are delighted to help you find the look that suits you.'],
    ],
    visitKicker: 'Visit us',
    visitTitle: 'We look forward to welcoming you',
    location: 'Thursday & Friday Souq, Ain Khaled, Qatar',
    directions: 'View on Google Maps',
    contactTitle: 'Found your perfect look?',
    contactText: 'Contact us to learn more about designs and availability.',
    call: 'Call us',
    email: 'Email',
    footer: 'Abayas · Jalabiyas · Blazers',
    rights: 'All rights reserved',
    cr: 'CR 97395',
  },
}

const collection = [
  { image: lookOne, ar: 'عباية الدنيم العصرية', en: 'Contemporary denim abaya' },
  { image: lookTwo, ar: 'عباية الزهور المطرزة', en: 'Floral embroidered abaya' },
  { image: lookThree, ar: 'عباية سوداء كلاسيكية', en: 'Classic black abaya' },
  { image: lookFour, ar: 'معطف اللؤلؤ الشتوي', en: 'Winter pearl coat' },
  { image: lookFive, ar: 'عباية التويد الرسمية', en: 'Executive tweed abaya' },
  { image: lookSix, ar: 'عباية التويد الكحلية', en: 'Navy tweed abaya' },
  { image: lookSeven, ar: 'بليزر رمادي طويل', en: 'Long grey blazer' },
  { image: lookEight, ar: 'إطلالة بتفاصيل راقية', en: 'Refined detail look' },
  { image: lookNine, ar: 'تصميم هالة المميز', en: 'Hala signature design' },
  { image: lookTen, ar: 'أناقة يومية', en: 'Everyday elegance' },
]

function Icon({ name }: { name: 'arrow' | 'phone' | 'pin' | 'mail' | 'whatsapp' | 'menu' }) {
  if (name === 'whatsapp') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.11 4.93A9.84 9.84 0 0 0 12.07 2C6.58 2 2.11 6.48 2.11 11.97c0 1.76.46 3.48 1.33 4.99L2.03 22.1l5.25-1.38a9.95 9.95 0 0 0 4.78 1.22h.01c5.49 0 9.96-4.48 9.96-9.97a9.88 9.88 0 0 0-2.92-7.04Zm-7.04 15.33h-.01a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.27 8.27 0 0 1-1.27-4.43 8.28 8.28 0 0 1 8.27-8.28 8.2 8.2 0 0 1 5.85 2.43 8.21 8.21 0 0 1 2.42 5.86 8.28 8.28 0 0 1-8.27 8.29Zm4.54-6.2c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.57.12-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.57-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.89 2.41 1.02 2.58c.12.16 1.75 2.68 4.25 3.75.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
      </svg>
    )
  }

  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default function App() {
  const [language, setLanguage] = useState<Language>('ar')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[language]
  const isArabic = language === 'ar'

  const toggleLanguage = () => {
    setLanguage(isArabic ? 'en' : 'ar')
    setMenuOpen(false)
  }

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="site-shell">
      <header className="header">
        <a href="#home" className="brand" aria-label="Hala Abayat home">
          <span className="brand-mark">H</span>
          <span>
            <b>{isArabic ? 'هالة عبايات' : 'HALA ABAYAT'}</b>
            <small>{isArabic ? 'أناقة بروحكِ' : 'Elegance in your spirit'}</small>
          </span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          {['home', 'collection', 'about', 'contact'].map((id, index) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{t.nav[index]}</a>
          ))}
          <button className="language mobile-language" onClick={toggleLanguage}>{isArabic ? 'EN' : 'العربية'}</button>
        </nav>
        <div className="header-actions">
          <button className="language desktop-language" onClick={toggleLanguage}>{isArabic ? 'EN' : 'العربية'}</button>
          <a className="header-contact" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /><bdi dir="ltr">55304270</bdi>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <Icon name="menu" />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-image">
            <img src={lookThree} alt={isArabic ? 'عباية سوداء بتفاصيل راقية من هالة عبايات' : 'Refined black abaya by Hala Abayat'} />
          </div>
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">{t.explore}<Icon name="arrow" /></a>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{t.whatsapp}<Icon name="whatsapp" /></a>
            </div>
          </div>
          <p className="hero-side-note">{isArabic ? 'من الدوحة، بذوقٍ يليق بكِ' : 'From Doha, made for your style'}</p>
        </section>

        <section id="collection" className="collection section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.collectionKicker}</p>
              <h2>{t.collectionTitle}</h2>
            </div>
            <p>{t.collectionText}</p>
          </div>
          <div className="category-row">
            {t.category.map((item, index) => <button className={index === 0 ? 'active' : ''} key={item}>{item}</button>)}
          </div>
          <div className="collection-grid">
            {collection.slice(0, 7).map((item, index) => (
              <article className={`product-card product-${index + 1}`} key={item.en}>
                <div className="product-image"><img src={item.image} alt={isArabic ? item.ar : item.en} loading={index > 2 ? 'lazy' : 'eager'} /></div>
                <div className="product-caption">
                  <span>{isArabic ? item.ar : item.en}</span>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`${t.whatsapp}: ${isArabic ? item.ar : item.en}`}><Icon name="arrow" /></a>
                </div>
              </article>
            ))}
          </div>
          <a className="button button-outline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{t.all}<Icon name="arrow" /></a>
        </section>

        <section id="about" className="values-section">
          <div className="values-visual">
            <img src={lookEight} alt={isArabic ? 'تفاصيل تصميم هالة عبايات' : 'Hala Abayat design details'} loading="lazy" />
            <div className="monogram">HA</div>
          </div>
          <div className="values-content">
            <p className="eyebrow">{t.valuesKicker}</p>
            <h2>{t.valuesTitle}</h2>
            <div className="values-list">
              {t.values.map(([title, text], index) => (
                <div className="value" key={title}>
                  <span>0{index + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lookbook section" aria-label={isArabic ? 'مجموعة مختارة' : 'Selected looks'}>
          <div className="lookbook-grid">
            {[lookNine, lookFour, lookTen].map((image, index) => (
              <figure key={image} className={`lookbook-${index + 1}`}>
                <img src={image} alt={isArabic ? 'إطلالة من مجموعة هالة عبايات' : 'A look from Hala Abayat collection'} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>

        <section className="visit">
          <div className="visit-image"><img src={storefront} alt={isArabic ? 'واجهة متجر هالة عبايات' : 'Hala Abayat storefront'} loading="lazy" /></div>
          <div className="visit-copy">
            <p className="eyebrow">{t.visitKicker}</p>
            <h2>{t.visitTitle}</h2>
            <p className="location-line"><Icon name="pin" />{t.location}</p>
            <a className="button button-light" href={MAP_URL} target="_blank" rel="noreferrer">{t.directions}<Icon name="arrow" /></a>
          </div>
        </section>

        <section id="contact" className="contact section">
          <p className="eyebrow">{isArabic ? 'نحن هنا من أجلكِ' : 'We are here for you'}</p>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="contact-actions">
            <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><Icon name="whatsapp" />{t.whatsapp}</a>
            <a className="contact-detail" href="tel:+97455304270"><Icon name="phone" /><span>{t.call}<bdi dir="ltr">55304270</bdi></span></a>
            <a className="contact-detail" href="mailto:mdsumon55304270@gmail.com"><Icon name="mail" /><span>{t.email}<bdi dir="ltr">mdsumon55304270@gmail.com</bdi></span></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a href="#home" className="brand footer-brand"><span className="brand-mark">H</span><span><b>{isArabic ? 'هالة عبايات' : 'HALA ABAYAT'}</b><small>{t.footer}</small></span></a>
          <div className="footer-links">{t.nav.map((item, index) => <a href={`#${['home', 'collection', 'about', 'contact'][index]}`} key={item}>{item}</a>)}</div>
          <div className="footer-contact"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><bdi dir="ltr">55304270</bdi></a><span>{t.cr}</span></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hala Abayat. {t.rights}.</span>
          <a href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer">
            Made by <strong>@Xenosys Qatar</strong> <bdi dir="ltr">+974 70643918</bdi>
          </a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={t.whatsapp}>
        <Icon name="whatsapp" />
      </a>
    </div>
  )
}
