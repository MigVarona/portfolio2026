import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CaseStudyMotion } from "@/components/case-study-motion";
import { CaseStudiesMenu } from "@/components/case-studies-menu";
import { MagneticButton } from "@/components/magnetic-button";
import { TrackedLink } from "@/components/tracked-link";

import styles from "./renew-case-study.module.css";

const decisions = [
  {
    number: "01",
    title: "Arquitectura por intención",
    copy: "La navegación organiza nutrición, biohacking, neurociencia, bienestar, estilo de vida y longevidad como rutas claras de descubrimiento.",
  },
  {
    number: "02",
    title: "Evidencia visible",
    copy: "Las fuentes, el tiempo de lectura y los avisos de salud forman parte de la interfaz para construir confianza sin frenar la lectura.",
  },
  {
    number: "03",
    title: "Conversión integrada",
    copy: "Guías, newsletter, afiliación y espacios publicitarios conviven con el contenido sin convertir cada página en una sucesión de llamadas a la acción.",
  },
] as const;

const productLayers = [
  ["01", "Frontend", "Next.js 15 · TypeScript"],
  ["02", "Contenido", "MongoDB · modelos editoriales"],
  ["03", "Sistema UI", "shadcn/ui · Tailwind CSS"],
  ["04", "Negocio", "Afiliación · publicidad · guías"],
] as const;

export const metadata: Metadata = {
  title: "RENEW — Caso de estudio | WEARECAPA",
  description:
    "Caso de estudio de RENEW: una plataforma editorial de salud y longevidad construida por Miguel Varona desde la estrategia de producto hasta producción.",
  alternates: {
    canonical: "/proyectos/renew",
  },
  openGraph: {
    title: "RENEW — Caso de estudio | WEARECAPA",
    description:
      "Arquitectura editorial, producto y desarrollo full-stack para una plataforma de salud basada en evidencia.",
    type: "article",
  },
};

