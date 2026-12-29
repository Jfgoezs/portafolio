import { act, render, screen } from '@testing-library/react';
import App from './App';
import i18n from './i18n';

beforeAll(() => {
  // jsdom no incluye IntersectionObserver, que usa Framer Motion
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test.each([
  ['es-419', 'Desarrollador Full-Stack', 'Descargar CV', 'Felipe-Goez-CV-ES.pdf'],
  ['en-US', 'Full-Stack Developer', 'Download CV', 'Felipe-Goez-CV-EN.pdf'],
])('con %s muestra los textos y el CV del idioma', async (lng, role, cvLabel, cvFile) => {
  await act(() => i18n.changeLanguage(lng));
  render(<App />);

  expect(screen.getByText(role)).toBeInTheDocument();
  expect(screen.getByText(cvLabel)).toHaveAttribute('download', cvFile);
  expect(document.documentElement.lang).toBe(lng.slice(0, 2));
});

test('todos los enlaces tienen un destino válido', () => {
  render(<App />);
  screen.getAllByRole('link')
    .filter((link) => !link.hasAttribute('download'))
    .map((link) => link.getAttribute('href'))
    .forEach((href) => {
      if (href.startsWith('#')) {
        // Los enlaces internos deben apuntar a una sección existente
        expect(document.getElementById(href.slice(1))).toBeInTheDocument();
      } else {
        expect(href).toMatch(/^(https:\/\/|mailto:)/);
      }
    });
});
