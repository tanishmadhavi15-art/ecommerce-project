import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home page brand heading', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /kokan fresh/i });
  expect(headingElement).toBeInTheDocument();
});
