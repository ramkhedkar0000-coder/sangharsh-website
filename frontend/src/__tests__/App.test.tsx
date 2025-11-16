import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders the main page', () => {
    render(<App />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});
