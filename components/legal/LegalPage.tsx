import { LEGAL_UPDATED, POLICIES, getPolicy } from "@/lib/legal";
import { SITE } from "@/lib/site";
import "./legal.css";

/** Renders one legal policy page (privacy, terms, refund, shipping, contact). */
export function LegalPage({ slug }: { slug: string }) {
  const policy = getPolicy(slug);
  return (
    <div className="legal">
      <header className="legal__nav">
        <a href="/" className="legal__brand" aria-label={`${SITE.name} home`}>
          <span className="legal__brand-name">ORBITAPPS</span>
          <span className="legal__brand-tech mono">TECHNOLOGIES</span>
        </a>
        <a href="/" className="legal__back mono">← Back to home</a>
      </header>

      <main id="main" className="legal__main">
        <p className="eyebrow">Legal</p>
        <h1 className="legal__title">{policy.title}</h1>
        <p className="legal__updated mono">Last updated: {LEGAL_UPDATED}</p>
        <p className="legal__intro">{policy.intro}</p>

        {policy.sections.map((s) => (
          <section key={s.h} className="legal__section">
            <h2>{s.h}</h2>
            {s.p?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {s.b && s.b.length > 0 && (
              <ul>
                {s.b.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>

      <footer className="legal__footer">
        <nav aria-label="Legal" className="legal__links mono">
          {POLICIES.map((p) => (
            <a key={p.slug} href={`/${p.slug}`} aria-current={p.slug === slug ? "page" : undefined}>
              {p.title}
            </a>
          ))}
        </nav>
        <p className="mono legal__copy">
          © {SITE.copyrightYear} ORBITAPPS TECHNOLOGIES LLP. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export function legalMetadata(slug: string) {
  const p = getPolicy(slug);
  return {
    title: `${p.title} — OrbitApps Technologies LLP`,
    description: p.short,
    alternates: { canonical: `/${p.slug}` },
  };
}
