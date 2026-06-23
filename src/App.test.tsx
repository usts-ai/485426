import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre EduQuest', () => {
  render(<App />);
  const titleElement = screen.getAllByText(/EduQuest/i);
  expect(titleElement.length).toBeGreaterThan(0);
});
