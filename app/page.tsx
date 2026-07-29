import Image from "next/image";

import { AnimatedMain } from "@/components/animated-main";
import { ContactForm } from "@/components/contact-form";
import { MagneticButton } from "@/components/magnetic-button";
import { TrackedLink } from "@/components/tracked-link";

const projects = [
  {
    number: "01",
    name: "Bookarta",
    type: "SaaS para restaurantes / producto propio",
    summary:
      "SaaS B2B para restaurantes con cartas QR dinámicas, reservas online, dashboard de gestión, pagos y extracción de menús con IA.",
    decision:
      "Del concepto a un SaaS en producción con clientes activos: carta QR, reservas, pagos y panel centralizado. Lanzado en España y Europa con ingresos recurrentes desde el primer mes.",
    stack: "Next.js 16 · Supabase · Stripe · OpenAI · TypeScript",
    tags: ["SaaS", "Pagos", "IA"],
    image: "/images/bookarta/bookarta.png",
    links: [
      { label: "bookarta.es", href: "https://bookarta.es" },
      { label: "bookarta.eu", href: "https://bookarta.eu" },
    ],
  },
  {
    number: "02",
    name: "RENEW",
    type: "Plataforma editorial de salud",
    summary:
      "Plataforma editorial sobre salud basada en evidencia: nutrición, neurociencia, longevidad, newsletter y guías descargables.",
    decision:
      "Construida para monetizar: arquitectura orientada a conversión con marketing de afiliados y Google Ads como motores de ingresos.",
    stack: "Next.js 15 · MongoDB · TypeScript · shadcn/ui · Tailwind",
    tags: ["Editorial", "Contenido", "Escalable"],
    image: "/images/renew-habits/renew4.png",
    links: [{ label: "renew-habits.com", href: "https://www.renew-habits.com/" }],
  },
  {
    number: "03",
    name: "FLARE",
    type: "Web app / organización de grupos",
    summary:
      "Un espacio para organizar cualquier grupo. Centraliza mensajes, avisos, fotos y recordatorios para equipos de trabajo, proyectos, estudios, asociaciones y comunidades.",
    decision:
      "Una experiencia compartida, clara y accesible desde web y móvil, diseñada para que la información importante del grupo no se pierda entre distintas herramientas.",
    stack: "Web · App · Diseño de producto",
    tags: ["Producto", "Comunidad", "Responsive"],
    image: "/images/ChatGPT Image 29 jul 2026, 17_26_47.png",
    links: [{ label: "holaflare.xyz", href: "https://www.holaflare.xyz/" }],
  },
  {
    number: "04",
    name: "II Premios AMAE",
    type: "Plataforma institucional / sistema de premios",
    summary:
      "Plataforma para premios audiovisuales con inscripciones públicas, dashboard de revisión y portal de votación para socios.",
    decision:
      "Tres roles distintos —público general, equipo de revisión y socios votantes— con accesos separados y flujos independientes dentro de un único sistema.",
    stack: "Next.js · Supabase · TypeScript",
    tags: ["Institucional", "Votaciones", "Admin"],
    image: "/images/amae/amae4.png",
    links: [{ label: "premiosamae.com", href: "https://www.premiosamae.com" }],
  },
  {
    number: "05",
    name: "Cristina Gómez",
    type: "Portfolio creativo",
    summary:
      "Portfolio para editora de video con trabajos para Prime Video, Domestika y Bitvavo. Dirección visual oscura y cinematográfica.",
    decision:
      "Una presencia visual que diferencia a la editora del resto: ritmo, foco en la pieza y sensación cinematográfica. No una plantilla.",
    stack: "Next.js 16 · TypeScript · shadcn/ui",
    tags: ["Portfolio", "Visual", "Cinemático"],
    image: "/images/crisgova/crisgova.png",
    links: [{ label: "crisgova.org", href: "https://www.crisgova.org/" }],
  },
];

const services = [
  {
    number: "01",
    name: "Web de negocio",
    description:
      "Para ordenar la presencia digital de una marca, explicar mejor lo que vende y convertir visitas en conversaciones útiles.",
    outcomes: [
      "Narrativa, estructura y dirección visual",
      "Web responsive con rendimiento cuidado",
      "Formularios, analítica, CMS o integraciones",
    ],
    fit: "Cuando necesitas una web que trabaje mejor para el negocio, no solo una página bonita.",
  },
  {
    number: "02",
    name: "SaaS o plataforma",
    description:
      "Para convertir un proceso, servicio o idea de producto en una herramienta usable por clientes, equipos o usuarios internos.",
    outcomes: [
      "Definición de alcance y flujos principales",
      "Frontend, backend, base de datos y roles",
      "Pagos, reservas, dashboards o áreas privadas",
    ],
    fit: "Cuando el valor está en resolver bien un flujo completo, con producto y tecnología trabajando juntos.",
  },
  {
    number: "03",
    name: "Integración a medida",
    description:
      "Para mejorar un sistema existente: conectar herramientas, automatizar tareas o incorporar IA donde tenga sentido.",
    outcomes: [
      "Análisis del sistema actual",
      "Alcance acotado y plan de implementación",
      "Entrega documentada y fácil de mantener",
    ],
    fit: "Cuando no hace falta rehacerlo todo, sino intervenir con precisión.",
  },
];

