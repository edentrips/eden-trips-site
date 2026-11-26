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
      full: {
        1: '3cIbJ11o721mci284ta3u05',
        2: '6oUdR97Mv21mdm6gAZa3u0m',
        3: '14A9ATfeX9tOdm6doNa3u0n',
        4: '4gM14ngj1bBWbdY5Wla3u0o',
        5: 'cNibJ11o7axS1Do5Wla3u0p',
        6: 'fZu3cvc2LbBWbdY3Oda3u0q',
        7: '14A4gz4Aj21m95Q5Wla3u0r',
        8: '6oU28rc2LbBW3LwacBa3u0s',
        9: '6oUaEX0k3gWgeqackJa3u0t',
        10: '00wdR97Mv21m81MesRa3u0u',
        11: '14AeVd8Qz9tOa9UfwVa3u0v',
        12: 'aFaaEX9UDgWgci284ta3u0w',
        13: '28E8wP5En5dyeqa0C1a3u0x',
        14: '28EaEX6Ir7lG6XI4Sha3u0y',
        15: 'dRmbJ1eaT0Xia9UesRa3u0z'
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
