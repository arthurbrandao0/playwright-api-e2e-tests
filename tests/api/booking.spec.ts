import { test, expect } from '@playwright/test';
import { newBooking } from '../../data/booking';
import { createBooking, getToken } from './helpers';

test.describe('Booking API', () => {
  test('creates a booking', async ({ request }) => {
    const booking = newBooking();

    const response = await request.post('/booking', { data: booking });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toEqual(booking);
  });

  test('gets a booking by id', async ({ request }) => {
    const booking = newBooking({ firstname: 'Maria' });
    const id = await createBooking(request, booking);

    const response = await request.get(`/booking/${id}`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(booking);
  });

  test('filters bookings by name', async ({ request }) => {
    const booking = newBooking({ firstname: 'Filtro', lastname: `QA${Date.now()}` });
    const id = await createBooking(request, booking);

    const response = await request.get('/booking', {
      params: { firstname: booking.firstname, lastname: booking.lastname },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toContainEqual({ bookingid: id });
  });

  test('updates a booking with PUT', async ({ request }) => {
    const id = await createBooking(request, newBooking());
    const token = await getToken(request);
    const updated = newBooking({ totalprice: 999, additionalneeds: 'Late checkout' });

    const response = await request.put(`/booking/${id}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(updated);
  });

  test('partially updates a booking with PATCH', async ({ request }) => {
    const id = await createBooking(request, newBooking());
    const token = await getToken(request);

    const response = await request.patch(`/booking/${id}`, {
      data: { firstname: 'Patched' },
      headers: { Cookie: `token=${token}` },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe('Patched');
    expect(body.lastname).toBe('QA');
  });

  test('deletes a booking', async ({ request }) => {
    const id = await createBooking(request, newBooking());
    const token = await getToken(request);

    const deleteResponse = await request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
    // This API answers 201 on delete
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await request.get(`/booking/${id}`);
    expect(getResponse.status()).toBe(404);
  });

  test('does not update a booking without a token', async ({ request }) => {
    const id = await createBooking(request, newBooking());

    const response = await request.put(`/booking/${id}`, { data: newBooking() });

    expect(response.status()).toBe(403);
  });
});
