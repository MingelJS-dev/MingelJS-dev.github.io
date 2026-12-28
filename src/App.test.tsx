import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import { profile } from './data/profile';

describe('Portfolio page', () => {
  it('introduces Miguel with name, role and tagline', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Miguel Jara.');
    expect(heading).toHaveTextContent('Full Stack Developer.');
    expect(screen.getByText(profile.tagline)).toBeInTheDocument();
  });

  it('renders the four numbered sections in order', () => {
    render(<App />);

    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual(['01 / sobre-mí', '02 / cómo-trabajo', '03 / stack', '04 / contacto']);
  });

  it('lists every working principle and stack group from the profile data', () => {
    render(<App />);

    for (const principle of profile.principles) {
      expect(screen.getByText(principle.title)).toBeInTheDocument();
    }
    for (const group of profile.stack) {
      expect(screen.getByText(group.label)).toBeInTheDocument();
      expect(screen.getByText(group.items.join(' · '))).toBeInTheDocument();
    }
  });

  it('links to email, LinkedIn and GitHub, opening external sites in a new tab', () => {
    render(<App />);

    const contact = screen.getByRole('region', { name: '04 / contacto' });
    const email = within(contact).getByRole('link', { name: 'mingel.js@gmail.com' });
    const linkedin = within(contact).getByRole('link', { name: 'linkedin' });
    const github = within(contact).getByRole('link', { name: 'github' });

    expect(email).toHaveAttribute('href', 'mailto:mingel.js@gmail.com');
    expect(email).not.toHaveAttribute('target');
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/miguel-jara-fullstack/');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
    expect(github).toHaveAttribute('href', 'https://github.com/MingelJS-dev');
  });

  it('does not expose a phone number or employer names', () => {
    const { container } = render(<App />);

    expect(container.textContent).not.toMatch(/\+?56\s?9|7486/);
    expect(container.textContent).not.toMatch(/Itaú|Samtech|Kabeli|Octo/i);
  });

  it('offers a skip link to the main content and hides the decorative cursor', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'contenido');
    expect(container.querySelector('.hero__cursor')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders content from a different profile without code changes', () => {
    render(<App profile={{ ...profile, name: 'Ada Lovelace', role: 'Engineer' }} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ada Lovelace.Engineer.');
  });
});