export default function RenewCaseStudyPage() {
  return (
    <CaseStudyMotion>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <span className={styles.progress} aria-hidden="true">
        <i data-case-progress />
      </span>

      <header className={`nav shell ${styles.nav}`} data-case-nav>
        <Link
          className="brand"
          href="/"
          prefetch={false}
          aria-label="WEARECAPA, volver a la home"
        >
          <Image
            src="/images/logos/wearecapa_header.svg"
            alt="WEARECAPA"
            width={156}
            height={29}
            unoptimized
          />
        </Link>

        <nav aria-label="Navegación del caso de estudio">
          <Link href="/#work">Proyectos</Link>
          <CaseStudiesMenu current="renew" />
          <a className="nav-secondary" href="#decisiones">
            Decisiones
          </a>
          <a href="#resultado">Resultado</a>
        </nav>

        <MagneticButton
          className="nav-cta"
          href="/#contacto"
          gaEvent="cta_click"
          gaParams={{ location: "renew_case_nav" }}
        >
          Hablemos <span aria-hidden="true">↗</span>
        </MagneticButton>
      </header>

      <main id="main-content" className={styles.page}>
        <article>
          <header className={`shell ${styles.hero}`}>
            <div className={styles.heroTopline} data-case-kicker>
              <p>RENEW — Caso de estudio 01</p>
              <p>Producto editorial · 2026</p>
            </div>

            <div className={styles.heroCopy}>
              <p className={styles.eyebrow} data-case-kicker>
                Salud basada en evidencia
              </p>
              <h1
                className={styles.heroTitle}
                aria-label="Una plataforma editorial para convertir evidencia en acción."
              >
                <span className={styles.titleLine} data-case-line>
                  <span>Convertir</span>
                </span>
                <span className={styles.titleLine} data-case-line>
                  <span>evidencia en</span>
                </span>
                <span
                  className={`${styles.titleLine} ${styles.titleLineMuted}`}
                  data-case-line
                >
                  <span>acción.</span>
                </span>
              </h1>

              <p className={styles.heroIntro} data-case-intro>
                RENEW organiza contenidos sobre nutrición, neurociencia y
                longevidad en una experiencia editorial rigurosa, clara y
                preparada para crecer.
              </p>
            </div>

            <dl className={styles.heroMeta} data-case-meta>
              <div>
                <dt>Responsable</dt>
                <dd>Miguel Varona</dd>
              </div>
              <div>
                <dt>Rol</dt>
                <dd>Producto y desarrollo full-stack</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>Producto lanzado</dd>
              </div>
              <div>
                <dt>Modelo</dt>
                <dd>Editorial · afiliación · publicidad</dd>
              </div>
            </dl>

            <div className={styles.heroVisual} data-case-hero-visual>
              <span className={styles.visualLayerBack} aria-hidden="true" />
              <span className={styles.visualLayerFront} aria-hidden="true" />
              <div className={styles.heroMedia}>
                <Image
                  src="/images/renew-habits/renew4.png"
                  alt="Ecosistema RENEW mostrado en ordenador, móvil y formato de aplicación"
                  fill
                  priority
                  sizes="(max-width: 900px) calc(100vw - 32px), 1380px"
                  unoptimized
                  data-case-parallax
                />
              </div>
              <div className={styles.visualCaption}>
                <span>RENEW / Plataforma editorial</span>
                <TrackedLink
                  href="https://www.renew-habits.com/"
                  target="_blank"
                  rel="noreferrer"
                  gaEvent="project_click"
                  gaParams={{
                    project: "RENEW",
                    label: "case_hero_external",
                  }}
                >
                  Visitar producto <i aria-hidden="true">↗</i>
                </TrackedLink>
              </div>
            </div>
          </header>

          <section
            className={`shell ${styles.storySection}`}
            data-case-section
          >
            <div className={styles.sectionLabel} data-case-item>
              <span>01</span>
              <p>Contexto</p>
            </div>
            <div className={styles.storyContent}>
              <h2 data-case-item>Informar sin añadir más ruido.</h2>
              <div className={styles.storyColumns}>
                <p data-case-item>
                  El contenido de salud suele aparecer poco estructurado o
                  reducido a recomendaciones rápidas sin suficiente contexto.
                  RENEW propone una experiencia rigurosa, clara y útil.
                </p>
                <p data-case-item>
                  El reto no era publicar más. Era construir un sistema capaz
                  de ordenar temas, mostrar evidencia, facilitar el
                  descubrimiento y sostener un modelo de negocio sin degradar
                  la experiencia de lectura.
                </p>
              </div>
            </div>
          </section>

          <section
            className={styles.identitySection}
            aria-labelledby="renew-identity-title"
            data-case-section
          >
            <div className={`shell ${styles.identityIntro}`}>
              <div className={styles.sectionLabel} data-case-item>
                <span>02</span>
                <p>Dirección visual</p>
              </div>
              <div className={styles.identityCopy} data-case-item>
                <p className={styles.identityKicker}>Science. Insight. Action.</p>
                <h2 id="renew-identity-title">
                  La calma visual también construye confianza.
                </h2>
                <p>
                  Una identidad cálida y precisa aleja a RENEW del lenguaje
                  clínico sin perder rigor. El sistema combina textura,
                  fotografía orgánica, serif editorial y una capa funcional
                  más directa.
                </p>
              </div>
            </div>

          </section>

          <section
            className={`shell ${styles.decisionSection}`}
            id="decisiones"
            data-case-section
          >
            <div className={styles.sectionHeading} data-case-item>
              <div>
                <span>03 / Decisiones</span>
                <p>Producto antes que decoración</p>
              </div>
              <h2>Tres decisiones que estructuran RENEW.</h2>
            </div>

            <div className={styles.decisionGrid}>
              {decisions.map((decision) => (
                <article className={styles.decisionCard} key={decision.number} data-case-item>
                  <span>{decision.number}</span>
                  <h3>{decision.title}</h3>
                  <p>{decision.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            className={styles.experienceSection}
            data-case-section
          >
            <div className={`shell ${styles.sectionHeading}`} data-case-item>
              <div>
                <span>04 / Experiencia</span>
                <p>Diseñar la confianza</p>
              </div>
              <h2>La evidencia forma parte de la interfaz.</h2>
            </div>

            <figure
              className={`shell ${styles.articleVisual}`}
              data-case-item
            >
              <div className={styles.articleFrame}>
                <span className={styles.visualLayerBack} aria-hidden="true" />
                <span className={styles.visualLayerFront} aria-hidden="true" />
                <div className={styles.articleMedia}>
                  <Image
                    src="/images/renew-habits/549173c9-4983-4bc8-a819-fa1383de7c7a.webp"
                    alt="Artículo de RENEW en escritorio, con fuentes citadas y aviso editorial"
                    fill
                    sizes="100vw"
                    unoptimized
                  />
                </div>
              </div>
              <figcaption>
                <span>01 / Lectura editorial</span>
                <p>
                  Fuentes, revisión, tiempo de lectura y avisos de salud se
                  integran en la jerarquía. La transparencia no vive en el pie
                  de página: acompaña cada afirmación.
                </p>
              </figcaption>
            </figure>

            <div className={`shell ${styles.detailGrid}`}>
              <figure className={styles.mobileVisual} data-case-item>
                <div className={styles.mobileMedia}>
                  <Image
                    src="/images/renew-habits/04eb2fe2-c258-4f89-83d6-589274bc0c32.webp"
                    alt="Dos vistas móviles de RENEW: acceso a la aplicación y lectura de un artículo"
                    fill
                    sizes="(max-width: 900px) calc(100vw - 48px), 48vw"
                    unoptimized
                  />
                </div>
                <figcaption>
                  <span>02 / Continuidad móvil</span>
                  <p>
                    El contenido mantiene su jerarquía, sus pruebas y sus
                    llamadas a la acción en una lectura de una sola mano.
                  </p>
                </figcaption>
              </figure>

              <div className={styles.discoveryStory} data-case-item>
                <div>
                  <p className={styles.detailIndex}>03 / Descubrimiento</p>
                  <h3>Entrar por un tema. Quedarse por el sistema.</h3>
                  <p>
                    Categorías reconocibles, lectura relacionada y formatos
                    breves convierten un artículo aislado en una ruta de
                    conocimiento.
                  </p>
                </div>
              </div>
            </div>

          </section>

          <section className={styles.socialSection} data-case-section>
            <div className={`shell ${styles.socialLayout}`}>
              <div className={styles.socialCopy}>
                <div className={styles.sectionLabel} data-case-item>
                  <span>05</span>
                  <p>Publicaciones</p>
                </div>
                <div className={styles.socialStatement} data-case-item>
                  <p className={styles.detailIndex}>Dirección editorial</p>
                  <h2>RENEW también vive fuera de la web.</h2>
                  <p>
                    Diseñé un sistema de publicaciones que extiende el universo
                    editorial de RENEW a redes sociales mediante piezas
                    reconocibles, claras y con identidad propia.
                  </p>
                  <dl className={styles.socialMeta}>
                    <div>
                      <dt>Alcance</dt>
                      <dd>Concepto · dirección de arte · diseño</dd>
                    </div>
                    <div>
                      <dt>Sistema</dt>
                      <dd>Fotografía · tipografía · color editorial</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className={styles.socialGallery}>
                <figure className={styles.socialCard} data-case-item>
                  <div className={styles.socialMedia}>
                    <Image
                      src="/images/renew-habits/posts/guilty/02.png"
                      alt="Publicación editorial de RENEW sobre la culpa como señal moral"
                      fill
                      sizes="(max-width: 720px) calc(100vw - 28px), 31vw"
                      unoptimized
                    />
                  </div>
                  <figcaption>
                    <span>01</span>
                    Fotografía y tensión tipográfica
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.socialCard} ${styles.socialCardOffset}`}
                  data-case-item
                >
                  <div className={styles.socialMedia}>
                    <Image
                      src="/images/renew-habits/posts/guilty/04.png"
                      alt="Publicación editorial de RENEW sobre neurociencia con una imagen abstracta de espectro de color"
                      fill
                      sizes="(max-width: 720px) calc(100vw - 28px), 31vw"
                      unoptimized
                    />
                  </div>
                  <figcaption>
                    <span>02</span>
                    Ciencia convertida en lenguaje visual
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section
            className={`shell ${styles.buildSection}`}
            data-case-section
          >
            <div className={styles.sectionLabel} data-case-item>
              <span>06</span>
              <p>Construcción</p>
            </div>
            <div className={styles.buildContent}>
              <h2 data-case-item>
                Estrategia, diseño y código en una misma dirección.
              </h2>
              <p data-case-item>
                Asumí la definición funcional, la arquitectura de información,
                el sistema visual, el desarrollo full-stack y la puesta en
                producción. La implementación conecta contenido y negocio como
                partes del mismo producto.
              </p>
              <div className={styles.layerGrid}>
                {productLayers.map(([number, label, value]) => (
                  <div key={number} data-case-item>
                    <span>{number}</span>
                    <strong>{label}</strong>
                    <p>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className={`shell ${styles.resultSection}`}
            id="resultado"
            data-case-section
          >
            <div className={styles.resultTop}>
              <div className={styles.sectionLabel} data-case-item>
                <span>07</span>
                <p>Resultado</p>
              </div>
              <h2 data-case-item>
                Una base editorial lista para crecer.
              </h2>
            </div>

            <div className={styles.resultGrid}>
              <div data-case-item>
                <span>01</span>
                <p>Experiencia responsive para lectura y descubrimiento.</p>
              </div>
              <div data-case-item>
                <span>02</span>
                <p>Sistema de categorías y formatos reutilizables.</p>
              </div>
              <div data-case-item>
                <span>03</span>
                <p>Canales de monetización integrados en el producto.</p>
              </div>
            </div>
          </section>

          <section className={`shell ${styles.ctaSection}`} data-case-section>
            <p data-case-item>¿Tienes un producto que necesita estructura?</p>
            <h2 data-case-item>
              Hablemos de cómo llevarlo a&nbsp;producción.
            </h2>
            <div className={styles.ctaActions} data-case-item>
              <MagneticButton
                className="button primary"
                href="/#contacto"
                gaEvent="cta_click"
                gaParams={{ location: "renew_case_footer" }}
              >
                Cuéntame tu proyecto <span aria-hidden="true">↗</span>
              </MagneticButton>
              <Link className={styles.backLink} href="/#work">
                Volver a proyectos <span aria-hidden="true">←</span>
              </Link>
            </div>
          </section>
        </article>
      </main>

      <footer className="bottom-footer">
        <div className="shell">
          <Link
            className="bottom-footer-brand"
            href="/"
            aria-label="Volver al inicio"
          >
            <Image
              src="/images/logos/wearecapa_header.svg"
              alt="WEARECAPA"
              width={156}
              height={29}
              unoptimized
            />
          </Link>
          <p>Digital Product Studio · Producto, web e IA</p>
          <nav aria-label="Navegación del pie">
            <Link href="/#work">Proyectos</Link>
            <Link href="/#services">Servicios</Link>
            <Link href="/#contacto">Contacto</Link>
          </nav>
          <span>© 2026 WEARECAPA</span>
        </div>
      </footer>
    </CaseStudyMotion>
  );
}
