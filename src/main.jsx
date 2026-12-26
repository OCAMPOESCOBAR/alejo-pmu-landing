import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  MapPin,
  Trophy,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  Wand2,
  X,
} from "lucide-react";
import "./styles.css";

import heroArtist from "./assets/alejandro-portada.jpg";
import brows from "./assets/services-brows.jpg";
import lips from "./assets/services-lips.jpg";
import eyeliner from "./assets/services-eyeliner.jpg";
import pestana from "./assets/services-pestanas.jpg";
import artist from "./assets/alejandro-sobre-mi.jpg";
// import journey from './assets/journey-grid.jpg';
import browOne from "./assets/brows/brows_1.jpg";
import browTwo from "./assets/brows/brows_2.jpg";
import browThree from "./assets/brows/brows_3.jpg";
import browFour from "./assets/brows/brows_4.jpg";
import browFive from "./assets/brows/brows_5.jpg";

const browAlbum = [browOne, browTwo, browThree, browFour, browFive];
const whatsappLink =
  "https://wa.me/34642578033?text=Hola%20Alejo!%20Quiero%20agendar%20una%20cita%20contigo";

const whatsappLink2 =
  "https://wa.me/529516319129?text=Quiero%20agendar%20una%20cita%20contigo";

const services = [
  {
    title: "Cejas",
    text: "Powder brows( efecto polvo) - Hair Stroke (pelo a pelo) -  Mixta/ Híbrida.",
    image: brows,
  },
  {
    title: "Labios",
    text: "Color suave para un acabado fresco y natural.",
    image: lips,
  },
  {
    title: "SoftLiner",
    text: "Definición sutil, elegante y duradera.",
    image: eyeliner,
  },
  {
    title: "Entrepestañas",
    text: "Definición sutil y natural.",
    image: pestana,
  },
];

const steps = [
  ["Consulta", "Analizamos tus facciones, estilo y objetivos."],
  ["Diseño personalizado", "Creamos una forma y tono que armonicen contigo."],
  [
    "Procedimiento",
    "Aplicamos técnicas avanzadas con pigmentos de alta calidad.",
  ],
  [
    "Cuidado posterior",
    "Te guiamos durante la recuperación para proteger el resultado.",
  ],
  ["Retoque", "Perfeccionamos detalles y prolongamos la duración."],
  ["Estabilizador de color", "Para lograr el acabado y color perfecto."],
];

function Button({ children = "Agenda tu cita", href = whatsappLink, variant = "primary" }) {
  return (
    <a
      className={`button button-${variant}`}
      href={href}
    >
      <span>{children}</span>
      <ArrowRight size={17} strokeWidth={1.8} />
    </a>
  );
}

function CtaGroup() {
  return (
    <div className="cta-group">
      <Button />
      <Button
        variant="secondary"
        href={`${whatsappLink2}&formacion=oaxaca-mexico`}
      >
        Formación Oaxaca México
      </Button>
    </div>
  );
}

