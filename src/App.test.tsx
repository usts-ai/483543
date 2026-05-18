import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord meschoix', () => {
  render(<App />);
  expect(screen.getByText('Espace personnel sécurisé')).toBeInTheDocument();
});
