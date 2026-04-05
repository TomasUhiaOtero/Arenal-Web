import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '../src/components/Hero';

describe('Hero', () => {
  it('renders subtitle text', () => {
    render(<Hero />);
    expect(screen.getByText(/Descubre nuestra colección exclusiva/i)).toBeInTheDocument();
  });

  it('renders CTA button', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /ver colección/i })).toBeInTheDocument();
  });

  it('CTA button has correct href', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /ver colección/i })).toHaveAttribute('href', '#marcas');
  });
});