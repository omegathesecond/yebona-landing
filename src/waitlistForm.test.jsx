// @vitest-environment jsdom
import React from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LandingPage from './App'

afterEach(() => { cleanup(); vi.unstubAllGlobals() })
it('shows a validation error, retains the selected country and values, and submits a correction', async () => {
  const fetchMock = vi.fn()
    .mockResolvedValueOnce({ status: 400, ok: false, json: async () => ({ success: false, error: 'Enter an international phone number.' }) })
    .mockResolvedValueOnce({ status: 200, ok: true, json: async () => ({ success: true }) })
  vi.stubGlobal('fetch', fetchMock)
  render(<MemoryRouter><LandingPage /></MemoryRouter>)
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Ada' } })
  fireEvent.change(screen.getByLabelText('Country'), { target: { value: 'GH' } })
  fireEvent.change(screen.getByLabelText('WhatsApp phone number'), { target: { value: 'bad' } })
  fireEvent.click(screen.getByRole('button', { name: /join the waitlist/i }))
  expect((await screen.findByRole('alert')).textContent).toContain('Enter an international phone number.')
  expect(screen.getByLabelText('Your name').value).toBe('Ada')
  expect(screen.getByLabelText('Country').value).toBe('GH')
  expect(screen.getByLabelText('WhatsApp phone number').value).toBe('bad')
  fireEvent.change(screen.getByLabelText('WhatsApp phone number'), { target: { value: '0241234567' } })
  fireEvent.click(screen.getByRole('button', { name: /join the waitlist/i }))
  await waitFor(() => expect(screen.getByText(/you're on the list/i)).toBeTruthy())
  expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toMatchObject({ name: 'Ada', phone: '+233241234567', country: 'Ghana' })
})
