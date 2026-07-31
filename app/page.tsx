import Image from "next/image";

import { AnimatedMain } from "@/components/animated-main";
import { ContactForm } from "@/components/contact-form";
import { HeroLivingField } from "@/components/hero-living-field";
import { MagneticButton } from "@/components/magnetic-button";
import { TrackedLink } from "@/components/tracked-link";

const projects = [
  {
    number: "01",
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
    number: "02",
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
    number: "03",
    name: "RENEW",
    type: "Plataforma editorial de salud",
    summary:
      "Plataforma editorial sobre salud basada en evidencia: nutrición, neurociencia, longevidad, newsletter y guías descargables.",
    decision:
      "Construida para monetizar: arquitectura orientada a conversión con marketing de afiliados y Google Ads como motores de ingresos.",
    stack: "Next.js 15 · MongoDB · TypeScript · shadcn/ui · Tailwind",
    tags: ["Editorial", "Contenido", "Escalable"],
    image: "/images/renew-habits/renew4.png",
    caseStudy: "/proyectos/renew",
    links: [{ label: "renew-habits.com", href: "https://www.renew-habits.com/" }],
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
    image: "/images/amae/amae-card.png",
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
          <TrackedLink
            href="/proyectos/renew"
            className="nav-case-link"
            gaEvent="case_study_click"
            gaParams={{ project: "RENEW", location: "nav" }}
          >
            RENEW — Caso
          </TrackedLink>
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
        <HeroLivingField />

        <div className="hero-meta">
          <p>Estudio independiente de producto digital</p>
          <p>De estrategia a producto en producción</p>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">Diseño + desarrollo full-stack</p>
          <h1 aria-label="Desarrollo de webs, apps, SaaS y producto digital.">
            <span className="hero-line">
              <span>Desarrollo de</span>
            </span>
            <span className="hero-line">
              <span>webs, apps,</span>
            </span>
            <span className="hero-line hero-line-muted">
              <span>SaaS y</span>
            </span>
            <span className="hero-line hero-line-muted">
              <span>producto digital.</span>
            </span>
          </h1>
        </div>

        <div className="hero-bottom">
          <div className="hero-intro">
            <p className="lead">
              Construyo productos digitales que resuelven problemas reales de
              negocio. Estrategia, diseño y desarrollo con una relación
              directa y cercana.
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
                Cuéntame tu proyecto <span aria-hidden="true">↗</span>
              </MagneticButton>
            </div>
          </div>

          <dl className="hero-principles" aria-label="Mi forma de trabajar">
            {heroPrinciples.map((item, index) => (
              <div key={item.value}>
                <span data-count={index + 1} data-count-pad="2">
                  0{index + 1}
                </span>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        </section>

        <section className="work shell" id="work">
        <div className="section-seam" aria-hidden="true">
          <span className="section-seam__line" />
          <i className="section-seam__node" />
        </div>

        <div className="section-heading">
          <div>
            <p className="section-index">01 / Trabajo seleccionado</p>
            <span>
              <span data-count={projects.length} data-count-pad="2">
                {projects.length.toString().padStart(2, "0")}
              </span>{" "}
              proyectos
            </span>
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
            const caseStudyHref =
              "caseStudy" in project ? project.caseStudy : undefined;
            const visualHref = caseStudyHref ?? primaryLink.href;

            return (
              <article
                className="project"
                data-project={project.number}
                key={project.name}
              >
                <header className="project-header">
                  <span>
                    Proyecto /{" "}
                    <span
                      data-count={Number(project.number)}
                      data-count-pad="2"
                    >
                      {project.number}
                    </span>
                  </span>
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
                        {caseStudyHref ? (
                          <TrackedLink
                            href={caseStudyHref}
                            gaEvent="case_study_click"
                            gaParams={{ project: project.name }}
                          >
                            Ver caso <span aria-hidden="true">→</span>
                          </TrackedLink>
                        ) : null}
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

                  <div className="project-visual-wrap">
                    <span
                      className="project-depth-layer project-depth-layer--back"
                      aria-hidden="true"
                    />
                    <span
                      className="project-depth-layer project-depth-layer--front"
                      aria-hidden="true"
                    />
                    <TrackedLink
                      href={visualHref}
                      className="project-visual"
                      target={caseStudyHref ? undefined : "_blank"}
                      rel={caseStudyHref ? undefined : "noreferrer"}
                      aria-label={
                        caseStudyHref
                          ? `Ver el caso de estudio de ${project.name}`
                          : `Visitar ${project.name}; se abre en una pestaña nueva`
                      }
                      gaEvent={
                        caseStudyHref
                          ? "case_study_click"
                          : "project_image_click"
                      }
                      gaParams={{
                        project: project.name,
                        label: caseStudyHref
                          ? "case_study"
                          : primaryLink.label,
                      }}
                    >
                      <span className="project-image-motion">
                        <span className="project-image-depth">
                          <Image
                            src={project.image}
                            alt={`${project.name}: vista del producto en web y móvil`}
                            fill
                            sizes="(max-width: 900px) calc(100vw - 48px), 62vw"
                            unoptimized
                          />
                        </span>
                      </span>
                      <span className="project-interface-grid" aria-hidden="true" />
                      <span className="project-visual-link" aria-hidden="true">
                        {caseStudyHref ? "Ver caso" : "Ver proyecto"}{" "}
                        <strong>{caseStudyHref ? "→" : "↗"}</strong>
                      </span>
                    </TrackedLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </section>

        <section className="services-section shell" id="services">
        <div className="section-seam" aria-hidden="true">
          <span className="section-seam__line" />
          <i className="section-seam__node" />
        </div>

        <div className="section-heading compact">
          <div>
            <p className="section-index">02 / Capacidades</p>
            <span>De la idea al producto</span>
          </div>
          <h2>La tecnología al servicio del problema.</h2>
          <p>
            Primero entiendo el contexto. Después defino una propuesta
            proporcionada al objetivo, al equipo y al momento del negocio.
          </p>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-glow" aria-hidden="true" />
              <span className="service-rule" aria-hidden="true" />
              <span className="service-number">{service.number}</span>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.description}</p>
              <ul className="service-outcomes">
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <p className="service-fit">{service.fit}</p>
            </article>
          ))}
        </div>
        </section>

        <section className="stack-section shell">
        <div className="section-seam" aria-hidden="true">
          <span className="section-seam__line" />
          <i className="section-seam__node" />
        </div>

        <div className="section-heading compact">
          <div>
            <p className="section-index">03 / Tecnología</p>
            <span>Herramientas probadas</span>
          </div>
          <h2>Stack moderno. Criterio primero.</h2>
          <p>
            Elijo la tecnología por su capacidad para resolver, escalar y
            mantenerse; no por seguir una tendencia.
          </p>
        </div>

        <div className="stack-list">
          <span className="stack-signal" aria-hidden="true">
            <span className="stack-signal__line" />
            <i className="stack-signal__node" />
          </span>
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
        <div className="section-seam shell" aria-hidden="true">
          <span className="section-seam__line" />
          <i className="section-seam__node" />
        </div>

        <div className="contact-shell shell">
          <div className="footer-copy">
            <p className="section-index">04 / Empecemos</p>
            <h2>Hablemos de tu próximo proyecto.</h2>
            <p>
              Cuéntame qué quieres resolver. Te responderé con una lectura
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
                <strong>Escríbeme ahora</strong>
                <i aria-hidden="true">↗</i>
              </TrackedLink>
            </div>
          </div>
          <div className="contact-form-stage">
            <span
              className="contact-form-layer contact-form-layer--back"
              aria-hidden="true"
            />
            <span
              className="contact-form-layer contact-form-layer--front"
              aria-hidden="true"
            />
            <ContactForm />
          </div>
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
          <p>Digital Product Studio · Producto, web e IA</p>
          <nav aria-label="Navegación del pie">
            <a href="#work">Proyectos</a>
            <a href="#services">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <span>© 2026 WEARECAPA</span>
        </div>
      </div>

    </AnimatedMain>
  );
}
