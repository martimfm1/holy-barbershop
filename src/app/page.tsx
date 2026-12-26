import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { MobileBookingBar } from "@/components/mobile-booking-bar";

const BOOKING_URL = "https://online.bemarca.pt/#/online/web/ronybarbershop";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=R.%20E%C3%A7a%20de%20Queiroz%2037%2C%203810-109%20Aveiro%2C%20Portugal";
const INSTAGRAM_URL = "https://www.instagram.com/holy_barbeshopp/";

const services = [
  { number: "01", name: "Corte", duration: "45 min", price: "14 €" },
  { number: "02", name: "Corte Fade", duration: "45 min", price: "15 €" },
  { number: "03", name: "Cabelo e Barba", duration: "60 min", price: "20 €" },
  { number: "04", name: "Corte Fade + Sobrancelha", duration: "45 min", price: "15 €" },
  { number: "05", name: "Cabelo e Barba + Sobrancelha", duration: "60 min", price: "22 €" },
  { number: "06", name: "Barba", duration: "30 min", price: "8 €" },
  { number: "07", name: "Sobrancelha", duration: "15 min", price: "5 €" },
  { number: "08", name: "Selante (Alisamento)", duration: "A consultar", price: "Consultar" },
];

const team = [
  { name: "Gleison", role: "Proprietário · Profissional" },
  { name: "Kennedy", role: "Profissional" },
  { name: "João Foschi", role: "Profissional" },
];

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Holy BarberShop",
  url: "https://holybarberaveiro.pt/",
  telephone: "+351234096053",
  sameAs: [INSTAGRAM_URL],
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Eça de Queiroz 37",
    postalCode: "3810-109",
    addressLocality: "Aveiro",
    addressCountry: "PT",
  },
  hasMap: MAPS_URL,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "13:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

