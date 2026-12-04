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
    prices: { deposit: 1200, full: 2400, payInFull: 2300 },   /* USD por persona. deposit = seña 50%; full = precio del viaje (base del saldo); payInFull = pago completo con USD 100 off */
    /* códigos de descuento: cada uno guarda sus links de Stripe cifrados con el propio código (solo se abren escribiendo el código correcto).
       Para cortar un código: desactivar sus links en Stripe y sacarlo de esta lista. Se generan con /home/claude/w/promo.mjs */
    promoVault: [
      {"s":"Ak6Yk+EyL9VprfZwuhya0A==","i":"yKF0lkKvjvz1kw/G","c":"5qEc3D8Kcb6i22r6NURStwx4kSK6xUup+AoUJjuw8Z0GZK4R1dhfWYFOm1FNrqCjCtzuUFUxskqZdf5MY9W5Q9Iu3XnJPUDwkIl26owFeO19KkgamTlkET7LpGb9QrbsAYwi6j4BD4mv3G/ueaGmq+NBtAeUmFvFBVuZ3T2aYMcT5Gb/HZvPrYiOib23LCfk94z6tz4Zt4n7p5CWYo6C4cnZBx/MCmj8Wpdjc64JEY0CR6ayIYhZ1vSE+TA8McJNWZtiR/pG5lZAypZy0Y1hgZv08zu6aAJ6/6lPTy79p7ZcgIJyocaD0j8I0iurHWlK3T88htnr9bzXyXuaOfprfZbPmosmqPPnn47He69DX9Qyprb5MsKobCcLwt5jvw2bm6/0O8LlzdKlGJd1k0TjwcT7Kl/suHu8tmW5mMT06lcZ4pQ0JQkSK/CDmcK00qGpZnESt5P3LuMfn3G5/IFUszwkyWgwtMP8sEnjBGA13yNtXrTKK8X+ZXPnA6T2hTQPaIie0RIFVP0BcXunzNrcjmS2Z7EUrLN4Ka71knWAGbau/UNCezYnEHW/SeVHnE78pSvpa8MrGkZthYFmj/9t8X2RVa6ov8yIxi8db3EFW+Qpr8YwCjJ0N/pu9qKAIrSJbSBbZvnuhUyi0ztWzirsJ7nL3l1hN0j8RXX4lBDsnyI952M+v64mI2QsZNar05iTfBjTCUdz9sbFOeUauM7k1pngEzPcXlDmU7xXgmEZ2wYP6YBNCHVy2fTXdoIVnqNnWUrwYczLGaYnaKpbRwW+nShVk4DmZjfMaIDf4JTDbFEjD6Vd+JCa0ekudBMyfnNAJFAXdrcprzEykX6gxdecZCWcAeNU/jTbQbjQL8ZCywYab9cHy8DOLynPnWaPlpSUas0++bI="}   /* EARLY500: USD 500 off por persona, 1-10 viajeros, seña USD 700 o pago total USD 1,800 */
    ],
    balanceNote: 'Balance due 60 days before departure.',
    /* Un link de Stripe por cantidad de viajeros (la cantidad ya no se cambia en Stripe).
       Codigo = https://buy.stripe.com/<codigo> */
    stripe: {
      deposit: {   /* seña 50% USD 1,200 (price_1UijrpEKGN13DeGrEuZyPggV) */
        1: '9B65kDgj1bBW3Lw1G5a3u0P',
        2: '00w8wP9UDgWg4PA0C1a3u0Q',
        3: '4gM8wP8QzcG0fuegAZa3u0R',
        4: '6oUdR9aYHbBWbdY0C1a3u0S',
        5: '28E3cv3wfgWg95QesRa3u0T',
        6: '4gMbJ1c2L9tO81M84ta3u0U',
        7: '8x26oH9UD8pK3Lw3Oda3u0V',
        8: 'eVq5kD5EnaxSa9U2K9a3u0W',
        9: '7sY8wPaYH7lGdm6esRa3u0X',
        10: 'eVq3cvfeXdK4gyi3Oda3u0Y',
        11: '4gMfZh6IreO8gyi70pa3u0Z',
        12: '14A4gzc2L7lG4PAgAZa3u10',
        13: '5kQ5kDd6P8pKa9UgAZa3u11',
        14: '6oUcN5aYHeO895Q2K9a3u12',
        15: '28EfZh3wf5dy95QgAZa3u13'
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
