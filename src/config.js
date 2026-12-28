// Edit this single object to personalize your 3D wedding invitation!
export const INVITATION_CONFIG = {
  tamilTitle: 'திருமண அழைப்பிதழ்',
  subtitle: 'A Royal Celebration of Love',
  subtitleTamil: 'காதலின் அரச கொண்டாட்டம்',
  groomName: 'Karthik',
  brideName: 'Priya',
  groomTamil: 'கார்த்திக்',
  brideTamil: 'பிரியா',
  monogram: 'K & P',
  groomParents: 'Son of Mr. Sundaram & Mrs. Lakshmi',
  groomParentsTamil: 'திரு. சுந்தரம் & திருமதி. லட்சுமி அவர்களின் மகன்',
  brideParents: 'Daughter of Mr. Ramanathan & Mrs. Meenakshi',
  brideParentsTamil: 'திரு. ராமநாதன் & திருமதி. மீனாட்சி அவர்களின் மகள்',
  blessingQuote:
    'With the blessings of the Almighty and our beloved families, we joyfully invite you to share in our happiness as we begin our forever together.',
  blessingQuoteTamil:
    'இறைவனின் அருளாலும், எங்கள் அன்பு குடும்பத்தினரின் ஆசியுடனும், எங்கள் இனிய புதிய வாழ்க்கைப் பயணத்தில் கலந்து கொண்டு வாழ்த்துமாறு அன்புடன் அழைக்கிறோம்.',
  blessingTamil: 'இரு மனங்கள் இணையும் இனிய நன்னாள்',
  weddingDate: 'Sunday, 14 February 2027',
  weddingDateTamil: 'ஞாயிறு, 14 பிப்ரவரி 2027',
  // ISO timestamps (IST +05:30) for live countdown & .ics Calendar export
  weddingDateISO: '2027-02-14T09:00:00+05:30',
  muhurthamEndISO: '2027-02-14T10:30:00+05:30',
  muhurthamTime: '9:00 AM – 10:30 AM',
  receptionDate: 'Sunday, 14 February 2027',
  receptionDateTamil: 'ஞாயிறு, 14 பிப்ரவரி 2027',
  receptionTime: '6:30 PM Onwards',
  venueName: 'Sri Lakshmi Mahal',
  venueNameTamil: 'ஸ்ரீ லட்சுமி மஹால்',
  venueAddress: 'East Coast Road, Thiruvanmiyur, Chennai – 600041',
  venueAddressTamil: 'கிழக்கு கடற்கரை சாலை, திருவான்மியூர், சென்னை – 600041',
  venueNote: 'Valet parking available • Traditional / Festive attire',
  venueNoteTamil: 'வேலட் பார்க்கிங் வசதி உள்ளது • பாரம்பரிய / விழா உடை',
  mapUrl: 'https://maps.google.com/?q=Thiruvanmiyur+Chennai',
  contactPhone: '+91 98765 43210',
  shareUrl: 'https://033gunanidhi.github.io/3d-wedding-invitation/',
  events: [
    {
      name: 'Nalangu & Sangeet',
      tamil: 'நலங்கு & இசை மாலை',
      date: 'Sat, 13 Feb 2027',
      dateTamil: 'சனி, 13 பிப் 2027',
      time: '6:00 PM – 9:30 PM',
      place: 'Lotus Courtyard Lawn',
      placeTamil: 'தாமரை முற்றம் புல்வெளி'
    },
    {
      name: 'Muhurtham',
      tamil: 'முகூர்த்தம்',
      date: 'Sun, 14 Feb 2027',
      dateTamil: 'ஞாயிறு, 14 பிப் 2027',
      time: '9:00 AM – 10:30 AM',
      place: 'Main Sacred Mandapam',
      placeTamil: 'முக்கிய மண்டபம்'
    },
    {
      name: 'Grand Reception',
      tamil: 'வரவேற்பு & விருந்து',
      date: 'Sun, 14 Feb 2027',
      dateTamil: 'ஞாயிறு, 14 பிப் 2027',
      time: '6:30 PM Onwards',
      place: 'Royal Palace Hall',
      placeTamil: 'அரச மாளிகை அரங்கம்'
    }
  ],
  chapters: [
    { id: 'gates', label: 'Royal Gates', labelTamil: 'ராஜ வாயில்', stop: 0.0 },
    { id: 'blessing', label: 'The Blessing', labelTamil: 'வாழ்த்துரை', stop: 0.22 },
    { id: 'muhurtham', label: 'Muhurtham', labelTamil: 'முகூர்த்தம்', stop: 0.44 },
    { id: 'events', label: 'Celebrations', labelTamil: 'நிகழ்வுகள்', stop: 0.65 },
    { id: 'venue', label: 'Venue', labelTamil: 'இடம்', stop: 0.82 },
    { id: 'rsvp', label: 'RSVP', labelTamil: 'வாழ்த்துகள்', stop: 1.0 }
  ],
  initialWishes: [
    {
      id: 'seed-1',
      name: 'Sundaram Family',
      status: 'yes',
      guests: 4,
      message: 'Wishing our dear children a joyful, blessed, and prosperous married life!',
      createdAt: '2026-12-20T10:00:00Z'
    },
    {
      id: 'seed-2',
      name: 'Ananya & Vignesh',
      status: 'yes',
      guests: 2,
      message: 'So excited to celebrate this royal wedding with you both!',
      createdAt: '2026-12-22T15:30:00Z'
    }
  ]
};
