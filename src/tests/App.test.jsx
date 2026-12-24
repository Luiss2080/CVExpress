import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import App from '../App';

vi.mock('html2pdf.js', () => ({ default: vi.fn() }));

beforeEach(() => localStorage.clear());

test('el color y la tipografía elegidos se aplican al CV', async () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /diseño/i }));

  fireEvent.change(await screen.findByLabelText('Color de Acento del CV'), { target: { value: '#ff0000' } });
  fireEvent.change(screen.getByLabelText('Tipografía del CV'), { target: { value: 'serif' } });

  expect(screen.getByText('#ff0000')).toBeTruthy();
  expect(container.querySelector('.preview-section [style*="font-family: serif"]')).toBeTruthy();
});