function BrowGallery({ isOpen, activeIndex, onClose, onSelect, onPrevious, onNext }) {
  if (!isOpen) return null;

  return (
    <div className="gallery-backdrop" role="dialog" aria-modal="true" aria-label="Galería de cejas" onClick={onClose}>
      <div className="gallery-modal" onClick={(event) => event.stopPropagation()}>
        <div className="gallery-header">
          <div>
            <p className="eyebrow">Portafolio</p>
            <h3>Diseños de cejas</h3>
          </div>
          <button className="gallery-close" type="button" onClick={onClose} aria-label="Cerrar galería">
            <X size={22} />
          </button>
        </div>
        <div className="gallery-feature">
          <button className="gallery-nav gallery-prev" type="button" onClick={onPrevious} aria-label="Foto anterior">
            <ChevronLeft size={24} />
          </button>
          <img src={browAlbum[activeIndex]} alt={`Resultado de cejas ${activeIndex + 1}`} />
          <button className="gallery-nav gallery-next" type="button" onClick={onNext} aria-label="Siguiente foto">
            <ChevronRight size={24} />
          </button>
        </div>
        <div className="gallery-grid">
          {browAlbum.map((image, index) => (
            <button className={index === activeIndex ? "gallery-thumb is-active" : "gallery-thumb"} type="button" key={image} onClick={() => onSelect(index)}>
              <img src={image} alt={`Miniatura de cejas ${index + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBrowGalleryOpen, setIsBrowGalleryOpen] = useState(false);
  const [activeBrow, setActiveBrow] = useState(0);
  const closeMenu = () => setIsMenuOpen(false);
  const openBrowGallery = () => {
    setActiveBrow(0);
    setIsBrowGalleryOpen(true);
  };
  const showPreviousBrow = () => setActiveBrow((index) => (index - 1 + browAlbum.length) % browAlbum.length);
  const showNextBrow = () => setActiveBrow((index) => (index + 1) % browAlbum.length);

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#inicio" onClick={closeMenu}>
          <span>ALEJO ARCILA</span>
          <small>PMU Artist</small>
        </a>
        <div className="nav-links" data-open={isMenuOpen}>
          <a href="#servicios" onClick={closeMenu}>
            Servicios
          </a>
          <a href="#proceso" onClick={closeMenu}>
            Proceso
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contacto" onClick={closeMenu}>
            Contacto
          </a>
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label={isMenuOpen ? "Cerrar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <section id="inicio" className="hero">
        <img src={heroArtist} alt="Retrato de maquillaje permanente natural" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Confianza natural todos los dias</p>
          <h1>
            Permanent <em>Makeup</em>
          </h1>
          <p>
            Realza tu belleza natural con tecnicas PMU personalizadas, sutiles y
            pensadas para tu rostro.
          </p>
          <CtaGroup />
          <div className="hero-tags">
            <span>Cejas</span>
            <span>Labios</span>
            <span>SoftLiner</span>
            <span>Entrepestañas</span>
          </div>
        </div>
      </section>

      <section id="servicios" className="section services-section">
        <div className="section-heading">
          <p className="eyebrow">Servicios</p>
          <h2>Tu belleza, a tu manera.</h2>
          <p>
            Maquillaje permanente personalizado para resaltar tus facciones con
            un acabado natural.
          </p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article
              className={service.title === "Cejas" ? "service-card service-card-clickable" : "service-card"}
              key={service.title}
              onClick={service.title === "Cejas" ? openBrowGallery : undefined}
              onKeyDown={service.title === "Cejas" ? (event) => event.key === "Enter" && openBrowGallery() : undefined}
              role={service.title === "Cejas" ? "button" : undefined}
              tabIndex={service.title === "Cejas" ? 0 : undefined}
              aria-label={service.title === "Cejas" ? "Abrir portafolio de cejas" : undefined}
            >
              <img
                src={service.image}
                alt={`Servicio de ${service.title.toLowerCase()}`}
              />
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              {/* <ArrowRight className="service-arrow" size={20} /> */}
            </article>
          ))}
        </div>
        <CtaGroup />
      </section>

      {/* <section className="section results-section">
        <div className="section-heading">
          <p className="eyebrow">Resultados</p>
          <h2>Personas reales. Resultados reales.</h2>
          <p>Realces naturales que hacen diferencia sin perder tu esencia.</p>
        </div>
        <div className="tabs">
          <span>Cejas</span>
          <span>Labios</span>
          <span>Eyeliner</span>
        </div>
        <div className="result-frame">
          <img src={results} alt="Antes y despues de cejas PMU" />
          <span className="label before">Antes</span>
          <span className="label after">Despues</span>
        </div>
        <h3>Powder Brows</h3>
        <p>Un acabado suave y definido, disenado para favorecer tus facciones de forma natural.</p>
      </section> */}

      <section id="proceso" className="section process-section">
        <div className="section-heading">
          <p className="eyebrow">El proceso</p>
          <h2>Una experiencia segura y personalizada.</h2>
          <p>
            Desde la consulta hasta el cuidado posterior, cada paso esta
            disenado para ti.
          </p>
        </div>
        <div className="timeline">
          {steps.map(([title, text], index) => (
            <div className="step" key={title}>
              <span>{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <CtaGroup />
      </section>

      <section id="about" className="section about-section">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Conoce al artista</h2>
        </div>
        <div className="artist-card">
          <img src={artist} alt="Artista especialista en PMU" />
          <div>
            <p>
              Soy Alejo Arcila, especialista en micropigmentación avanzada,
              donde el arte, la precisión y la estética se unen para realzar la
              belleza natural. Especializado en cejas, labios y delineado de
              ojos.
            </p>
            <ul>
              <li>
                <Heart size={18} /> Certificaciones y entrenamientos
              </li>
              <li>
                <Trophy size={18} /> Premiaciones Congreso de Micropigmentación
                de Valencia
              </li>
              <li>
                <Star size={18} /> Pigmentos de alta calidad
              </li>
              <li>
                <ShieldCheck size={18} /> Higiene y seguridad estrictas
              </li>
              <li>
                <Sparkles size={18} /> Enfoque personalizado y Técnica con
                precisión
              </li>
            </ul>
          </div>
        </div>
        <CtaGroup />
      </section>

      {/* <section className="section journey-section">
        <div className="section-heading">
          <p className="eyebrow">Behind the scenes</p>
          <h2>Sigue el proceso</h2>
          <p>Resultados, tips y trabajo diario en Instagram.</p>
        </div>
        <img className="journey-image" src={journey} alt="Galeria de proceso PMU" />
        <a className="social-button" href="https://instagram.com" target="_blank" rel="noreferrer">
          <Instagram size={20} />
          <span>Seguir en Instagram</span>
          <ArrowRight size={17} />
        </a>
      </section> */}

      <section id="contacto" className="final-cta">
        <img src={lips} alt="Detalle de labios con acabado natural" />
        <div className="final-content">
          <h2>Lista para realzar tu belleza natural?</h2>
          <p>Creemos una version de ti que se sienta todavia mas tuya.</p>
          <CtaGroup />
          <div className="contact-grid">
            <a href="https://wa.me/34672800967?text=Hola%20Alejo!%20Quiero%20agendar%20una%20cita%20contigo">
              <Wand2 size={23} />
              <span>WhatsApp</span>
              <small>Escribeme</small>
            </a>
            <a href="https://www.instagram.com/AlejoArcilaPMU/">
              <Instagram size={23} />
              <span>Instagram</span>
              <small>Sigueme</small>
            </a>
            <a href="https://maps.app.goo.gl/TJExzRHfN89pb5qk7">
              <MapPin size={23} />
              <span>Ubicacion</span>
              <small>The House of Beauty, Barcelona - Ver mapa</small>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <span>ALEJO ARCILA PMU Artist</span>
        <a href="#servicios">Servicios</a>
        <a href="#about">About</a>
        <a href="#contacto">Contacto</a>
      </footer>
      <BrowGallery
        isOpen={isBrowGalleryOpen}
        activeIndex={activeBrow}
        onClose={() => setIsBrowGalleryOpen(false)}
        onSelect={setActiveBrow}
        onPrevious={showPreviousBrow}
        onNext={showNextBrow}
      />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
