import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CaseStudyMotion } from "@/components/case-study-motion";
import { CaseStudiesMenu } from "@/components/case-studies-menu";
import { MagneticButton } from "@/components/magnetic-button";
import { TrackedLink } from "@/components/tracked-link";

import styles from "./amae-case-study.module.css";

const audiences = [
  {
    number: "01",
    title: "Participantes",
    copy: "Inscripción de montaje o ayudantía, documentación, validaciones y confirmación en un recorrido guiado.",
    label: "Candidaturas",
  },
  {
    number: "02",
    title: "Organización",
    copy: "Revisión, edición, estados, filtros y exportaciones para gestionar cada candidatura desde un único panel.",
    label: "Operativa",
  },
  {
    number: "03",
    title: "Socias y socios",
    copy: "Acceso privado, votación por categorías, revisión y cierre definitivo del voto con trazabilidad.",
    label: "Votación",
  },
] as const;

const phases = [
  ["01", "Inscripción", "Recepción"],
  ["02", "Revisión", "Gestión"],
  ["03", "Participantes", "Publicación"],
  ["04", "Votación", "Socios"],
  ["05", "Resultados", "Recuento"],
] as const;

const productLayers = [
  ["01", "Producto", "Arquitectura · flujos · estados"],
  ["02", "Experiencia", "UX · responsive · accesibilidad"],
  ["03", "Tecnología", "Next.js · TypeScript · Supabase"],
  ["04", "Operativa", "Roles · validaciones · datos"],
] as const;

const narrativeSlides = [
  {
    src: "/images/amae/linkedin-amae/slide-01.png",
    alt: "Portada del carrusel de los II Premios AMAE: la plataforma que hay detrás de unos premios",
    caption: "El producto detrás de los premios",
  },
  {
    src: "/images/amae/linkedin-amae/slide-03.png",
    alt: "Arquitectura de producto de Premios AMAE con tres experiencias de usuario",
    caption: "Una arquitectura explicada con claridad",
  },
  {
    src: "/images/amae/linkedin-amae/slide-05.png",
    alt: "Accesos privados para la organización y el portal de votación de socios",
    caption: "La operativa privada hecha visible",
  },
] as const;

export const metadata: Metadata = {
  title: "II Premios AMAE — Caso de estudio | WEARECAPA",
  description:
    "Caso de estudio de la plataforma de los II Premios AMAE: producto, UX y desarrollo full-stack para conectar inscripciones, revisión y votación.",
  alternates: {
    canonical: "/proyectos/amae",
  },
  openGraph: {
    title: "II Premios AMAE — Caso de estudio | WEARECAPA",
    description:
      "Un sistema digital con tres experiencias y cinco fases para gestionar el proceso completo de los Premios AMAE.",
    type: "article",
    images: [
      {
        url: "/images/amae/amae-card.png",
        width: 1200,
        height: 900,
        alt: "II Premios AMAE",
      },
    ],
  },
};

