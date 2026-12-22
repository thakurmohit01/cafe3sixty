export const BRAND = {
  name: 'Cafe 360',
  displayName: 'Cafe 3 SIXTY',
  tagline: 'Your little escape in the heart of Bir Billing.',
  locationShort: 'Bir Billing · Himachal Pradesh',
  landmark: 'Near Bir Billing Paragliding Landing Site',
  addressLine: 'Near Paragliding Landing Site, Bir Colony Road, Suja, Bir, Himachal Pradesh 176077',
  hours: 'Daily · 9:00 AM – 10:00 PM',
  phoneDisplay: '+91 97362 51753',
  phoneHref: 'tel:+919736251753',
  instagramHandle: '@cafe_3sixty',
  instagramUrl: 'https://www.instagram.com/cafe_3sixty/',
  websiteUrl: 'https://cafe3sixty.in/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cafe+3+Sixty+Bir+Billing+Himachal+Pradesh',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Cafe+3+Sixty+Bir+Billing+Himachal+Pradesh&output=embed',
  logo: '/images/cafe360-logo.png',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'BIR BILLING · HIMACHAL PRADESH',
  headlineLines: ['GOOD FOOD.', 'GREAT VIEWS.', 'UNFORGETTABLE MOMENTS.'],
  subtitle: 'Your little escape in the heart of Bir Billing.',
  primaryCta: { label: 'Explore Menu', href: '#menu' },
  secondaryCta: { label: 'Discover Our Location', href: '#location' },
  image: '/images/mountain-sunset.jpg',
  imageAlt: 'High-altitude Himalayan mountain ridge at golden dusk above a sea of clouds, inspired by Bir Billing',
};

export const ABOUT_CONTENT = {
  eyebrow: '01 / THE SANCTUARY',
  headlineLines: ['NOT JUST A CAFE.', 'A PLACE TO EXPERIENCE BIR.'],
  lead: 'Positioned steps from the Bir Billing Paragliding Landing Site, Cafe 360 is a multi-level mountain refuge where unhurried mornings meet golden Himalayan dusk.',
  body: 'Whether you have just touched down from a flight over the Dhauladhar ridge or wandered in for freshly brewed coffee and warm comfort food, every table opens onto the valley sky. Crafted for travellers, pilots, and slow afternoons.',
  highlights: [
    { label: 'Setting', value: 'Multi-level valley views' },
    { label: 'Landmark', value: 'Paragliding Landing Site' },
    { label: 'Open Daily', value: '9:00 AM — 10:00 PM' },
  ],
  primaryImage: '/images/cafe-experience.jpg',
  primaryImageAlt: 'Warm sunlit cafe interior with wooden tables and natural ambience (illustrative lifestyle photography)',
  secondaryImage: '/images/paragliding-bir.jpg',
  secondaryImageAlt: 'Paraglider soaring over the forested mountain slopes of Bir Billing, Himachal Pradesh',
};

