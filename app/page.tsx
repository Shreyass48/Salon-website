import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Clock3, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { salon, whatsappLink } from "@/config/salon";
import { BookingForm, Comparison, Gallery, Reveal, Services } from "@/components/salon-interactive";

const hasServices = salon.sections.services && salon.services.categories.some((category) => category.items.length > 0);
const hasPackages = salon.sections.packages && salon.packages.items.length > 0;
const hasGallery = salon.sections.gallery && (salon.gallery.images.length > 0 || (salon.gallery.comparison.before.src && salon.gallery.comparison.after.src));
const hasReviews = salon.sections.reviews && salon.reviews.items.length > 0;
const bookingLink = whatsappLink(salon.booking.messageIntro);

function Brand() {
  return <a className="brand" href="#top" aria-label={salon.name}>
    {salon.logoImage ? <img src={salon.logoImage} alt={salon.name} /> : <span>{salon.logoText || salon.name}</span>}
    <small>{salon.eyebrow}</small>
  </a>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BeautySalon", name: salon.name,
    description: salon.seo.description, url: salon.seo.url, image: salon.seo.socialImage,
    telephone: salon.contact.phone, email: salon.contact.email,
    address: { "@type": "PostalAddress", streetAddress: salon.contact.address, addressLocality: salon.contact.city },
    sameAs: salon.contact.instagram ? [salon.contact.instagram] : [],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <header className="site-header" id="top"><div className="header-inner wrap">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {hasServices && <a href="#services">{salon.navigation.services}</a>}
        {hasPackages && <a href="#packages">{salon.navigation.packages}</a>}
        {hasGallery && <a href="#gallery">{salon.navigation.gallery}</a>}
        {hasReviews && <a href="#reviews">{salon.navigation.reviews}</a>}
        {salon.sections.booking && <a href="#visit">{salon.navigation.visit}</a>}
      </nav>
      <a href={salon.sections.booking ? "#booking" : bookingLink} className="header-book">{salon.navigation.book}<ArrowUpRight size={15} /></a>
    </div></header>
    <main>
      {salon.sections.hero && <section className="hero wrap">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-star">✳</span> {salon.hero.label}</div>
          <h1>{salon.hero.title}<br /><em>{salon.hero.titleAccent}</em></h1>
          <p>{salon.hero.description}</p>
          <div className="hero-actions"><a className="button button-primary shine" href={bookingLink} target="_blank" rel="noreferrer"><MessageCircle size={17} />{salon.hero.button}<ArrowUpRight size={16} /></a>{hasServices && <a className="text-link" href="#services">{salon.hero.secondary}<ArrowRight size={15} /></a>}</div>
          <div className="hero-scroll"><ArrowDown size={14} /> {salon.hero.scroll}</div>
        </div>
        <div className="hero-image"><img src={salon.hero.image.src} alt={salon.hero.image.alt} fetchPriority="high" /><div className="hero-image-caption"><span>{salon.hero.imageLabel}</span><strong>{salon.hero.imageNote}</strong></div><div className="hero-image-index">01 / 03</div></div>
        <div className="hero-seal" aria-hidden="true"><Sparkles size={21} /><span>{salon.tagline}</span></div>
      </section>}

      {salon.sections.marquee && salon.marquee.length > 0 && <div className="marquee-strip" aria-label={salon.marquee.join(" · ")}><div className="marquee-track">{[0, 1].map((copy) => <div className="marquee-group" key={copy} aria-hidden="true">{salon.marquee.map((item, index) => <span key={index}><span className="marquee-star">✳</span>{item}</span>)}</div>)}</div></div>}

      {hasServices && <section id="services" className="section services-section wrap"><Reveal><div className="split-heading"><SectionHeading eyebrow={salon.services.eyebrow} title={salon.services.title} description={salon.services.description} /><div className="section-number">01 <span>/</span> THE MENU</div></div><Services /></Reveal></section>}

      {hasPackages && <section id="packages" className="section packages-section"><div className="wrap"><Reveal><div className="split-heading"><SectionHeading eyebrow={salon.packages.eyebrow} title={salon.packages.title} description={salon.packages.description} /><div className="section-number">02 <span>/</span> THE EDIT</div></div><div className="package-grid">{salon.packages.items.map((item, index) => <article className="package-card" key={item.name}><div className="package-top"><span>{item.tag}</span><span>0{index + 1}</span></div><div className="package-flower">✳</div><h3>{item.name}</h3><p>{item.description}</p><div className="package-includes">{item.includes}</div><div className="package-bottom"><strong>{item.price}</strong><a href={whatsappLink(`${salon.booking.messageIntro}\n${salon.booking.messageService}: ${item.name}`)} target="_blank" rel="noreferrer" aria-label={`${salon.packages.button}: ${item.name}`}><ArrowUpRight size={20} /></a></div></article>)}</div><p className="sample-note">{salon.services.note}</p></Reveal></div></section>}

      {hasGallery && <section id="gallery" className="section gallery-section wrap"><Reveal><div className="split-heading"><SectionHeading eyebrow={salon.gallery.eyebrow} title={salon.gallery.title} description={salon.gallery.description} /><div className="section-number">03 <span>/</span> THE SPACE</div></div><Gallery />{salon.gallery.comparison.before.src && salon.gallery.comparison.after.src && <Comparison />}</Reveal></section>}

      {hasReviews && <section id="reviews" className="section reviews-section"><div className="wrap"><Reveal><div className="split-heading"><SectionHeading eyebrow={salon.reviews.eyebrow} title={salon.reviews.title} /><div className="section-number">04 <span>/</span> KIND WORDS</div></div><p className="sample-note">{salon.reviews.sampleLabel}</p></Reveal></div><div className="reviews-marquee"><div className="reviews-track">{[0, 1].map((copy) => <div className="reviews-group" key={copy} aria-hidden={copy === 1}>{salon.reviews.items.map((review, index) => <article className="review-card" key={index}><span className="quote-mark">“</span><p>{review.quote}</p><div><strong>{review.name}</strong><small>{review.detail}</small></div></article>)}</div>)}</div></div></section>}

      {salon.sections.booking && <section className="section booking-section wrap" id="visit"><Reveal><div className="split-heading"><SectionHeading eyebrow={salon.booking.eyebrow} title={salon.booking.title} description={salon.booking.description} /><div className="section-number">05 <span>/</span> YOUR VISIT</div></div><div className="booking-grid"><div className="booking-panel" id="booking"><BookingForm /></div><div className="visit-panel"><div className="visit-block"><MapPin size={20} /><div><h3>{salon.booking.locationTitle}</h3><p>{salon.contact.address}<br />{salon.contact.city}</p><a className="text-link" href={salon.contact.mapUrl} target="_blank" rel="noreferrer">{salon.booking.directions}<ArrowUpRight size={15} /></a></div></div>{salon.hours.length > 0 && <div className="visit-block"><Clock3 size={20} /><div><h3>{salon.booking.hoursTitle}</h3>{salon.hours.map((hour) => <p key={hour.days}>{hour.days}<br /><strong>{hour.time}</strong></p>)}</div></div>}{salon.contact.mapEmbedUrl && <iframe className="map" src={salon.contact.mapEmbedUrl} title={salon.booking.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}</div></div></Reveal></section>}
    </main>
    <footer className="footer"><div className="wrap"><div className="footer-grid"><div><Brand /><p>{salon.footer.description}</p></div><div><h3>{salon.footer.explore}</h3>{hasServices && <a href="#services">{salon.navigation.services}</a>}{hasPackages && <a href="#packages">{salon.navigation.packages}</a>}{hasGallery && <a href="#gallery">{salon.navigation.gallery}</a>}</div><div><h3>{salon.footer.contact}</h3><a href={`tel:${salon.contact.phone}`}>{salon.contact.phoneDisplay}</a><a href={`mailto:${salon.contact.email}`}>{salon.contact.email}</a><span>{salon.contact.city}</span></div><div><h3>{salon.footer.follow}</h3><a href={salon.contact.instagram} target="_blank" rel="noreferrer"><Camera size={16} /> Instagram <ArrowUpRight size={14} /></a></div></div><div className="footer-bottom"><span>© {salon.name}. {salon.footer.copyright}</span><span>{salon.footer.sampleNotice}</span></div></div></footer>
    <div className="mobile-bar"><a href={`tel:${salon.contact.phone}`}><Phone size={18} />{salon.footer.call}</a><a className="mobile-whatsapp" href={bookingLink} target="_blank" rel="noreferrer"><MessageCircle size={18} />{salon.footer.whatsapp}</a><a href={salon.contact.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} />{salon.footer.directions}</a></div>
  </>;
}
