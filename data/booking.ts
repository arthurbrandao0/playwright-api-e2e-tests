// Builds a valid booking body. Pass only the fields you want to change.
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Arthur',
    lastname: 'QA',
    totalprice: 350,
    depositpaid: true,
    bookingdates: { checkin: '2026-01-10', checkout: '2026-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};
