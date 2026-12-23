"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { salon, whatsappLink, type SalonImage } from "@/config/salon";

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.6, ease: "easeOut" }}>{children}</motion.div>;
}

export function Services() {
  const categories = salon.services.categories.filter((category) => category.items.length > 0);
  const [active, setActive] = useState(categories[0]?.name);
  const selected = categories.find((category) => category.name === active);
  return <div className="services-content">
    <div className="service-tabs" aria-label={salon.navigation.services}>{categories.map((category) => <button key={category.name} type="button" className={active === category.name ? "active" : ""} aria-pressed={active === category.name} onClick={() => setActive(category.name)}>{category.name}<ArrowUpRight size={14} /></button>)}</div>
    <div className="service-list">{selected?.items.map((item, index) => <div className="service-row" key={item.name}><span className="service-index">0{index + 1}</span><div><h3>{item.name}</h3><p>{item.description}</p></div><strong>{item.price}</strong></div>)}</div>
    <div className="services-bottom"><span>{salon.services.note}</span><a className="text-link" href={salon.sections.booking ? "#booking" : whatsappLink(salon.booking.messageIntro)}>{salon.navigation.book}<ArrowRight size={15} /></a></div>
  </div>;
}

export function Gallery() {
  const [selected, setSelected] = useState<SalonImage | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  return <><div className="gallery-grid">{salon.gallery.images.map((image, index) => <button type="button" className={`gallery-image gallery-image-${index + 1}`} key={`${image.src}-${index}`} onClick={() => setSelected(image)} aria-label={image.alt}><img src={image.src} alt={image.alt} loading="lazy" /><span><ArrowUpRight size={20} /></span></button>)}</div>
    <dialog ref={dialog} className="lightbox" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="lightbox-close" onClick={() => dialog.current?.close()} aria-label={salon.gallery.closeLabel}><X /></button>
      {selected && <img src={selected.src} alt={selected.alt} />}
    </dialog>
  </>;
}

export function Comparison() {
  const [position, setPosition] = useState(50);
  const { comparison } = salon.gallery;
  return <div className="comparison-block"><div><span className="eyebrow"><span className="eyebrow-line" />{salon.gallery.eyebrow}</span><h3>{comparison.title}</h3><p>{comparison.instruction}</p></div><div className="comparison">
    <img src={comparison.after.src} alt={comparison.after.alt} loading="lazy" />
    <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><img src={comparison.before.src} alt={comparison.before.alt} loading="lazy" /></div>
    <span className="compare-label left">{comparison.beforeLabel}</span><span className="compare-label right">{comparison.afterLabel}</span>
    <div className="compare-line" style={{ left: `${position}%` }}><span>↔</span></div>
    <input type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-label={comparison.instruction} />
  </div></div>;
}

export function BookingForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [salon.booking.messageIntro, `${salon.booking.messageService}: ${data.get("service")}`, `${salon.booking.messageDate}: ${data.get("date")}`, `${salon.booking.messageTime}: ${data.get("time")}`, `${salon.booking.messageName}: ${data.get("name")}`].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }
  const services = salon.services.categories.flatMap((category) => category.items);
  return <form onSubmit={submit} className="booking-form">
    <label>{salon.booking.service}{services.length > 0 ? <select name="service" required defaultValue=""><option value="" disabled>{salon.booking.servicePlaceholder}</option>{services.map((service, index) => <option key={`${service.name}-${index}`} value={service.name}>{service.name}</option>)}</select> : <input name="service" type="text" required />}</label>
    <div className="form-row"><label>{salon.booking.date}<input name="date" type="date" required /></label><label>{salon.booking.time}<input name="time" type="time" required /></label></div>
    <label>{salon.booking.name}<input name="name" type="text" placeholder={salon.booking.namePlaceholder} required /></label>
    <Button className="button button-primary shine booking-submit" type="submit"><MessageCircle size={17} />{salon.booking.button}<ArrowUpRight size={16} /></Button>
    <p className="confirmation">{salon.booking.confirmation}</p>
  </form>;
}
