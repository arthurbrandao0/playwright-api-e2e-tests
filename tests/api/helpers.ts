import { APIRequestContext, expect } from '@playwright/test';
import { apiAdmin } from '../../data/users';
import { Booking } from '../../data/booking';

// Gets a token used by PUT, PATCH and DELETE (sent as a cookie).
export async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', { data: apiAdmin });
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  return body.token;
}

// Creates a booking and returns its id, so each test has its own data.
export async function createBooking(request: APIRequestContext, booking: Booking): Promise<number> {
  const response = await request.post('/booking', { data: booking });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.bookingid;
}
