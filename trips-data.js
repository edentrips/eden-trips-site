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
    prices: { deposit: 500, full: 2400, payInFull: 2300 },   /* USD por persona. full = precio del viaje (base del saldo); payInFull = lo que paga quien abona todo junto (USD 100 off) */
    balanceNote: 'Balance due 60 days before departure.',
    /* Un link de Stripe por cantidad de viajeros (la cantidad ya no se cambia en Stripe).
       Codigo = https://buy.stripe.com/<codigo> */
    stripe: {
      deposit: {
        1: '6oU9AT0k38pKci2fwVa3u04',
        2: '28E4gz3wfdK495Q70pa3u08',
        3: 'eVqdR98Qz8pK95QesRa3u09',
        4: '4gMaEX5En49u2Hs0C1a3u0a',
        5: 'bJe9AT9UD7lG5TE4Sha3u0b',
        6: 'cNi7sL1o7bBWeqa0C1a3u0c',
        7: '8x27sL2sb21m95Q98xa3u0d',
        8: 'cNi28rfeXcG02Hs2K9a3u0e',
        9: '9B628r1o749u2Hs98xa3u0f',
        10: '00w7sLfeX35qa9UfwVa3u0g',
        11: '00wfZhd6PfScci298xa3u0h',
        12: 'cNieVdfeX6hCci20C1a3u0i',
        13: '3cI4gz5En6hCgyi84ta3u0j',
        14: '4gM6oHfeX35qa9UbgFa3u0k',
        15: '14A9ATd6PeO8gyi3Oda3u0l'
      },
      full: {   /* pago completo con USD 100 off (precio Stripe price_1UhgXxEKGN13DeGrQKmnNpsS) */
        1: '3cIfZhfeX5dy1Do70pa3u0A',
        2: '14A9AT8Qz21m6XIacBa3u0B',
        3: 'dRm9AT5EnfSc0zkdoNa3u0C',
        4: '9B64gz2sb49ugyidoNa3u0D',
        5: 'dRm7sL6Ir8pKci23Oda3u0E',
        6: '00w3cvd6PaxSeqa84ta3u0F',
        7: '14A28rfeX7lG0zkdoNa3u0G',
        8: 'cNi9AT1o7cG081MgAZa3u0H',
        9: '7sY14n0k3bBW3LwbgFa3u0I',
        10: 'cNi14n1o7gWgeqabgFa3u0J',
        11: '14A7sLaYHeO86XI0C1a3u0K',
        12: '9B65kDfeX35qa9U98xa3u0L',
        13: 'aFa5kDd6PfSc4PA3Oda3u0M',
        14: '9B6dR9feXfScgyi2K9a3u0N',
        15: '28EeVd5EnfSc0zkckJa3u0O'
      }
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
