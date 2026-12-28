import { Section } from './components/Section';
import { profile as defaultProfile, type Profile } from './data/profile';

interface AppProps {
  profile?: Profile;
}

export default function App({ profile = defaultProfile }: AppProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="page">
        <header className="topbar">
          <span>{profile.handle} ~</span>
          <span className="topbar__status">
            <span className="topbar__dot" aria-hidden="true" />
            {profile.availability}
          </span>
        </header>

        <main id="contenido">
          <div className="hero">
            <div className="hero__prompt">
              <b>$</b> whoami
            </div>
            <h1>
              {profile.name}.
              <br />
              {profile.role}.<span className="hero__cursor" aria-hidden="true" />
            </h1>
            <p>{profile.tagline}</p>
          </div>

          <Section index={1} slug="sobre-mí">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Section>

          <Section index={2} slug="cómo-trabajo">
            <ul className="principles">
              {profile.principles.map((principle) => (
                <li key={principle.title}>
                  <strong>{principle.title}</strong>
                  <span>{principle.description}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section index={3} slug="stack">
            <dl className="stack">
              {profile.stack.map((group) => (
                <div className="stack__group" key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section index={4} slug="contacto">
            <p className="contact__heading">{profile.contact.heading}</p>
            <ul className="contact__links">
              {profile.contact.links.map((link) => {
                const external = link.href.startsWith('http');
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Section>
        </main>

        <footer className="footer">
          © {year} {profile.name} · {profile.location}
        </footer>
      </div>
    </>
  );
}
