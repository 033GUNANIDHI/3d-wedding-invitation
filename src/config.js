// Edit this single object to personalize your 3D wedding invitation!
export const INVITATION_CONFIG = {
  tamilTitle: 'திருமண அழைப்பிதழ்',
  subtitle: 'A Royal Celebration of Love',
  groomName: 'Karthik',
  brideName: 'Priya',
  groomTamil: 'கார்த்திக்',
  brideTamil: 'பிரியா',
  monogram: 'K & P',
  groomParents: 'Son of Mr. Sundaram & Mrs. Lakshmi',
  brideParents: 'Daughter of Mr. Ramanathan & Mrs. Meenakshi',
  blessingQuote:
    'With the blessings of the Almighty and our beloved families, we joyfully invite you to share in our happiness as we begin our forever together.',
  blessingTamil: 'இரு மனங்கள் இணையும் இனிய நன்னாள்',
  weddingDate: 'Sunday, 14 February 2027',
  muhurthamTime: '9:00 AM – 10:30 AM',
  receptionDate: 'Sunday, 14 February 2027',
  receptionTime: '6:30 PM Onwards',
  venueName: 'Sri Lakshmi Mahal',
  venueAddress: 'East Coast Road, Thiruvanmiyur, Chennai – 600041',
  venueNote: 'Valet parking available • Traditional / Festive attire',
  mapUrl: 'https://maps.google.com/?q=Thiruvanmiyur+Chennai',
  contactPhone: '+91 98765 43210',
  events: [
    {
      name: 'Nalangu & Sangeet',
      tamil: 'நலங்கு & இசை மாலை',
      date: 'Sat, 13 Feb 2027',
      time: '6:00 PM – 9:30 PM',
      place: 'Lotus Courtyard Lawn'
    },
    {
      name: 'Muhurtham',
      tamil: 'முகூர்த்தம்',
      date: 'Sun, 14 Feb 2027',
      time: '9:00 AM – 10:30 AM',
      place: 'Main Sacred Mandapam'
    },
    {
      name: 'Grand Reception',
      tamil: 'வரவேற்பு & விருந்து',
      date: 'Sun, 14 Feb 2027',
      time: '6:30 PM Onwards',
      place: 'Royal Palace Hall'
    }
  ],
  chapters: [
    { id: 'gates', label: 'Royal Gates', stop: 0.0 },
    { id: 'blessing', label: 'The Blessing', stop: 0.22 },
    { id: 'muhurtham', label: 'Muhurtham', stop: 0.44 },
    { id: 'events', label: 'Celebrations', stop: 0.65 },
    { id: 'venue', label: 'Venue', stop: 0.82 },
    { id: 'rsvp', label: 'RSVP', stop: 1.0 }
  ]
};
