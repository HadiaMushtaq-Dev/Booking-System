import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from '../BookingForm';

test('renders booking form and validates required fields', () => {
  render(<BookingForm />);
  
  expect(screen.getByRole('heading', { name: /Reserve a Table/i })).toBeInTheDocument();

 
  fireEvent.click(screen.getByRole('button', { name: /Confirm reservation/i }));
  expect(screen.getByText(/Please select a date/i)).toBeInTheDocument();
  expect(screen.getByText(/Please select a time/i)).toBeInTheDocument();
});

test('submits form with valid data and shows confirmation', () => {
  render(<BookingForm />);
  // fill form
  fireEvent.change(screen.getByLabelText(/Date/i), { target: { value: '2025-12-25' }});
  fireEvent.change(screen.getByLabelText(/Time/i), { target: { value: '18:00' }});
  fireEvent.change(screen.getByLabelText(/Number of diners/i), { target: { value: '4' }});
  fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: 'Sara' }});
  fireEvent.change(screen.getByLabelText(/Last name/i), { target: { value: 'Khan' }});
  fireEvent.change(screen.getByLabelText(/Contact/i), { target: { value: 'sara@example.com' }});

  fireEvent.click(screen.getByRole('button', { name: /Confirm reservation/i }));
  expect(screen.getByText(/Reservation confirmed/i)).toBeInTheDocument();
  expect(screen.getByText(/Sara/)).toBeInTheDocument();
});
