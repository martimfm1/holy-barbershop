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
  { initial: "G", name: "Gleison", role: "Proprietário · Profissional" },
  { initial: "K", name: "Kennedy", role: "Profissional" },
  { initial: "J", name: "João Foschi", role: "Profissional" },
];

const ritualMoments = [
  { number: "01", title: "Chegada", text: "Um espaço para abrandar e dedicar tempo a ti." },
  { number: "02", title: "Conversa", text: "O ponto de partida para encontrar o estilo certo." },
  { number: "03", title: "Corte", text: "Técnica, intenção e atenção a cada detalhe." },
  { number: "04", title: "Barba", text: "Cuidado e definição, ao teu ritmo." },
  { number: "05", title: "Acabamento", text: "O último detalhe antes de voltares ao teu dia." },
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
              Mais do que um corte.
              <em>Uma experiência.</em>
            </h1>

            <p className="hero-description">
              No centro de Aveiro, tratamos do teu corte e da tua barba ao
              detalhe — para saíres da cadeira no teu melhor.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Reservar horário <span aria-hidden="true">↗</span>
              </a>
              <Link className="text-link" href="#sobre">
                Conhecer a Holy <span aria-hidden="true">↓</span>
              </Link>
            </div>

            <div className="hero-footnote">
              <span>ANTIGA RONY BARBERSHOP 5 BICAS</span>
              <span className="hero-footnote-divider" aria-hidden="true" />
              <span>DESDE 2024</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Identidade gráfica da Holy BarberShop">
            <div className="hero-art-top">
              <span>HOLY / AVEIRO</span>
              <span>01 — 05</span>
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
              <span>O TEU MOMENTO</span>
              <span>AVEIRO, PT</span>
            </div>
            <span className="hero-art-index" aria-hidden="true">5</span>
          </div>

          <div className="hero-bottom-line">
            <span>ESTILO, PERSONALIDADE E AUTENTICIDADE.</span>
            <span>DESCE PARA DESCOBRIR <span aria-hidden="true">↓</span></span>
          </div>
        </section>

        <section className="intro-section section-shell" id="sobre">
          <div className="intro-aside">
            <SectionEyebrow number="01">A HOLY BARBER</SectionEyebrow>
            <p className="intro-aside-note">Uma nova geração de barbearia.</p>
          </div>

          <div className="intro-main">
            <h2>
              A tradição encontra <em>uma nova geração.</em>
            </h2>
            <p className="intro-lead">Mais do que um corte. Uma experiência.</p>
            <p className="body-copy">
              A Holy BarberShop nasce da paixão pela arte da barbearia e pelo
              cuidado com cada detalhe. Inspirada na estética clássica das
              barbearias tradicionais, mas com uma atitude jovem e
              contemporânea, é um espaço onde estilo, personalidade e
              autenticidade se encontram.
            </p>
            <p className="body-copy">Aqui, cada corte tem intenção. Cada detalhe conta.</p>
            <Link className="underlined-link" href="#servicos">
              Descobrir os serviços <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="services-section section-shell" id="servicos">
          <div className="section-heading">
            <div>
              <SectionEyebrow number="02">SERVIÇOS E PREÇOS</SectionEyebrow>
              <h2>
                O teu estilo,
                <br />
                <em>ao teu ritmo.</em>
              </h2>
            </div>
            <p className="section-heading-note">
              Do corte clássico ao fade, cada serviço é pensado para o teu
              estilo. Escolhe o que procuras e reserva diretamente online.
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
                  <span className="service-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            <aside className="booking-note">
              <span className="booking-note-index">HOLY / 02</span>
              <div className="booking-note-mark" aria-hidden="true">H.</div>
              <div>
                <p className="booking-note-title">O próximo corte começa aqui.</p>
                <p className="booking-note-copy">
                  Escolhe o serviço e encontra o horário que funciona para ti.
                </p>
              </div>
              <a className="button button-light" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar na BEMARCA <span aria-hidden="true">↗</span>
              </a>
              <span className="booking-note-footer">AVEIRO · PORTUGAL</span>
            </aside>
          </div>
        </section>

        <section className="ritual-section section-shell" id="ritual">
          <div className="ritual-heading">
            <SectionEyebrow number="03">O RITUAL</SectionEyebrow>
            <div className="ritual-heading-main">
              <h2>
                Cinco momentos.
                <br />
                <em>Um só propósito.</em>
              </h2>
              <p>
                Uma visita feita de pequenos detalhes. Da chegada ao último
                olhar ao espelho, o importante é sentires que este momento é teu.
              </p>
            </div>
          </div>

          <div className="ritual-track">
            {ritualMoments.map((moment) => (
              <article className="ritual-item" key={moment.number}>
                <span className="ritual-number">{moment.number}</span>
                <span className="ritual-marker" aria-hidden="true" />
                <h3>{moment.title}</h3>
                <p>{moment.text}</p>
              </article>
            ))}
          </div>

          <div className="ritual-footer">
            <span>AS 5 BICAS · UMA LIGAÇÃO À HISTÓRIA DO ESPAÇO</span>
            <span>01 / 05 — 05 / 05</span>
          </div>
        </section>

        <section className="gallery-section section-shell" id="galeria">
          <div className="section-heading gallery-heading">
            <div>
              <SectionEyebrow number="04">A ARTE ESTÁ NOS DETALHES</SectionEyebrow>
              <h2>
                O espaço.
                <br />
                <em>As pessoas.</em>
              </h2>
            </div>
            <div className="gallery-intro">
              <p className="section-heading-note">
                O ambiente e o trabalho da Holy BarberShop, vistos de perto.
                Estamos a preparar esta seleção com fotografias reais da barbearia.
              </p>
              <a className="underlined-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Acompanhar no Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="gallery-grid" role="group" aria-label="Galeria de fotografias a adicionar">
            <div className="gallery-placeholder gallery-placeholder-large">
              <span className="gallery-placeholder-index">01 / ESPAÇO</span>
              <span className="gallery-placeholder-title">Fotografia do espaço</span>
              <span className="gallery-placeholder-note">Imagem real a adicionar</span>
            </div>
            <div className="gallery-placeholder gallery-placeholder-tall">
              <span className="gallery-placeholder-index">02 / CORTE</span>
              <span className="gallery-placeholder-title">Detalhe de um corte</span>
              <span className="gallery-placeholder-note">Imagem real a adicionar</span>
            </div>
            <div className="gallery-placeholder gallery-placeholder-wide">
              <span className="gallery-placeholder-index">03 / BARBA</span>
              <span className="gallery-placeholder-title">Cuidado e precisão</span>
              <span className="gallery-placeholder-note">Imagem real a adicionar</span>
            </div>
          </div>
        </section>

        <section className="team-section section-shell" id="equipa">
          <div className="team-heading">
            <SectionEyebrow number="05">A NOSSA EQUIPA</SectionEyebrow>
            <h2>Conhece <em>a equipa.</em></h2>
            <p className="section-heading-note">As pessoas por detrás de cada corte.</p>
          </div>

          <div className="team-layout">
            <div className="team-list">
              {team.map((member, index) => (
                <article className="team-member" key={member.name}>
                  <span className="team-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="team-avatar" aria-hidden="true">{member.initial}</div>
                  <div className="team-member-info">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                  <span className="team-member-mark" aria-hidden="true">HOLY</span>
                </article>
              ))}
            </div>

            <aside className="team-booking">
              <span className="team-booking-kicker">A TUA CADEIRA ESPERA POR TI</span>
              <h3>Escolhe quem te <em>acompanha.</em></h3>
              <p>
                Marca online e escolhe o profissional com quem queres
                agendar a tua visita.
              </p>
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar na BEMARCA <span aria-hidden="true">↗</span>
              </a>
            </aside>
          </div>
        </section>

        <section className="story-section section-shell" id="gleison">
          <div className="story-label">
            <SectionEyebrow number="06">A HISTÓRIA</SectionEyebrow>
            <span className="story-label-note">DO RIO DE JANEIRO PARA AVEIRO</span>
          </div>
          <div className="story-content">
            <p className="story-overline">UMA HISTÓRIA DE MUDANÇA E DEDICAÇÃO</p>
            <h2>
              Gleison
              <em>Owner · Holy BarberShop</em>
            </h2>
            <p className="story-copy">
              Natural do Rio de Janeiro, Gleison chegou a Portugal a 23 de
              fevereiro de 2022, com o objetivo de construir o seu futuro. O
              seu percurso na barbearia começou em Aveiro, na Rony Barber Shop,
              onde deu os primeiros passos profissionais.
            </p>
            <p className="story-copy">
              Em março de 2024, adquiriu a barbearia. Desde então, dedica-se
              diariamente a fazer crescer a Holy BarberShop e a cuidar de
              cada pessoa que se senta na sua cadeira.
            </p>
            <a className="underlined-link" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Marcar com o Gleison <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="story-visual" role="img" aria-label="Fotografia de Gleison a adicionar">
            <span className="story-visual-initial" aria-hidden="true">G.</span>
            <span className="story-visual-caption">RETRATO DE GLEISON · A ADICIONAR</span>
          </div>
        </section>

        <section className="contact-section section-shell" id="contactos">
          <div className="contact-heading">
            <SectionEyebrow number="07">CONTACTOS</SectionEyebrow>
            <h2>
              Estamos à
              <br />
              <em>tua espera.</em>
            </h2>
            <p>
              Visita-nos em Aveiro. Passa por cá ou marca o teu próximo
              horário online.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
                Marcar horário <span aria-hidden="true">↗</span>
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
                Obter direções <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-label">TELEFONE</span>
              <a href="tel:+351234096053">234 096 053</a>
              <a className="underlined-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Instagram <span aria-hidden="true">↗</span>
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
              Abrir no Google Maps <span aria-hidden="true">↗</span>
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
            <p>Mais do que um corte.<br />Uma experiência.</p>
          </div>

          <div className="footer-links">
            <span className="footer-label">EXPLORAR</span>
            <Link href="#sobre">Sobre</Link>
            <Link href="#servicos">Serviços</Link>
            <Link href="#equipa">Equipa</Link>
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
            <span className="footer-label">O TEU PRÓXIMO CORTE</span>
            <a className="footer-booking" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Reservar horário <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom container">
          <span>© {new Date().getFullYear()} HOLY BARBERSHOP</span>
          <span>AVEIRO · PORTUGAL</span>
          <Link href="#inicio">VOLTAR AO TOPO ↑</Link>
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
