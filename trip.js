// The itinerary. Edit the text here; the page rebuilds itself from it.
// steps: the full text, one sentence per line. places: keys used on the map.
// paul: which stops get a "St. Paul in ..." button; the text is in paul.js.
// photo: a file in img/. Days without one show a close-up map instead (view: x y width height).
window.TRIP_DAYS = [
  { date: 'Wednesday, May 19', title: 'Depart USA', short: 'Overnight flights to Thessaloniki',
    places: ['thessaloniki'], view: '130 70 250 160', overnight: 'In flight', meals: '',
    steps: ['Depart the United States on overnight flights to Thessaloniki.'] },
  { date: 'Thursday, May 20', title: 'Arrive Thessaloniki', short: 'Opening Mass and welcome dinner',
    paul: ['thessaloniki'],
    places: ['thessaloniki'], view: '150 70 230 146', overnight: 'Thessaloniki', mass: 'Opening Mass', meals: 'D',
    steps: ['Arrive and transfer to your hotel.', 'Celebrate an opening Mass, followed by a welcome dinner.', 'Overnight in Thessaloniki.'] },
  { date: 'Friday, May 21', title: 'Thessaloniki and Berea', short: 'Where St. Paul preached and taught',
    paul: ['thessaloniki', 'berea'],
    places: ['thessaloniki', 'berea'], view: '125 75 264 166', overnight: 'Thessaloniki', mass: 'Cathedral of the Immaculate Conception', meals: 'B',
    steps: ['Explore Thessaloniki, where St. Paul preached (Acts 17:1–9).', 'See the White Tower, Church of St. George, St. Demetrius, St. Sophia, and the Statue of Alexander the Great.', 'Celebrate Mass at the Cathedral of the Immaculate Conception.', 'Continue to Berea, where St. Paul taught (Acts 17:10–15).', 'Evening at leisure.', 'Overnight in Thessaloniki.'] },
  { date: 'Saturday, May 22', title: 'Kavala and Philippi', short: 'Lydia’s river and the prison of Paul and Silas',
    paul: ['kavala', 'philippi'],
    places: ['kavala', 'philippi'], view: '225 25 270 172', overnight: 'Thessaloniki', mass: 'At the river where Lydia was baptized', meals: 'BL',
    steps: ['Travel to Kavala, Paul’s entry point into Europe, then to Philippi.', 'Celebrate Mass at the river where Lydia was baptized.', 'Visit ancient Philippi, including the prison of Paul and Silas, and walk the Via Egnatia.', 'Enjoy a group lunch overlooking a mosaic commemorating Paul.', 'Return to Thessaloniki for evening at leisure.', 'Overnight in Thessaloniki.'] },
  { date: 'Sunday, May 23', title: 'Flight to Athens', short: 'The Acropolis, Mars Hill, and Parliament',
    paul: ['athens'],
    places: ['athens'], photo: 'athens.jpg', alt: 'The Acropolis of Athens at golden hour', overnight: 'Athens', mass: 'St. Dionysius Catholic Cathedral', meals: 'B',
    steps: ['Take a morning flight to Athens.', 'Upon arrival, enjoy a panoramic tour of the city: Acropolis, Mars Hill, Parliament.', 'Stand where Paul preached to the Athenians.', 'Celebrate Mass at St. Dionysius Catholic Cathedral.', 'Enjoy free time and overnight in Athens.'] },
  { date: 'Monday, May 24', title: 'Athens and Mykonos', short: 'Board the Celestyal Discovery',
    places: ['athens', 'mykonos'], photo: 'mykonos.jpg', alt: 'Mykonos harbor and town', overnight: 'On the ship', mass: 'Before boarding the ship', meals: 'BLD',
    steps: ['Celebrate Mass, then board the Celestyal Discovery.', 'Sail to Mykonos with lunch on board.', 'Enjoy free time on the island and dinner on your own or onboard.', 'Late night departure and overnight on the ship.'] },
  { date: 'Tuesday, May 25', title: 'Ephesus and Patmos', short: 'House of Mary and the Grotto of the Apocalypse',
    paul: ['ephesus'],
    places: ['ephesus', 'patmos'], photo: 'ephesus.jpg', alt: 'The Library of Celsus at Ephesus', overnight: 'On the ship', mass: 'House of Mary', meals: 'BLD',
    steps: ['Visit Ephesus, celebrate Mass at the House of Mary, and tour the ancient city.', 'Sail to Patmos for visits to St. John’s Monastery and the Grotto of the Apocalypse.', 'Dinner and overnight on the ship.'] },
  { date: 'Wednesday, May 26', title: 'Rhodes', short: 'Lindos, the Knights, and the port where Paul landed',
    paul: ['rhodes'],
    places: ['rhodes'], photo: 'rhodes.jpg', alt: 'A rocky coastline above a sandy bay', overnight: 'On the ship', mass: 'Santa Maria Monastery', meals: 'BD',
    steps: ['Upon arrival to Rhodes, visit the Acropolis of Lindos and the Citadel of the Knights.', 'Hike to the port where Paul landed (Acts 21:1) and celebrate Mass at Santa Maria Monastery.', 'Enjoy the afternoon at leisure.', 'Overnight on ship.'] },
  { date: 'Thursday, May 27', title: 'Crete and Santorini', short: 'Morning on Crete, evening on Santorini',
    paul: ['crete'],
    places: ['crete', 'santorini'], photo: 'santorini-church.jpg', alt: 'Blue-domed church above the sea on Santorini', overnight: 'On the ship', mass: 'On Crete', meals: 'BLD',
    steps: ['Arrive in Crete to celebrate Mass, followed by free time to explore.', 'Sail to Santorini with lunch on board.', 'Enjoy an evening on the island before returning for dinner on the ship.', 'Overnight on the ship.'] },
  { date: 'Friday, May 28', title: 'Athens and Corinth', short: 'The Canal, the Bema, and a farewell dinner',
    paul: ['corinth'],
    places: ['corinth', 'athens'], view: '195 435 200 128', overnight: 'Athens', mass: 'Outdoor Mass', meals: 'BLD',
    steps: ['Disembark in Piraeus and visit Corinth, including the Canal, Bema, and Erastus Stone.', 'Celebrate an outdoor Mass and enjoy a canal-side lunch.', 'Return to Athens for a farewell dinner with Greek music.', 'Overnight in Athens.'] },
  { date: 'Saturday, May 29', title: 'Return to the USA', short: 'Transfer to the airport for flights home',
    places: ['athens'], view: '250 425 230 146', meals: '',
    steps: ['Check out of the hotel and transfer to the airport for flights back to the USA.'] }
];

// Route lines on the map, by the day they are travelled. Illustrative, not navigational.
window.TRIP_ROUTE = [
  { day: 3, kind: 'land', d: 'M249 137Q212 160 170 152' },
  { day: 4, kind: 'land', d: 'M249 137Q330 122 404 94L392 83' },
  { day: 5, kind: 'air', d: 'M249 137Q375 300 333 501' },
  { day: 6, kind: 'sea', d: 'M323 506C326 545 362 563 400 563S470 580 503 573' },
  { day: 7, kind: 'sea', d: 'M503 573C520 530 600 512 650 508S695 512 708 517M708 517C690 535 672 545 660 556S640 578 633 589' },
  { day: 8, kind: 'sea', d: 'M633 589C625 650 660 690 710 705S785 690 811 705' },
  { day: 9, kind: 'sea', d: 'M811 705C765 700 735 745 690 768S560 835 483 851M483 851C488 800 500 750 514 710' },
  { day: 10, kind: 'sea', d: 'M514 710C440 690 385 620 355 585S328 535 323 506' },
  { day: 10, kind: 'land', d: 'M323 506Q283 490 242 511' }
];
