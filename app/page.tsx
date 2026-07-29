import { AnimatedMain } from "@/components/animated-main";
import { ContactForm } from "@/components/contact-form";
import { MagneticButton } from "@/components/magnetic-button";
import { TrackedLink } from "@/components/tracked-link";
import Image from "next/image";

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
    tone: "green",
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
    tone: "blue",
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
    tone: "flare",
  },
  {
    number: "04",
    name: "II Premios AMAE",
    type: "Plataforma institucional / sistema de premios",
    summary:
      "Plataforma para premios audiovisuales con inscripciones públicas, dashboard de revisión y portal de votación para socios.",
    decision:
      "El reto: tres roles distintos —público general, equipo de revisión y socios votantes— con accesos separados y flujos independientes, todo en un solo sistema sin duplicar complejidad técnica.",
    stack: "Next.js · Supabase · TypeScript",
    tags: ["Institucional", "Votaciones", "Admin"],
    image: "/images/amae/amae4.png",
    links: [
      {
        label: "premiosamae.com",
        href: "https://www.premiosamae.com",
      },
    ],
    tone: "clay",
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
    tone: "ink",
  },
];

const services = [
  {
    number: "01",
    name: "Web de negocio",
    description:
      "Para ordenar la presencia digital de una marca, explicar mejor lo que vende y convertir visitas en conversaciones útiles.",
    outcomes: [
      "Narrativa, estructura y direccion visual",
      "Web responsive con rendimiento cuidado",
      "Formularios, analítica, CMS o integraciones básicas",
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
    name: "Integracion a medida",
    description:
      "Para mejorar un sistema que ya existe: conectar herramientas, automatizar partes repetitivas o incorporar IA donde tenga sentido.",
    outcomes: [
      "Análisis del sistema actual",
      "Alcance acotado y plan de implementación",
      "Entrega documentada y fácil de mantener",
    ],
    fit: "Cuando no hace falta rehacerlo todo, sino intervenir con precisión.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Contexto",
    description:
      "Entendemos qué quieres resolver, para quién, qué existe ya y qué restricciones reales hay alrededor del proyecto.",
  },
  {
    number: "02",
    title: "Alcance",
    description:
      "Aterrizamos prioridades, entregables, fases y presupuesto antes de empezar. Si algo no aporta, se queda fuera.",
  },
  {
    number: "03",
    title: "Construcción",
    description:
      "Diseñamos y desarrollamos con revisiones sobre producto real, manteniendo el foco en decisiones de negocio y experiencia de usuario.",
  },
  {
    number: "04",
    title: "Salida",
    description:
      "Dejamos el producto desplegado, medible y preparado para evolucionar: dominio, entornos, documentación y soporte inicial.",
  },
];

const heroPrinciples = [
  { value: "Real", label: "producción, clientes, métricas que importan" },
  { value: "Preciso", label: "decidimos qué construir y qué dejar fuera" },
  { value: "Completo", label: "diseño, código y lanzamiento en un equipo" },
];

const stack = [
  ["Frontend", "Next.js · React · TypeScript · Tailwind CSS · HTML5/CSS3 · Figma"],
  ["Backend", "Node.js · Express · Supabase · PostgreSQL · MongoDB · RESTful APIs · SSR"],
  ["Cloud", "Vercel · Docker · AWS · Railway · Git · GitHub Actions · SonarQube"],
  ["Integraciones", "OpenAI · Stripe · Resend · Claude AI · Groq"],
];

export default function Home() {
  return (
    <AnimatedMain>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Inicio">
          <img src="/images/logos/wearecapa_header.svg" alt="WEARECAPA" height="26" />
        </a>
        <nav aria-label="Principal">
          <a href="#work">Proyectos</a>
          <a href="#services">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Madrid · Web · SaaS · Dashboards · IA</p>
          <h1>Desarrollo de webs, SaaS y producto digital.</h1>
          <p className="lead">
            Construimos webs, SaaS, dashboards e integraciones con IA que resuelven
            problemas reales de negocio. Estrategia, diseño y desarrollo en un solo
            equipo, desde la primera conversación hasta el lanzamiento.
          </p>
          <div className="actions">
            <MagneticButton className="button primary" href="#work" gaEvent="ver_proyectos" gaParams={{ location: "hero" }}>
              Ver proyectos
              <span aria-hidden="true">-&gt;</span>
            </MagneticButton>
            <MagneticButton className="button secondary" href="#contacto" gaEvent="cta_click" gaParams={{ location: "hero" }}>
              Solicitar presupuesto
            </MagneticButton>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Resumen">
          <div className="hero-statement">
            <p className="panel-kicker">Pensado para verse bien. Construido para funcionar.</p>
            <p>
              Diseñamos y desarrollamos productos digitales que combinan estética,
              estrategia y tecnología: webs, plataformas, sistemas internos y
              herramientas a medida.
            </p>
          </div>

          <dl className="hero-principles" aria-label="Forma de trabajo">
            {heroPrinciples.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <p className="eyebrow">Casos de producto</p>
          <h2>Productos digitales llevados a producción.</h2>
          <p>
            SaaS, plataformas editoriales, sistemas institucionales y portfolios
            construidos con foco en negocio, experiencia de usuario y desarrollo
            full-stack.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => {
            const primaryLink = project.links[0];
            const projectImage = (
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={`${project.name}: vista del producto en web y móvil`}
                  fill
                  sizes="(max-width: 760px) calc(100vw - 64px), (max-width: 1050px) 48vw, 610px"
                  unoptimized
                />
              </div>
            );

            return (
              <article className={`project project-${project.tone}`} key={project.name}>
                <div className="project-copy">
                  <span>{project.number}</span>
                  <h3>{project.name}</h3>
                  <p className="project-type">{project.type}</p>
                  <p>{project.summary}</p>
                  <strong>{project.decision}</strong>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <TrackedLink href={link.href} key={link.href} target="_blank" rel="noreferrer" gaEvent="project_click" gaParams={{ project: project.name, label: link.label }}>
                        {link.label} <span aria-hidden="true">↗</span>
                      </TrackedLink>
                    ))}
                  </div>
                </div>
                {primaryLink ? (
                  <TrackedLink
                    href={primaryLink.href}
                    className="project-visual"
                    target="_blank"
                    rel="noreferrer"
                    gaEvent="project_image_click"
                    gaParams={{ project: project.name, label: primaryLink.label }}
                  >
                    {projectImage}
                  </TrackedLink>
                ) : (
                  <div className="project-visual project-visual-static">
                    {projectImage}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="eyebrow">Formas de trabajo</p>
          <h2>El tipo de ayuda depende del problema.</h2>
          <p>
            No todo necesita el mismo proceso ni el mismo nivel de producto. Primero
            entendemos el contexto; después definimos una propuesta proporcionada al
            objetivo, al equipo y al momento del negocio.
          </p>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <div className="service-main">
                <span className="service-number">{service.number}</span>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
              <div className="service-detail">
                <ul className="service-outcomes">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
                <p className="service-fit">{service.fit}</p>
                <TrackedLink href="#contacto" className="service-cta" gaEvent="cta_click" gaParams={{ location: "servicios", service: service.name }}>
                  Hablar del proyecto <span aria-hidden="true">→</span>
                </TrackedLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <p className="eyebrow">Proceso</p>
          <h2>Un proceso claro, sin teatralizarlo.</h2>
          <p>
            El objetivo no es correr por correr. Es tomar buenas decisiones pronto,
            construir con foco y que cada fase deje algo útil para la siguiente.
          </p>
        </div>
        <div className="process-list">
          {processSteps.map((step) => (
            <article className="process-line" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section">
        <div className="section-heading">
          <p className="eyebrow">Stack</p>
          <h2>Tecnología moderna, elegida según el proyecto.</h2>
          <p>Usamos herramientas actuales para construir productos rápidos, escalables y fáciles de mantener.</p>
        </div>
        <div className="stack-list">
          {stack.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contacto">
        <div className="footer-copy">
          <div className="footer-logo-wrap">
            <img src="/images/logos/wearecapa_logo_horizontal_negative.svg" alt="WEARECAPA" className="footer-logo" />
          </div>
          <p className="footer-eyebrow">Listo para empezar</p>
          <h2>Cuéntanos tu proyecto. Te devolvemos una propuesta clara.</h2>
          <p>Web, SaaS, dashboard, plataforma o integración a medida. Sin compromiso inicial.</p>
          <div className="contact-links" aria-label="Contacto directo">
            <a href="mailto:hola@wearecapa.es">
              <span>Email</span>
              <strong>hola@wearecapa.es</strong>
            </a>
            <a href="tel:+34652592293">
              <span>Teléfono</span>
              <strong>+34 652 592 293</strong>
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
            </TrackedLink>
          </div>
        </div>
        <ContactForm />
      </footer>

      <div className="bottom-footer">
        <div className="bottom-footer-top">
          <a className="bottom-footer-brand" href="#top" aria-label="Volver al inicio">
            <img src="/images/logos/wearecapa_header.svg" alt="WEARECAPA" height="36" />
          </a>
          <span className="bottom-footer-tagline">Digital Product Consultancy</span>
        </div>
        <div className="bottom-footer-bottom">
          <nav aria-label="Footer">
            <a href="#work">Proyectos</a>
            <a href="#services">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <p>© 2026 WEARECAPA</p>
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
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2.05 22l5.3-1.39a9.87 9.87 0 0 0 4.69 1.19h.01c5.45 0 9.89-4.44 9.89-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
        <span className="sr-only">Escríbenos por WhatsApp</span>
      </TrackedLink>
    </AnimatedMain>
  );
}