export const EXPERIENCE_ITEMS = [
  {
    id: 'coffee-conversations',
    index: '01',
    title: 'Coffee & Conversations',
    caption: 'Slow pours, steaming mugs, and long unhurried stories shared across mountain mornings.',
    image: '/images/coffee-photography.jpg',
    imageAlt: 'Freshly poured latte art in a ceramic cup (illustrative lifestyle photography)',
    layout: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'mountain-views',
    index: '02',
    title: 'Mountain Views',
    caption: 'Open-sky horizons over Kangra Valley as the evening light washes across the Dhauladhar range.',
    image: '/images/hero-mountains.jpg',
    imageAlt: 'Panoramic view of the mountains and valley from Bir Billing, Himachal Pradesh',
    layout: 'lg:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'food-flavours',
    index: '03',
    title: 'Food & Flavours',
    caption: 'Hearty mountain comfort — from creamy pastas and grilled sandwiches to crisp morning parathas.',
    image: '/images/food-gallery.jpg',
    imageAlt: 'Editorial cafe brunch table spread with fresh plates (illustrative lifestyle photography)',
    layout: 'lg:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'adventure-exploration',
    index: '04',
    title: 'Adventure & Exploration',
    caption: 'Front-row seats to India’s paragliding capital, where gliders drift down against the sunset.',
    image: '/images/bir-landing-site.jpg',
    imageAlt: 'Paragliding over the valley and terrain of Bir, Himachal Pradesh',
    layout: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
];

export const MENU_NOTE =
  'Curated from verified Cafe 360 favourites. Seasonal pricing is maintained in-house — view our full printed & QR menu at the counter (typical spend ₹200–₹400 per person).';

export const MENU_CATEGORIES = [
  {
    id: 'coffee',
    label: 'Coffee',
    subtitle: 'Freshly pulled espresso & handcrafted mountain pours',
    image: '/images/coffee-table.jpg',
    imageAlt: 'Freshly brewed specialty coffee cups served on a wooden cafe table (illustrative lifestyle photography)',
    items: [
      {
        name: 'Specialty Brewed Coffee',
        description: 'Freshly prepared café coffees crafted to start crisp Bir mornings.',
        tag: 'House Favourite',
      },
      {
        name: 'Classic Cappuccino & Latte',
        description: 'Rich espresso balanced with velvety steamed milk.',
        tag: 'Served Hot',
      },
      {
        name: 'Black Coffee / Americano',
        description: 'Clean, full-bodied pour for unhurried mountain sessions.',
        tag: 'Classic',
      },
    ],
  },
  {
    id: 'hot-beverages',
    label: 'Hot Beverages',
    subtitle: 'Warming cups for chilly Himalayan evenings',
    image: '/images/hot-chocolate.jpg',
    imageAlt: 'Rich warming cup of hot chocolate (illustrative lifestyle photography)',
    items: [
      {
        name: 'Signature Hot Chocolate',
        description: 'A visitor favourite — thick, comforting cocoa made for cool valley winds.',
        tag: 'Most Loved',
      },
      {
        name: 'Ginger Lemon Honey Tea',
        description: 'Soothing Himalayan infusion of fresh ginger, citrus, and golden honey.',
        tag: 'Mountain Classic',
      },
      {
        name: 'Hibiscus & Herbal Teas',
        description: 'Aromatic botanical infusions brewed fresh to order.',
        tag: 'Specialty Tea',
      },
    ],
  },
  {
    id: 'cold-beverages',
    label: 'Cold Beverages',
    subtitle: 'Chilled pours after a sunlit afternoon at the landing site',
    image: '/images/cold-coffee.jpg',
    imageAlt: 'Chilled iced coffee poured over ice in a clear glass (illustrative lifestyle photography)',
    items: [
      {
        name: 'Cafe 360 Cold Coffee',
        description: 'Creamy, chilled signature blend topped for warm Bir afternoons.',
        tag: 'Signature',
      },
      {
        name: 'Thick Shakes',
        description: 'Rich café-style milkshakes blended fresh.',
        tag: 'Chilled',
      },
      {
        name: 'Fresh Juices & Smoothies',
        description: 'Refreshing seasonal fruit blends and light coolers.',
        tag: 'Fresh',
      },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    subtitle: 'Comforting plates & hearty mountain meals',
    image: '/images/food-pasta.jpg',
    imageAlt: 'Artisanal pasta dish served fresh (illustrative lifestyle photography)',
    items: [
      {
        name: 'Creamy White & Red Sauce Pasta',
        description: 'Slow-simmered sauces tossed with herbs and warm comfort flavours.',
        tag: 'Guest Favourite',
      },
      {
        name: 'Paneer Paratha & Mountain Breakfasts',
        description: 'Wholesome, crisp griddle parathas and hearty morning plates.',
        tag: 'All-Day Comfort',
      },
      {
        name: 'Fresh Salads & Comfort Bowls',
        description: 'Light wholesome salads alongside regional North Indian comfort dishes.',
        tag: 'Kitchen Special',
      },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    subtitle: 'Crisp bites made to share over sunset views',
    image: '/images/food-sandwich.jpg',
    imageAlt: 'Freshly toasted grilled sandwich on a wooden board (illustrative lifestyle photography)',
    items: [
      {
        name: 'Grilled Veg, Paneer & Chicken Sandwiches',
        description: 'Golden toasted sandwiches stacked with fresh fillings.',
        tag: 'Popular',
      },
      {
        name: 'Himalayan Momos',
        description: 'Steamed mountain dumplings served hot with house chutney.',
        tag: 'Local Staple',
      },
      {
        name: 'Cafe Burgers, Wraps & Loaded Nachos',
        description: 'Crisp fries, loaded nachos, wraps, and burgers made for sharing.',
        tag: 'Shareable',
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    src: '/images/hero-mountains.jpg',
    alt: 'Panoramic landscape of the mountains and valley at Bir Billing, Himachal Pradesh',
    caption: 'Bir Billing Valley · Dhauladhar Panorama',
    category: 'Bir Billing',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g-2',
    src: '/images/coffee-photography.jpg',
    alt: 'Barista pouring latte art into a coffee cup (illustrative lifestyle photography)',
    caption: 'Morning Rituals · Specialty Pour',
    category: 'Coffee',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3] md:aspect-[4/4.3]',
  },
  {
    id: 'g-3',
    src: '/images/paragliding-bir.jpg',
    alt: 'Paraglider drifting above the ridges of Bir Billing',
    caption: 'Above the Ridge · Paragliding in Bir',
    category: 'Adventure',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g-4',
    src: '/images/cafe-conversations.jpg',
    alt: 'Warm coffee shop atmosphere and seating (illustrative lifestyle photography)',
    caption: 'Unhurried Hours · Cafe Atmosphere',
    category: 'Lifestyle',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g-5',
    src: '/images/mountain-adventure.jpg',
    alt: 'Paragliding pilots preparing against the Himalayan valley backdrop at Bir Billing',
    caption: 'Flight Line · Bir Billing Takeoff & Valley',
    category: 'Bir Billing',
    span: 'md:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g-6',
    src: '/images/food-pasta.jpg',
    alt: 'Freshly plated pasta comfort dish (illustrative lifestyle photography)',
    caption: 'Kitchen Table · Warm Mountain Plates',
    category: 'Food',
    span: 'md:col-span-6',
    aspect: 'aspect-[16/10]',
  },
];

export const LOCATION_CONTENT = {
  eyebrow: '05 / THE DESTINATION',
  headlineLines: ['RIGHT WHERE THE', 'ADVENTURE BEGINS.'],
  description:
    'Set along Bir Colony Road right near the iconic Bir Billing Paragliding Landing Site, Cafe 360 is the natural gathering point before takeoff and the first warm table after touchdown.',
  image: '/images/mountain-adventure.jpg',
  imageAlt: 'Paragliding pilots overlooking the mountain valley at Bir Billing, Himachal Pradesh',
  details: [
    { label: 'Landmark', value: 'Near Bir Billing Paragliding Landing Site' },
    { label: 'Location', value: 'Bir Colony Road, Suja, Bir, Himachal Pradesh 176077' },
    { label: 'Hours', value: 'Monday – Sunday · 9:00 AM to 10:00 PM' },
  ],
};