export default function AmaeCaseStudyPage() {
  return (
    <CaseStudyMotion>
      <div className={styles.theme}>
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
            <CaseStudiesMenu current="amae" />
            <a className="nav-secondary" href="#arquitectura">
              Arquitectura
            </a>
            <a href="#resultado">Resultado</a>
          </nav>

          <MagneticButton
            className="nav-cta"
            href="/#contacto"
            gaEvent="cta_click"
            gaParams={{ location: "amae_case_nav" }}
          >
            Hablemos <span aria-hidden="true">↗</span>
          </MagneticButton>
        </header>

        <main id="main-content" className={styles.page}>
          <article>
            <header className={`shell ${styles.hero}`}>
              <div className={styles.heroTopline} data-case-kicker>
                <p>II Premios AMAE — Caso de estudio 02</p>
                <p>Plataforma institucional · 2026</p>
              </div>

              <div className={styles.heroCopy}>
                <p className={styles.eyebrow} data-case-kicker>
                  Producto digital · Sistema de premios
                </p>
                <h1
                  className={styles.heroTitle}
                  aria-label="La plataforma que hay detrás de unos premios."
                >
                  <span className={styles.titleLine} data-case-line>
                    <span>La plataforma</span>
                  </span>
                  <span className={styles.titleLine} data-case-line>
                    <span>que hay detrás</span>
                  </span>
                  <span
                    className={`${styles.titleLine} ${styles.titleLineMuted}`}
                    data-case-line
                  >
                    <span>de unos premios.</span>
                  </span>
                </h1>

                <p className={styles.heroIntro} data-case-intro>
                  Un único producto para abrir candidaturas, revisar
                  documentación, publicar participantes y activar una votación
                  privada para la comunidad de AMAE.
                </p>
              </div>

              <dl className={styles.heroMeta} data-case-meta>
                <div>
                  <dt>Cliente</dt>
                  <dd>AMAE</dd>
                </div>
                <div>
                  <dt>Rol</dt>
                  <dd>Producto, UX y desarrollo full-stack</dd>
                </div>
                <div>
                  <dt>Alcance</dt>
                  <dd>Web pública · administración · votación</dd>
                </div>
                <div>
                  <dt>Estado</dt>
                  <dd>Plataforma lanzada</dd>
                </div>
              </dl>

              <figure className={styles.heroVisual} data-case-hero-visual>
                <span className={styles.visualLayerBack} aria-hidden="true" />
                <span className={styles.visualLayerFront} aria-hidden="true" />
                <div className={styles.heroMedia}>
                  <Image
                    src="/images/amae/amae4.png"
                    alt="Presentación visual de los II Premios AMAE con el trofeo de la edición"
                    fill
                    priority
                    sizes="(max-width: 900px) calc(100vw - 28px), 1200px"
                    unoptimized
                    data-case-parallax
                  />
                </div>
                <figcaption className={styles.visualCaption}>
                  <span>II Premios AMAE / Plataforma digital</span>
                  <TrackedLink
                    href="https://www.premiosamae.com"
                    target="_blank"
                    rel="noreferrer"
                    gaEvent="project_click"
                    gaParams={{
                      project: "II Premios AMAE",
                      label: "case_hero_external",
                    }}
                  >
                    Visitar producto <i aria-hidden="true">↗</i>
                  </TrackedLink>
                </figcaption>
              </figure>
            </header>

            <section
              className={`shell ${styles.challengeSection}`}
              id="reto"
              data-case-section
            >
              <div className={styles.sectionLabel} data-case-item>
                <span>01</span>
                <p>El reto</p>
              </div>
              <div className={styles.challengeContent}>
                <h2 data-case-item>
                  Una convocatoria. <em>Un sistema que evoluciona.</em>
                </h2>
                <div className={styles.challengeColumns}>
                  <p data-case-item>
                    La plataforma acompaña cada momento de la convocatoria:
                    informa y recibe candidaturas, facilita su revisión, publica
                    la selección y activa la votación de la comunidad de AMAE.
                  </p>
                  <p data-case-item>
                    Un sistema común conecta todo el proceso y ofrece a cada
                    perfil un recorrido claro, con las herramientas y la
                    información adecuadas en cada fase.
                  </p>
                </div>

                <dl className={styles.stats} data-case-item>
                  <div>
                    <dt>10</dt>
                    <dd>Categorías</dd>
                  </div>
                  <div>
                    <dt>3</dt>
                    <dd>Perfiles de usuario</dd>
                  </div>
                  <div>
                    <dt>5</dt>
                    <dd>Fases conectadas</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section
              className={styles.architectureSection}
              id="arquitectura"
              data-case-section
            >
              <div className={`shell ${styles.sectionHeading}`}>
                <div data-case-item>
                  <span>02 / Arquitectura</span>
                  <p>Un sistema común</p>
                </div>
                <div className={styles.headingCopy}>
                  <h2 data-case-item>
                    Tres experiencias. Una misma plataforma.
                  </h2>
                  <p data-case-item>
                    Separar los recorridos permitió reducir la carga mental de
                    cada perfil sin duplicar la lógica del producto.
                  </p>
                </div>
              </div>

              <div className={`shell ${styles.audienceGrid}`}>
                {audiences.map((audience) => (
                  <article key={audience.number} data-case-item>
                    <div className={styles.audienceTopline}>
                      <span>{audience.number}</span>
                      <p>{audience.label}</p>
                    </div>
                    <h3>{audience.title}</h3>
                    <p>{audience.copy}</p>
                  </article>
                ))}
              </div>
            </section>

            <section
              className={`shell ${styles.cycleSection}`}
              data-case-section
            >
              <div className={styles.sectionLabel} data-case-item>
                <span>03</span>
                <p>El ciclo completo</p>
              </div>
              <div className={styles.cycleContent}>
                <h2 data-case-item>
                  La plataforma evoluciona con la convocatoria.
                </h2>
                <p data-case-item>
                  Contenido, navegación, permisos y acciones cambian con cada
                  fase sin romper la continuidad del sistema.
                </p>

                <ol className={styles.timeline} aria-label="Fases de los premios">
                  {phases.map(([number, title, label]) => (
                    <li key={number} data-case-item>
                      <span>{number}</span>
                      <strong>{title}</strong>
                      <small>{label}</small>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section className={styles.experienceSection} data-case-section>
              <div className={`shell ${styles.sectionHeading}`}>
                <div data-case-item>
                  <span>04 / Experiencia</span>
                  <p>De cara al público</p>
                </div>
                <div className={styles.headingCopy}>
                  <h2 data-case-item>
                    Una interfaz sobria para poner el foco en las obras.
                  </h2>
                  <p data-case-item>
                    La identidad visual combina la oscuridad de una sala de
                    montaje con un rojo que guía estados, fechas y acciones.
                  </p>
                </div>
              </div>

              <figure className={`shell ${styles.homeVisual}`} data-case-item>
                <div className={styles.browserFrame}>
                  <div className={styles.browserBar} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>premiosamae.com</span>
                  </div>
                  <div className={styles.homeMedia}>
                    <Image
                      src="/images/amae/linkedin-amae/assets/home.png"
                      alt="Página de inicio de los II Premios AMAE durante la convocatoria"
                      fill
                      sizes="(max-width: 900px) calc(100vw - 28px), 1380px"
                      unoptimized
                    />
                  </div>
                </div>
                <figcaption>
                  <span>01 / Convocatoria</span>
                  <p>
                    El estado del proceso ocupa el centro de la experiencia:
                    fechas, bases y siguiente acción siempre visibles.
                  </p>
                </figcaption>
              </figure>

            </section>

            <section className={styles.privateSection} data-case-section>
              <div className={`shell ${styles.privateLayout}`}>
                <div className={styles.privateCopy}>
                  <div className={styles.sectionLabel} data-case-item>
                    <span>05</span>
                    <p>Operativa privada</p>
                  </div>
                  <div data-case-item>
                    <p className={styles.detailIndex}>Roles y permisos</p>
                    <h2>Dos accesos. Dos trabajos distintos.</h2>
                    <p>
                      La organización necesita revisar y ordenar candidaturas.
                      Los socios necesitan identificarse, votar y cerrar su
                      elección. Ambos recorridos viven en el mismo producto,
                      pero nunca interfieren entre sí.
                    </p>
                  </div>
                </div>

                <div className={styles.accessStack} data-case-item>
                  <figure className={styles.accessAdmin}>
                    <div>
                      <Image
                        src="/images/amae/linkedin-amae/assets/admin-login.png"
                        alt="Acceso privado al panel de administración de los Premios AMAE"
                        fill
                        sizes="(max-width: 900px) 82vw, 680px"
                        unoptimized
                      />
                    </div>
                    <figcaption>Organización</figcaption>
                  </figure>
                  <figure className={styles.accessMembers}>
                    <div>
                      <Image
                        src="/images/amae/linkedin-amae/assets/socios-login.png"
                        alt="Acceso privado al portal de votación de socios de AMAE"
                        fill
                        sizes="(max-width: 900px) 82vw, 680px"
                        unoptimized
                      />
                    </div>
                    <figcaption>Socios · Votación</figcaption>
                  </figure>
                </div>
              </div>
            </section>

            <section className={styles.narrativeSection} data-case-section>
              <div className={`shell ${styles.narrativeIntro}`}>
                <div className={styles.sectionLabel} data-case-item>
                  <span>06</span>
                  <p>Del producto al relato</p>
                </div>
                <div className={styles.headingCopy}>
                  <h2 data-case-item>El sistema también debía poder explicarse.</h2>
                  <p data-case-item>
                    El case study se tradujo a un carrusel editorial para
                    LinkedIn: seis piezas con la misma jerarquía, tono y tensión
                    visual que la plataforma.
                  </p>
                </div>
              </div>

              <div className={`shell ${styles.narrativeGallery}`}>
                {narrativeSlides.map((slide, index) => (
                  <figure key={slide.src} data-case-item>
                    <div className={styles.slideMedia}>
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(max-width: 720px) 82vw, 31vw"
                        unoptimized
                      />
                    </div>
                    <figcaption>
                      <span>0{index + 1}</span>
                      {slide.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section
              className={`shell ${styles.buildSection}`}
              data-case-section
            >
              <div className={styles.sectionLabel} data-case-item>
                <span>07</span>
                <p>Construcción</p>
              </div>
              <div className={styles.buildContent}>
                <h2 data-case-item>
                  Producto, experiencia y código en una misma dirección.
                </h2>
                <p data-case-item>
                  La implementación conecta la web pública, la administración y
                  la votación con una sola arquitectura de datos. Los estados
                  del proceso se convierten en reglas visibles, no en trabajo
                  manual oculto.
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
              className={styles.resultSection}
              id="resultado"
              data-case-section
            >
              <div className={`shell ${styles.resultLayout}`}>
                <figure className={styles.resultVisual} data-case-item>
                  <div className={styles.resultMedia}>
                    <Image
                      src="/images/amae/linkedin-amae/slide-06.png"
                      alt="Resultado del proyecto de los II Premios AMAE junto a profesionales del montaje audiovisual"
                      fill
                      sizes="(max-width: 900px) calc(100vw - 28px), 520px"
                      unoptimized
                    />
                  </div>
                </figure>

                <div className={styles.resultCopy}>
                  <div className={styles.sectionLabel} data-case-item>
                    <span>08</span>
                    <p>Resultado</p>
                  </div>
                  <h2 data-case-item>
                    Digitalizar el proceso para dar visibilidad al montaje.
                  </h2>
                  <p data-case-item>
                    Una plataforma preparada para acompañar la convocatoria de
                    principio a fin y convertir una operativa compleja en una
                    experiencia clara para participantes, organización y socios.
                  </p>
                  <div className={styles.resultMetric} data-case-item>
                    <strong>+200</strong>
                    <p>
                      En esta primera fase de la convocatoria ya se han recibido
                      más de 200 inscripciones a través de la plataforma.
                    </p>
                  </div>
                  <div className={styles.resultPoints} data-case-item>
                    <p>Un único sistema para cinco fases.</p>
                    <p>Tres perfiles con recorridos independientes.</p>
                    <p>Experiencia pública y operativa privada conectadas.</p>
                  </div>
                  <TrackedLink
                    className={styles.resultLink}
                    href="https://www.premiosamae.com"
                    target="_blank"
                    rel="noreferrer"
                    gaEvent="project_click"
                    gaParams={{ project: "II Premios AMAE", label: "result" }}
                  >
                    Ver premiosamae.com <span aria-hidden="true">↗</span>
                  </TrackedLink>
                </div>
              </div>
            </section>

            <section className={`shell ${styles.ctaSection}`} data-case-section>
              <p data-case-item>¿Tu proceso necesita convertirse en producto?</p>
              <h2 data-case-item>Hablemos de cómo llevarlo a producción.</h2>
              <div className={styles.ctaActions} data-case-item>
                <MagneticButton
                  className="button primary"
                  href="/#contacto"
                  gaEvent="cta_click"
                  gaParams={{ location: "amae_case_footer" }}
                >
                  Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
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
      </div>
    </CaseStudyMotion>
  );
}
