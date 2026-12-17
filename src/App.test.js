import { render, screen } from '@testing-library/react';
import SafetyGuidelines from './component/SafetyGuidelines';

test('renders the HomeServX safety information', () => {
  render(<SafetyGuidelines />);
  expect(screen.getByRole('heading', { name: /homeservex safety guidelines/i })).toBeInTheDocument();
  expect(screen.getByText(/digital payments are secured and encrypted/i)).toBeInTheDocument();
});
