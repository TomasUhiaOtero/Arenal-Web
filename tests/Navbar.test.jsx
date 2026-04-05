import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Navbar } from '../src/components/Navbar';

// Mock window.scrollY for scroll detection
beforeAll(() => {
  Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
  Object.defineProperty(window, 'scrollX', { value: 0, writable: true });
});

describe('Navbar', () => {
  it('renders the logo correctly', () => {
    render(<Navbar />);
    expect(screen.getByText('Arenal')).toBeInTheDocument();
  });

  it('renders all navigation links in desktop menu', () => {
    render(<Navbar />);
    expect(screen.getByText('Catálogo')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Marcas')).toBeInTheDocument();
    expect(screen.getByText('Contacto')).toBeInTheDocument();
  });

  it('has correct href for navigation links', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: 'Catálogo' })).toHaveAttribute('href', '#catalogo');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: 'Marcas' })).toHaveAttribute('href', '#marcas');
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#contacto');
  });

  it('applies navbar-link class to navigation links', () => {
    render(<Navbar />);
    const catLink = screen.getByRole('link', { name: 'Catálogo' });
    expect(catLink).toHaveClass('navbar-link');
  });
});