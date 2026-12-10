export interface OperatingHours {
  day: string;
  dayShort: string;
  bar: string;
  kitchen: string;
  openHour24: number;
  closeHour24: number; // e.g. 25.5 for 1:30 AM next day
}

export interface DailySpecial {
  day: string;
  dayShort: string;
  title: string;
  highlightPrice?: string;
  tag: string;
  icon: string;
  hours: string;
  note: string;
}

export const BAR_INFO = {
  name: 'Your Company Name',
  tagline: 'Neighborhood Bar & Fusion Kitchen',
  shortDesc: 'Authentic, gritty-yet-welcoming neighborhood dive bar featuring a fusion kitchen, back patio, pool table, and ice-cold drafts in St. Louis.',
  address: {
    street: '123 Main Street',
    city: 'St. Louis',
    state: 'MO',
    zip: '63101',
    neighborhood: 'St. Louis, MO',
    full: '123 Main Street, St. Louis, MO 63101',
  },
  geo: {
    latitude: 38.6270,
    longitude: -90.1994,
  },
  contact: {
    phone: '(314) 555-0100',
    phoneRaw: 'tel:+13145550100',
    email: 'info@yourcompanyname.com',
    instagram: 'https://instagram.com/yourcompany',
    instagramHandle: '@yourcompany',
    facebook: 'https://facebook.com/yourcompany',
  },
  policy: {
    payment: 'Cash Only (ATM On-Site)',
    atmNote: 'Low-fee indoor ATM located right by the pool table.',
    age: '21+ with Valid ID at all times',
  },
  maps: {
    directionsUrl: 'https://maps.google.com/?q=St+Louis+MO',
    embedUrl: 'https://maps.google.com/maps?q=St+Louis+MO&output=embed',
  },
  hours: [
    { day: 'Monday', dayShort: 'Mon', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
    { day: 'Tuesday', dayShort: 'Tue', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
    { day: 'Wednesday', dayShort: 'Wed', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
    { day: 'Thursday', dayShort: 'Thu', bar: '3:00 PM – 1:30 AM', kitchen: '4:00 PM – 12:00 AM', openHour24: 15, closeHour24: 25.5 },
    { day: 'Friday', dayShort: 'Fri', bar: '12:00 PM – 1:30 AM', kitchen: '12:00 PM – 01:00 AM', openHour24: 12, closeHour24: 25.5 },
    { day: 'Saturday', dayShort: 'Sat', bar: '12:00 PM – 1:30 AM', kitchen: '12:00 PM – 01:00 AM', openHour24: 12, closeHour24: 25.5 },
    { day: 'Sunday', dayShort: 'Sun', bar: '12:00 PM – 12:00 AM', kitchen: '2:00 PM – 12:00 AM', openHour24: 12, closeHour24: 24.0 },
  ] as OperatingHours[],
  happyHour: {
    title: 'Neighborhood Happy Hour',
    schedule: 'Monday – Friday • 3:00 PM – 6:00 PM',
    deals: [
      { item: '$1 off Draft & Wells', note: 'Local craft & domestic drafts, honest house well pours' },
      { item: '$3 Fireball', note: 'Ice-cold cinnamon whiskey shot' },
      { item: '$4.00 Jameson and Espolon', note: 'Jameson Irish Whiskey & Espolòn 100% Blue Agave Tequila' },
    ],
  },
  dailySpecials: [
    {
      day: 'Monday',
      dayShort: 'Mon',
      title: 'Industry Night',
      highlightPrice: '15% Off Tab',
      tag: 'Service Industry',
      icon: '🍻',
      hours: '3:00 PM – 1:30 AM',
      note: 'Dedicated night for our fellow neighborhood bar, restaurant, and hospitality workers. Show proof of service industry employment for 15% off your entire tab.',
    },
    {
      day: 'Tuesday',
      dayShort: 'Tue',
      title: '$6 Flavored Margaritas',
      highlightPrice: '$6',
      tag: 'Tequila Tuesday',
      icon: '🍹',
      hours: '3:00 PM – 1:30 AM',
      note: 'Crisp tequila shaken on the rocks with your choice of flavor (classic lime, mango, strawberry, or spicy chili rim). Free pool table all night!',
    },
    {
      day: 'Wednesday',
      dayShort: 'Wed',
      title: '$6 Somaek',
      highlightPrice: '$6',
      tag: 'Korean Fusion Favorite',
      icon: '🍺',
      hours: '3:00 PM – 1:30 AM',
      note: 'The legendary Korean bar staple — ice-cold lager paired with smooth Jinro soju. Best enjoyed alongside Wednesday pub trivia and hot wings.',
    },
    {
      day: 'Thursday',
      dayShort: 'Thu',
      title: 'B.Y.O.B. Build Your Own Bucket',
      highlightPrice: 'Mix & Match',
      tag: 'Bucket Night',
      icon: '🪣',
      hours: '3:00 PM – 1:30 AM',
      note: 'Mix and match 5 ice-cold domestic and craft cans in an iced bucket for the table. Perfect for game nights and relaxed patio chilling.',
    },
    {
      day: 'Friday',
      dayShort: 'Fri',
      title: "Bartender's Choice",
      highlightPrice: 'Rotating Feature',
      tag: 'Weekend Kickoff',
      icon: '🍸',
      hours: '12:00 PM – 1:30 AM',
      note: "Ask tonight's bartender for the featured craft cocktail, rotating shot specials, or seasonal pour before Friday dive karaoke starts at 9:30 PM.",
    },
    {
      day: 'Saturday',
      dayShort: 'Sat',
      title: "Bartender's Choice",
      highlightPrice: 'Rotating Feature',
      tag: 'Saturday Night Lights',
      icon: '🥃',
      hours: '12:00 PM – 1:30 AM',
      note: "Special feature pours, seasonal cocktail concoctions, and ice-cold shooter specials selected fresh by our weekend bar team.",
    },
    {
      day: 'Sunday',
      dayShort: 'Sun',
      title: 'Bloody Sunday',
      highlightPrice: 'Kimchi Bloody Marys',
      tag: 'Sunday Recovery',
      icon: '🍅',
      hours: '12:00 PM – 12:00 AM',
      note: 'Our signature spicy house Kimchi Bloody Marys served with savory garnish, cold beer chasers, and relaxed vibes on the sunny back patio.',
    },
  ] as DailySpecial[],
  amenities: [
    {
      id: 'kitchen',
      title: 'Korean Fusion Kitchen',
      subtitle: 'Late-Night Flavor Bomb',
      description: 'OGX wings, grilled cheese smash burgers, bulgogi quesadillas, and loaded fries prepared hot till midnight on weekends.',
      badge: 'Frying Late',
      icon: 'fire',
    },
    {
      id: 'patio',
      title: 'Back Patio',
      subtitle: 'Neighborhood Secret Garden',
      description: 'Uncovered back patio strung with vintage bistro bulbs and rustic picnic tables for relaxed outdoor pints.',
      badge: 'Back Patio',
      icon: 'patio',
    },
    {
      id: 'gameroom',
      title: 'Pool Table',
      subtitle: 'Chalk Up & Break',
      description: 'Classic green-felt bar pool table with straight cues and an eclectic jukebox spinning punk, blues, and vintage hip-hop.',
      badge: 'Free Tuesdays',
      icon: 'billiards',
    },
    {
      id: 'cash-atm',
      title: 'Cash Only • ATM Inside',
      subtitle: 'No Cards, No Surcharges',
      description: 'We keep prices fair and drinks cold by remaining a classic cash bar. Fast, low-fee indoor ATM right next to the pool table.',
      badge: 'ATM On-Site',
      icon: 'cash',
    },
  ],
};