const heroPrinciples = [
  { value: "Real", label: "producción, clientes y métricas" },
  { value: "Preciso", label: "foco en lo que aporta valor" },
  { value: "Completo", label: "diseño, código y lanzamiento" },
];

const stack = [
  ["Frontend", "Next.js · React · TypeScript · Tailwind CSS · Figma"],
  ["Backend", "Node.js · Supabase · PostgreSQL · MongoDB · REST APIs"],
  ["Cloud", "Vercel · Docker · AWS · Railway · GitHub Actions"],
  ["Integraciones", "OpenAI · Stripe · Resend · Claude AI · Groq"],
];

export default function Home() {
  return (
    <AnimatedMain>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <header className="nav shell">
        <a className="brand" href="#top" aria-label="WEARECAPA, volver al inicio">
          <Image
            src="/images/logos/wearecapa_header.svg"
            alt="WEARECAPA"
            width={156}
            height={29}
            unoptimized
          />
        </a>

        <nav aria-label="Navegación principal">
          <a href="#work">Proyectos</a>
          <a className="nav-secondary" href="#services">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <MagneticButton
          className="nav-cta"
          href="#contacto"
          gaEvent="cta_click"
          gaParams={{ location: "nav" }}
        >
          Hablemos <span aria-hidden="true">↗</span>
        </MagneticButton>
      </header>

      <main id="main-content">
        <section className="hero shell" id="top">
        <div className="hero-meta">
          <p>Estudio independiente de producto digital</p>
          <p>Madrid / Trabajamos en remoto</p>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">Diseño + desarrollo full-stack</p>
          <h1>
            Desarrollo de webs,
            <span>SaaS y producto digital.</span>
          </h1>
        </div>

        <div className="hero-bottom">
          <div className="hero-intro">
            <p className="lead">
              Construimos productos digitales que resuelven problemas reales de
              negocio. Estrategia, diseño y desarrollo en un equipo pequeño,
              directo y senior.
            </p>
            <div className="actions">
              <MagneticButton
                className="button primary"
                href="#work"
                gaEvent="ver_proyectos"
                gaParams={{ location: "hero" }}
              >
                Ver proyectos <span aria-hidden="true">↓</span>
              </MagneticButton>
              <MagneticButton
                className="button secondary"
                href="#contacto"
                gaEvent="cta_click"
                gaParams={{ location: "hero" }}
              >
                Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
              </MagneticButton>
            </div>
          </div>

          <dl className="hero-principles" aria-label="Nuestra forma de trabajar">
            {heroPrinciples.map((item, index) => (
              <div key={item.value}>
                <span>0{index + 1}</span>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        </section>

        <section className="work shell" id="work">
        <div className="section-heading">
          <div>
            <p className="section-index">01 / Trabajo seleccionado</p>
            <span>{projects.length.toString().padStart(2, "0")} proyectos</span>
          </div>
          <h2>Productos digitales llevados a producción.</h2>
          <p>
            Del concepto al lanzamiento. Una selección de SaaS, plataformas,
            sistemas y experiencias digitales construidas con foco en negocio.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => {
            const primaryLink = project.links[0];

            return (
              <article className="project" key={project.name}>
                <header className="project-header">
                  <span>Proyecto / {project.number}</span>
                  <div className="project-tags" aria-label="Categorías">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </header>

                <div className="project-layout">
                  <div className="project-copy">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <p className="project-decision">{project.decision}</p>

                    <div className="project-meta">
                      <p>{project.stack}</p>
                      <div className="project-links">
                        {project.links.map((link) => (
                          <TrackedLink
                            href={link.href}
                            key={link.href}
                            target="_blank"
                            rel="noreferrer"
                            gaEvent="project_click"
                            gaParams={{ project: project.name, label: link.label }}
                          >
                            {link.label} <span aria-hidden="true">↗</span>
                          </TrackedLink>
                        ))}
                      </div>
                    </div>
                  </div>

                  <TrackedLink
                    href={primaryLink.href}
                    className="project-visual"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visitar ${project.name}; se abre en una pestaña nueva`}
                    gaEvent="project_image_click"
                    gaParams={{ project: project.name, label: primaryLink.label }}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.name}: vista del producto en web y móvil`}
                      fill
                      sizes="(max-width: 900px) calc(100vw - 48px), 62vw"
                      unoptimized
                    />
                    <span className="project-visual-link" aria-hidden="true">
                      Ver proyecto <strong>↗</strong>
                    </span>
                  </TrackedLink>
                </div>
              </article>
            );
          })}
        </div>
        </section>

        <section className="services-section shell" id="services">
        <div className="section-heading compact">
          <div>
            <p className="section-index">02 / Capacidades</p>
            <span>De la idea al producto</span>
          </div>
          <h2>La tecnología al servicio del problema.</h2>
          <p>
            Primero entendemos el contexto. Después definimos una propuesta
            proporcionada al objetivo, al equipo y al momento del negocio.
          </p>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.description}</p>
              <ul className="service-outcomes">
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <p className="service-fit">{service.fit}</p>
              <TrackedLink
                href="#contacto"
                className="service-cta"
                gaEvent="cta_click"
                gaParams={{ location: "servicios", service: service.name }}
              >
                Hablar del proyecto <span aria-hidden="true">↗</span>
              </TrackedLink>
            </article>
          ))}
        </div>
        </section>

        <section className="stack-section shell">
        <div className="section-heading compact">
          <div>
            <p className="section-index">03 / Tecnología</p>
            <span>Herramientas probadas</span>
          </div>
          <h2>Stack moderno. Criterio primero.</h2>
          <p>
            Elegimos la tecnología por su capacidad para resolver, escalar y
            mantenerse; no por seguir una tendencia.
          </p>
        </div>

        <div className="stack-list">
          {stack.map(([label, value], index) => (
            <div key={label}>
              <span>0{index + 1}</span>
              <strong>{label}</strong>
              <p>{value}</p>
            </div>
          ))}
        </div>
        </section>
      </main>

      <footer className="contact-section" id="contacto">
        <div className="contact-shell shell">
          <div className="footer-copy">
            <p className="section-index">04 / Empecemos</p>
            <h2>Hablemos de tu próximo proyecto.</h2>
            <p>
              Cuéntanos qué quieres resolver. Te responderemos con una lectura
              honesta del proyecto y un siguiente paso claro.
            </p>

            <div className="contact-links" aria-label="Contacto directo">
              <a href="mailto:hola@wearecapa.es">
                <span>Email</span>
                <strong>hola@wearecapa.es</strong>
                <i aria-hidden="true">↗</i>
              </a>
              <a href="tel:+34652592293">
                <span>Teléfono</span>
                <strong>+34 652 592 293</strong>
                <i aria-hidden="true">↗</i>
              </a>
              <TrackedLink
                href="https://wa.me/34652592293?text=Hola%2C%20me%20gustar%C3%ADa%20hablar%20sobre%20un%20proyecto."
                target="_blank"
                rel="noreferrer"
                gaEvent="whatsapp_click"
                gaParams={{ location: "footer" }}
              >
                <span>WhatsApp</span>
                <strong>Escríbenos ahora</strong>
                <i aria-hidden="true">↗</i>
              </TrackedLink>
            </div>
          </div>
          <ContactForm />
        </div>
      </footer>

      <div className="bottom-footer">
        <div className="shell">
          <a className="bottom-footer-brand" href="#top" aria-label="Volver al inicio">
            <Image
              src="/images/logos/wearecapa_header.svg"
              alt="WEARECAPA"
              width={156}
              height={29}
              unoptimized
            />
          </a>
          <p>Digital Product Studio · Madrid</p>
          <nav aria-label="Navegación del pie">
            <a href="#work">Proyectos</a>
            <a href="#services">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <span>© 2026 WEARECAPA</span>
        </div>
      </div>

      <TrackedLink
        href="https://wa.me/34652592293?text=Hola%2C%20me%20gustar%C3%ADa%20hablar%20sobre%20un%20proyecto."
        className="whatsapp-fab"
        target="_blank"
        rel="noreferrer"
        gaEvent="whatsapp_click"
        gaParams={{ location: "fab" }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2.05 22l5.3-1.39a9.87 9.87 0 0 0 4.69 1.19h.01c5.45 0 9.89-4.44 9.89-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
        <span className="sr-only">Escríbenos por WhatsApp</span>
      </TrackedLink>
    </AnimatedMain>
  );
}
