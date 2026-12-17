import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, test, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';
import SafetyGuidelines from './component/SafetyGuidelines';

afterEach(cleanup);

test('renders the HomeServX safety information', () => {
  render(<SafetyGuidelines />);
  expect(screen.getByRole('heading', { name: /homeservex safety guidelines/i })).toBeInTheDocument();
  expect(screen.getByText(/digital payments are secured and encrypted/i)).toBeInTheDocument();
});

test('existing safety route is reachable through the application router', () => {
  render(<MemoryRouter initialEntries={['/safety']}><App /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: /homeservex safety guidelines/i })).toBeInTheDocument();
});
