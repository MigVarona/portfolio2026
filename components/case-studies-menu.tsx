import { TrackedLink } from "@/components/tracked-link";

type CaseStudiesMenuProps = {
  current?: "renew" | "amae";
};

const caseStudies = [
  {
    id: "renew",
    number: "01",
    name: "RENEW",
    type: "Plataforma editorial",
    href: "/proyectos/renew",
  },
  {
    id: "amae",
    number: "02",
    name: "Premios AMAE",
    type: "Sistema de premios",
    href: "/proyectos/amae",
  },
] as const;

export function CaseStudiesMenu({ current }: CaseStudiesMenuProps) {
  return (
    <details className="case-menu">
      <summary>
        Casos
        <span aria-hidden="true">⌄</span>
      </summary>
      <div className="case-menu-panel">
        <p>Case studies</p>
        {caseStudies.map((caseStudy) => (
          <TrackedLink
            href={caseStudy.href}
            key={caseStudy.id}
            aria-current={current === caseStudy.id ? "page" : undefined}
            gaEvent="case_study_click"
            gaParams={{
              project: caseStudy.name,
              location: "case_menu",
            }}
          >
            <span>{caseStudy.number}</span>
            <strong>{caseStudy.name}</strong>
            <small>{caseStudy.type}</small>
            <i aria-hidden="true">→</i>
          </TrackedLink>
        ))}
      </div>
    </details>
  );
}
