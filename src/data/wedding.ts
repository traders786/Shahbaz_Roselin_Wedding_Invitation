export interface WeddingEvent {
  id: string;
  number: string;
  dateShort: string;
  time: string;
  title: string;
  location: string;
  subtitle: string;
  motif: 'quran' | 'haldi' | 'baraat' | 'nikah' | 'return' | 'walima';
  featured?: boolean;
}

export const WEDDING_INFO = {
  monogramLeft: 'S',
  monogramRight: 'R',
  groom: {
    fullName: 'Shahbaz Alam',
    parents: 'S/o Md Saraj Ansari & Sanjeeda Bano',
    city: 'Dhanbad, Jharkhand',
  },
  bride: {
    fullName: 'Kazi Roselin Munsur',
    parents: 'D/o Kazi Munsur Ahmed & Syeda Nasreen Begum',
    city: 'Burdwan, West Bengal',
  },
  datesSummary: '27 — 29 JANUARY 2027',
  celebrationStartISO: '2027-01-26T10:00:00+05:30',
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahEnglish: 'In the name of Allah, the Most Beneficent, the Most Merciful.',
  blessingLines: [
    'With the blessings of Allah (SWT) and our families,',
    'as we begin a lifetime of togetherness,',
    'your presence and duas would mean the world to us.',
  ],
  ayat: {
    text: 'And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.',
    reference: 'Surah Ar-Rum · 30:21',
  },
  closing: {
    heading: 'JazakAllahu Khayran',
    subheading: 'for being a part of our story',
    couple: 'Shahbaz & Roselin',
    families: 'With love and duas, The Ansari & Ahmed families.',
    dates: '27–29 January 2027',
  },
} as const;

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'quran-khani',
    number: '01',
    dateShort: '26 JAN',
    time: '10:00 AM',
    title: 'Quran Khani & Milad-un-Nabi',
    location: 'Dhanbad',
    subtitle: 'A blessed morning of recitation, prayers, and gratitude.',
    motif: 'quran',
  },
  {
    id: 'haldi',
    number: '02',
    dateShort: '26 JAN',
    time: '4:00 PM',
    title: 'Rasm-e-Haldi',
    location: 'Dhanbad',
    subtitle: 'Golden hues, floral garlands, and joyful family blessings.',
    motif: 'haldi',
  },
  {
    id: 'baraat-departure',
    number: '03',
    dateShort: '27 JAN',
    time: '1:30 PM',
    title: 'Departure of Baraat',
    location: 'Dhanbad to Bardhaman',
    subtitle: 'The groom’s procession sets forth with warmth and celebration.',
    motif: 'baraat',
  },
  {
    id: 'nikah',
    number: '04',
    dateShort: '27 JAN',
    time: '8:00 PM',
    title: 'Nikah',
    location: 'Bardhaman, West Bengal',
    subtitle: 'The sacred covenant uniting two hearts and two families.',
    motif: 'nikah',
    featured: true,
  },
  {
    id: 'baraat-return',
    number: '05',
    dateShort: '28 JAN',
    time: '10:00 AM',
    title: 'Return of Baraat',
    location: 'Dhanbad',
    subtitle: 'A warm homecoming welcoming the newlyweds.',
    motif: 'return',
  },
  {
    id: 'walima',
    number: '06',
    dateShort: '29 JAN',
    time: '7:00 PM',
    title: 'Walima',
    location: 'R.B.M Wedding Palace, Dhanbad',
    subtitle: 'An evening banquet of hospitality, joy, and togetherness.',
    motif: 'walima',
    featured: true,
  },
];

export const VENUE_DETAILS = {
  walima: {
    badge: 'WALIMA · MAIN VENUE',
    name: 'R.B.M Wedding Palace',
    date: 'Friday, 29 January 2027',
    time: '7:00 PM Onwards',
    addressLines: ['Bye Pass Road, near City School,', 'Dhanbad, Jharkhand, India.'],
    fullAddress: 'R.B.M Wedding Palace, Bye Pass Road, near City School, Dhanbad, Jharkhand, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=R.B.M%20Wedding%20Palace%2C%20Bye%20Pass%20Road%2C%20Dhanbad',
  },
  nikah: {
    badge: 'NIKAH · BARDHAMAN',
    date: 'Wednesday, 27 January 2027',
    time: '8:00 PM',
    location: 'Bardhaman, West Bengal.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bardhaman%2C%20West%20Bengal',
  },
} as const;