function SectionEyebrow({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="section-eyebrow">
      <span>{number}</span>
      <span className="eyebrow-line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow hero-location">
              <span className="location-dot" aria-hidden="true" />
              BARBEARIA EM AVEIRO · PORTUGAL
            </p>

            <h1>
              Cortes e barba
              <em>em Aveiro.</em>
            </h1>

            <p className="hero-description">
              Estamos na Rua Eça de Queiroz, 37. Consulta os serviços e preços
              e escolhe o teu horário através da BEMARCA.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar na BEMARCA
              </a>
              <Link className="text-link" href="#servicos">
                Ver serviços
              </Link>
            </div>

            <div className="hero-footnote">
              <span>ANTIGA RONY BARBER SHOP</span>
              <span className="hero-footnote-divider" aria-hidden="true" />
              <span>DESDE MARÇO DE 2024</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Identidade gráfica da Holy BarberShop">
            <div className="hero-art-top">
              <span>HOLY / AVEIRO</span>
              <span>5 BICAS</span>
            </div>
            <div className="hero-art-center" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <span className="orbit-point point-one">01</span>
              <span className="orbit-point point-two">02</span>
              <span className="orbit-point point-three">03</span>
              <span className="orbit-point point-four">04</span>
              <span className="orbit-point point-five">05</span>
              <span className="orbit-core">H.</span>
            </div>
            <div className="hero-art-bottom">
              <span>RUA EÇA DE QUEIROZ, 37</span>
              <span>AVEIRO, PT</span>
            </div>
            <span className="hero-art-index" aria-hidden="true">5</span>
          </div>

          <div className="hero-bottom-line">
            <span>RUA EÇA DE QUEIROZ, 37 · AVEIRO</span>
            <span>MARCAÇÕES ATRAVÉS DA BEMARCA</span>
          </div>
        </section>

        <section className="intro-section section-shell" id="sobre">
          <div className="intro-aside">
            <SectionEyebrow number="01">A HOLY BARBER</SectionEyebrow>
            <p className="intro-aside-note">Rua Eça de Queiroz, 37.</p>
          </div>

          <div className="intro-main">
            <h2>
              Uma barbearia <em>no centro de Aveiro.</em>
            </h2>
            <p className="intro-lead">Corte, fade, barba e sobrancelhas.</p>
            <p className="body-copy">
              Na Holy BarberShop podes consultar os serviços, os preços e a
              duração de cada marcação. As reservas são feitas online através
              da BEMARCA.
            </p>
            <Link className="underlined-link" href="#servicos">
              Consultar serviços
            </Link>
          </div>
        </section>

        <section className="services-section section-shell" id="servicos">
          <div className="section-heading">
            <div>
              <SectionEyebrow number="02">SERVIÇOS E PREÇOS</SectionEyebrow>
              <h2>
                Cortes e cuidados
                <br />
                <em>na Holy BarberShop.</em>
              </h2>
            </div>
            <p className="section-heading-note">
              Consulta os preços e a duração de cada serviço. A marcação é
              feita diretamente na BEMARCA.
            </p>
          </div>

          <div className="services-layout">
            <div className="services-list">
              {services.map((service) => (
                <a
                  className="service-row"
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  key={service.number}
                >
                  <span className="service-number">{service.number}</span>
                  <span className="service-name-wrap">
                    <span className="service-name">{service.name}</span>
                    <span className="service-duration">{service.duration}</span>
                  </span>
                  <span className="service-price">{service.price}</span>
                </a>
              ))}
            </div>

            <aside className="booking-note">
              <span className="booking-note-index">HOLY / 02</span>
              <div className="booking-note-mark" aria-hidden="true">H.</div>
              <div>
                <p className="booking-note-title">Marca a tua visita.</p>
                <p className="booking-note-copy">
                  Consulta a disponibilidade e escolhe o serviço na BEMARCA.
                </p>
              </div>
              <a className="button button-light" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar na BEMARCA 
              </a>
              <span className="booking-note-footer">AVEIRO · PORTUGAL</span>
            </aside>
          </div>
        </section>

        <section className="team-section section-shell" id="equipa">
          <div className="team-heading">
            <SectionEyebrow number="03">A NOSSA EQUIPA</SectionEyebrow>
            <h2>A equipa da <em>Holy BarberShop.</em></h2>
            <p className="section-heading-note">Gleison, Kennedy e João Foschi.</p>
          </div>

          <div className="team-layout">
            <div className="team-list">
              {team.map((member, index) => (
                <article className="team-member" key={member.name}>
                  <span className="team-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="team-member-info">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="team-booking">
              <span className="team-booking-kicker">MARCAÇÃO ONLINE</span>
              <h3>Escolhe o teu <em>profissional.</em></h3>
              <p>
                Consulta a disponibilidade na BEMARCA e marca com o
                profissional que preferes.
              </p>
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Ver horários na BEMARCA
              </a>
            </aside>
          </div>
        </section>

        <section className="story-section section-shell" id="gleison">
          <div className="story-label">
            <SectionEyebrow number="04">A HISTÓRIA</SectionEyebrow>
            <span className="story-label-note">PROPRIETÁRIO DA BARBEARIA</span>
          </div>
          <div className="story-content">
            <p className="story-overline">O PERCURSO</p>
            <h2>
              Gleison
              <em>Proprietário · Holy BarberShop</em>
            </h2>
            <p className="story-copy">
              Gleison chegou a Portugal a 23 de fevereiro de 2022. Começou
              o seu percurso profissional na Rony Barber Shop, em Aveiro.
            </p>
            <p className="story-copy">
              Em março de 2024, adquiriu a barbearia e deu continuidade ao
              espaço, agora como Holy BarberShop.
            </p>
            <a className="underlined-link" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Marcar com o Gleison
            </a>
          </div>
        </section>

        <section className="contact-section section-shell" id="contactos">
          <div className="contact-heading">
            <SectionEyebrow number="05">CONTACTOS</SectionEyebrow>
            <h2>
              Visita-nos
              <br />
              <em>em Aveiro.</em>
            </h2>
            <p>
              Estamos na Rua Eça de Queiroz, 37. Consulta o horário ou faz
              a tua marcação online.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar horário 
              </a>
              <a className="text-link" href="tel:+351234096053">Ligar 234 096 053</a>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-label">MORADA</span>
              <address>
                R. Eça de Queiroz, 37
                <br />
                3810-109 Aveiro, Portugal
              </address>
              <a className="underlined-link" href={MAPS_URL} target="_blank" rel="noreferrer">
                Obter direções 
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-label">TELEFONE</span>
              <a href="tel:+351234096053">234 096 053</a>
              <a className="underlined-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Instagram 
              </a>
            </div>

            <div className="contact-detail contact-hours">
              <span className="contact-detail-label">HORÁRIO</span>
              <div className="hours-row">
                <span>Segunda a sexta</span>
                <span>10:00–13:30<br />14:00–20:00</span>
              </div>
              <div className="hours-row">
                <span>Sábado</span>
                <span>09:00–18:00</span>
              </div>
              <div className="hours-row">
                <span>Domingo</span>
                <span>Encerrado</span>
              </div>
            </div>
          </div>

          <div className="map-frame">
            <iframe
              title="Localização da Holy BarberShop na Rua Eça de Queiroz, em Aveiro"
              src="https://www.google.com/maps?q=R.%20E%C3%A7a%20de%20Queiroz%2037%2C%203810-109%20Aveiro%2C%20Portugal&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={MAPS_URL} target="_blank" rel="noreferrer">
              Abrir no Google Maps 
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main container">
          <div className="footer-brand">
            <Link className="footer-wordmark" href="#inicio">
              HOLY<span>.</span>
            </Link>
            <p>Barbearia na Rua Eça de Queiroz, 37, em Aveiro.</p>
          </div>

          <div className="footer-links">
            <span className="footer-label">EXPLORAR</span>
            <Link href="#sobre">Sobre</Link>
            <Link href="#servicos">Serviços</Link>
            <Link href="#equipa">Equipa</Link>
            <Link href="#gleison">História</Link>
            <Link href="#contactos">Contactos</Link>
          </div>

          <div className="footer-links">
            <span className="footer-label">ENCONTRA-NOS</span>
            <a href={MAPS_URL} target="_blank" rel="noreferrer">Aveiro, Portugal</a>
            <a href="tel:+351234096053">234 096 053</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer">Marcar online</a>
          </div>

          <div className="footer-cta">
            <span className="footer-label">MARCAÇÃO ONLINE</span>
            <a className="footer-booking" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Reservar horário
            </a>
          </div>
        </div>

        <div className="footer-bottom container">
          <span>© {new Date().getFullYear()} HOLY BARBERSHOP</span>
          <span>AVEIRO · PORTUGAL</span>
          <Link href="#inicio">VOLTAR AO INÍCIO</Link>
        </div>
      </footer>

      <MobileBookingBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
    </>
  );
}
