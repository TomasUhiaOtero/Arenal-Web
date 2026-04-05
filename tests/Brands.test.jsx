import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Brands } from '../src/components/Brands';

describe('Brands', () => {
  it('renders section title', () => {
    render(<Brands />);
    expect(screen.getByText('Nuestras Marcas')).toBeInTheDocument();
  });

  it('renders subtitle', () => {
    render(<Brands />);
    expect(screen.getByText('Colaboraciones Exclusivas')).toBeInTheDocument();
  });

  it('renders brand names in the grid', () => {
    render(<Brands />);
    // Use getAllByText for brands that appear multiple times
    expect(screen.getAllByText('Intimissimi').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Triumph').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Wacoal').length).toBeGreaterThan(0);
  });

  it('renders additional text', () => {
    render(<Brands />);
    expect(screen.getByText(/Trabajamos con las marcas más prestigiosas/i)).toBeInTheDocument();
  });
});