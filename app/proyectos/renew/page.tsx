import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CaseStudyMotion } from "@/components/case-study-motion";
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
        <Link className="brand" href="/" aria-label="WEARECAPA, volver al inicio">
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
                  alt="RENEW mostrado en ordenador, móvil y formato de aplicación"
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
            className={`shell ${styles.decisionSection}`}
            id="decisiones"
            data-case-section
          >
            <div className={styles.sectionHeading} data-case-item>
              <div>
                <span>02 / Decisiones</span>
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
            className={`shell ${styles.gallerySection}`}
            data-case-section
          >
            <div className={styles.sectionHeading} data-case-item>
              <div>
                <span>03 / Sistema</span>
                <p>Una identidad que ordena</p>
              </div>
              <h2>Un lenguaje editorial, no una plantilla.</h2>
            </div>

            <div className={styles.gallery}>
              <figure
                className={`${styles.galleryCard} ${styles.galleryCardLarge}`}
                data-case-item
              >
                <div className={styles.galleryMedia}>
                  <Image
                    src="/images/renew-habits/renew2.png"
                    alt="Sistema visual y portada editorial de RENEW"
                    fill
                    sizes="(max-width: 900px) calc(100vw - 48px), 68vw"
                    unoptimized
                    data-case-parallax
                  />
                </div>
                <figcaption>
                  <span>01</span>
                  Identidad, contenidos y producto dentro del mismo sistema.
                </figcaption>
              </figure>

              <figure className={styles.galleryCard} data-case-item>
                <div className={styles.galleryMedia}>
                  <Image
                    src="/images/renew-habits/renew3.png"
                    alt="RENEW adaptado a escritorio y móvil"
                    fill
                    sizes="(max-width: 900px) calc(100vw - 48px), 44vw"
                    unoptimized
                    data-case-parallax
                  />
                </div>
                <figcaption>
                  <span>02</span>
                  Una arquitectura consistente desde escritorio hasta móvil.
                </figcaption>
              </figure>

              <figure className={styles.galleryCard} data-case-item>
                <div className={styles.galleryMedia}>
                  <Image
                    src="/images/renew-habits/renew.png"
                    alt="Página editorial de nutrición en RENEW"
                    fill
                    sizes="(max-width: 900px) calc(100vw - 48px), 44vw"
                    unoptimized
                    data-case-parallax
                  />
                </div>
                <figcaption>
                  <span>03</span>
                  Jerarquía clara para entrar al contenido sin fricción.
                </figcaption>
              </figure>
            </div>
          </section>

          <section
            className={`shell ${styles.buildSection}`}
            data-case-section
          >
            <div className={styles.sectionLabel} data-case-item>
              <span>04</span>
              <p>Construcción</p>
            </div>
            <div className={styles.buildContent}>
              <h2 data-case-item>
                Del modelo editorial a una plataforma mantenible.
              </h2>
              <p data-case-item>
                La implementación conecta frontend, contenido y negocio como
                partes de un mismo producto. Las decisiones técnicas se
                tomaron para publicar con consistencia, crecer por categorías
                y evolucionar la plataforma sin rehacerla.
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
            className={`shell ${styles.ownershipSection}`}
            data-case-section
          >
            <div className={styles.ownershipLead} data-case-item>
              <p>Dirección y ejecución</p>
              <h2>Miguel Varona.</h2>
            </div>
            <div className={styles.ownershipCopy}>
              <p data-case-item>
                En RENEW asumí la definición funcional, la arquitectura de
                información, el desarrollo full-stack, el sistema de
                componentes y la puesta en producción.
              </p>
              <p data-case-item>
                No fue un ejercicio de branding aislado. El trabajo consistió
                en convertir una idea editorial en un producto coherente,
                operable y preparado para monetizar.
              </p>
            </div>
          </section>

          <section
            className={`shell ${styles.resultSection}`}
            id="resultado"
            data-case-section
          >
            <div className={styles.resultTop}>
              <div className={styles.sectionLabel} data-case-item>
                <span>05</span>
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
            <h2 data-case-item>Hablemos de cómo llevarlo a producción.</h2>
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

      <footer className={styles.footer}>
        <div className="shell">
          <Link href="/" aria-label="Volver a WEARECAPA">
            WEARECAPA
          </Link>
          <p>Estudio independiente fundado y dirigido por Miguel Varona.</p>
          <span>© 2026</span>
        </div>
      </footer>
    </CaseStudyMotion>
  );
}
