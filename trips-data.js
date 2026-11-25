/* =====================================================================
   EDEN - datos de cada viaje
   Una ficha por viaje. La lee el checkout (book-your-place.html?trip=ID)
   y sirve de referencia para la pagina del viaje.
   Para sumar un viaje: copiar la ficha, cambiar el ID y los datos,
   y crear sus Payment Links en Stripe.
   ===================================================================== */
window.EDEN_TRIPS = {
  'itamambuca-2027': {
    name: 'Itamambuca, Brazil Surf Trip',
    shortName: 'Itamambuca, Brazil',
    page: 'next-trip.html',                       /* pagina del viaje (boton "volver") */
    klaviyoName: 'Brazil Surf Trip - Itamambuca - April 2027',
    image: 'img/car-04.jpg',
    dates: 'April 2027 · exact dates TBC',
    duration: '7 days · 6 nights',
    location: 'Itamambuca, São Paulo, Brazil',
    maxTravelers: 15,
    prices: { deposit: 500, full: 2400 },          /* USD por persona */
    balanceNote: 'Balance due 60 days before departure.',
    stripe: {
      deposit: 'https://buy.stripe.com/6oU9AT0k38pKci2fwVa3u04',
      full:    'https://buy.stripe.com/3cIbJ11o721mci284ta3u05'
      /* saldo (se manda por mail, no va en la web): https://buy.stripe.com/eVq7sL1o7dK4fue5Wla3u06 */
    },
    highlights: [
      'Villa steps from the beach',
      'All meals by local chefs',
      '5 surf lessons with boards',
      'Boat trip + rainforest hike',
      '2 yoga classes',
      'Round-trip transfer from GRU'
    ],
    guarantee: "Exact April dates TBC. If they don't work for you, your deposit is refunded in full."
  }
};
window.EDEN_DEFAULT_TRIP = 'itamambuca-2027';
