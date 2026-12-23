// Replace the sample content before publishing. Image URLs can also point to files in /public.
export type SalonImage = { src: string; alt: string };
export type SalonConfig = {
  name: string;
  logoText: string;
  logoImage: string;
  tagline: string;
  eyebrow: string;
  theme: {
    background: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    accentLight: string;
    line: string;
    headingFont: string;
    bodyFont: string;
  };
  seo: {
    title: string;
    description: string;
    url: string;
    socialImage: string;
    locale: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    address: string;
    city: string;
    mapUrl: string;
    mapEmbedUrl: string;
    instagram: string;
  };
  hours: { days: string; time: string }[];
  sections: {
    hero: boolean;
    marquee: boolean;
    services: boolean;
    packages: boolean;
    gallery: boolean;
    reviews: boolean;
    booking: boolean;
  };
  navigation: {
    services: string;
    packages: string;
    gallery: string;
    reviews: string;
    visit: string;
    book: string;
  };
  hero: {
    label: string;
    title: string;
    titleAccent: string;
    description: string;
    button: string;
    secondary: string;
    image: SalonImage;
    imageLabel: string;
    imageNote: string;
    scroll: string;
  };
  marquee: string[];
  services: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    categories: {
      name: string;
      items: { name: string; description: string; price: string }[];
    }[];
  };
  packages: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    items: {
      name: string;
      description: string;
      includes: string;
      price: string;
      tag: string;
    }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    images: SalonImage[];
    comparison: {
      before: SalonImage;
      after: SalonImage;
      beforeLabel: string;
      afterLabel: string;
      title: string;
      instruction: string;
    };
    closeLabel: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    sampleLabel: string;
    items: { quote: string; name: string; detail: string }[];
  };
  booking: {
    eyebrow: string;
    title: string;
    description: string;
    service: string;
    date: string;
    time: string;
    name: string;
    servicePlaceholder: string;
    namePlaceholder: string;
    button: string;
    confirmation: string;
    messageIntro: string;
    messageService: string;
    messageDate: string;
    messageTime: string;
    messageName: string;
    locationTitle: string;
    directions: string;
    hoursTitle: string;
    mapTitle: string;
  };
  footer: {
    description: string;
    explore: string;
    contact: string;
    follow: string;
    copyright: string;
    sampleNotice: string;
    call: string;
    whatsapp: string;
    directions: string;
  };
};

export const salon: SalonConfig = {
  name: "Still Beauty Studio",
  logoText: "still.",
  logoImage: "",
  tagline: "A little time for you.",
  eyebrow: "THE BEAUTY STUDIO",
  theme: {
    background: "#fbf9f6",
    surface: "#f1ece8",
    ink: "#302b2a",
    muted: "#766e69",
    accent: "#7d4e4b",
    accentLight: "#e9d8d1",
    line: "#e3dcd6",
    headingFont: "Georgia, 'Times New Roman', serif",
    bodyFont: "Arial, Helvetica, sans-serif",
  },
  seo: {
    title: "Still Beauty Studio | A little time for you",
    description:
      "A sample salon website for thoughtful beauty rituals, hair, skin and self-care.",
    url: "https://example.com",
    socialImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&h=630&q=80",
    locale: "en_IN",
  },
  contact: {
    phone: "+910000000000",
    phoneDisplay: "+91 00000 00000",
    whatsapp: "910000000000",
    email: "hello@example.com",
    address: "123 Sample Street, Your Neighbourhood",
    city: "Your City",
    mapUrl: "https://maps.google.com/?q=Your+City",
    mapEmbedUrl: "",
    instagram: "https://instagram.com/",
  },
  hours: [
    { days: "Monday – Saturday", time: "10:00 am – 7:00 pm" },
    { days: "Sunday", time: "By appointment" },
  ],
  sections: {
    hero: true,
    marquee: true,
    services: true,
    packages: true,
    gallery: true,
    reviews: true,
    booking: true,
  },
  navigation: {
    services: "Services",
    packages: "Packages",
    gallery: "Gallery",
    reviews: "Kind words",
    visit: "Visit us",
    book: "Book an appointment",
  },
  hero: {
    label: "A LITTLE LUXURY, EVERY DAY",
    title: "Come as you are.",
    titleAccent: "Leave feeling lovely.",
    description:
      "A little pause from the everyday. Thoughtful beauty rituals, a warm welcome, and time that’s just for you.",
    button: "Book on WhatsApp",
    secondary: "Explore our services",
    image: {
      src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
      alt: "A calm, light-filled salon interior",
    },
    imageLabel: "BEAUTY, AT YOUR OWN PACE",
    imageNote: "A moment to feel like you.",
    scroll: "SCROLL TO EXPLORE",
  },
  marquee: [
    "A little time for you",
    "Good hair days",
    "Skin loving care",
    "Everyday rituals",
    "Feel-good beauty",
  ],
  services: {
    eyebrow: "THE GOOD STUFF",
    title: "A little care goes a long way.",
    description:
      "Consider this your invitation to slow down, settle in, and let us take care of you.",
    note: "Sample prices · Please replace before publishing",
    categories: [
      {
        name: "Hair",
        items: [
          {
            name: "The Signature Cut",
            description: "A fresh shape, finished just for you.",
            price: "from ₹1,200",
          },
          {
            name: "Wash & Blowout",
            description: "A little bounce for wherever you’re headed.",
            price: "from ₹800",
          },
          {
            name: "Colour & Gloss",
            description: "Dimensional colour with a beautiful shine.",
            price: "from ₹2,500",
          },
          {
            name: "Deep Conditioning",
            description: "A nourishing reset for your hair.",
            price: "from ₹1,500",
          },
        ],
      },
      {
        name: "Skin",
        items: [
          {
            name: "The Glow Facial",
            description: "A gentle pick-me-up for happy skin.",
            price: "from ₹1,800",
          },
          {
            name: "Cleanse & Refresh",
            description: "A fresh start for your skin.",
            price: "from ₹1,200",
          },
        ],
      },
      {
        name: "Nails",
        items: [
          {
            name: "Manicure",
            description: "Thoughtful care, down to the details.",
            price: "from ₹700",
          },
          {
            name: "Pedicure",
            description: "Sit back and put your feet up.",
            price: "from ₹900",
          },
        ],
      },
      {
        name: "Beauty",
        items: [
          {
            name: "Brow Shaping",
            description: "A little definition, naturally you.",
            price: "from ₹300",
          },
          {
            name: "Occasion Makeup",
            description: "A look that feels beautifully like you.",
            price: "from ₹3,000",
          },
        ],
      },
    ],
  },
  packages: {
    eyebrow: "MADE FOR YOUR MOMENT",
    title: "A little more me-time.",
    description:
      "Good things are even better together. Make a little more room for yourself.",
    button: "Enquire on WhatsApp",
    items: [
      {
        name: "The Reset",
        description: "For when you need a moment to yourself.",
        includes: "Signature cut · Deep conditioning · Blowout",
        price: "₹2,500",
        tag: "THE EVERYDAY INDULGENCE",
      },
      {
        name: "The Glow Up",
        description: "A little head-to-toe goodness.",
        includes: "Glow facial · Manicure · Wash & blowout",
        price: "₹3,200",
        tag: "THE FEEL-GOOD FAVOURITE",
      },
      {
        name: "The Special Day",
        description: "For the moments worth dressing up for.",
        includes: "Occasion makeup · Hair styling · Nail polish",
        price: "₹5,000",
        tag: "THE OCCASION EDIT",
      },
    ],
  },
  gallery: {
    eyebrow: "A PEEK INSIDE",
    title: "A space to just be.",
    description: "Come in, take a breath, and make yourself at home.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
        alt: "Salon chairs and mirrors",
      },
      {
        src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80",
        alt: "Hair styling in progress",
      },
      {
        src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=700&q=80",
        alt: "A welcoming salon interior",
      },
    ],
    comparison: {
      before: {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        alt: "Sample portrait before",
      },
      after: {
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
        alt: "Sample portrait after",
      },
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      title: "A little transformation",
      instruction: "Drag to explore · Sample images, not a real result",
    },
    closeLabel: "Close image",
  },
  reviews: {
    eyebrow: "THE SWEETEST WORDS",
    title: "The feeling is mutual.",
    sampleLabel: "Sample testimonials for layout only — not real reviews.",
    items: [
      {
        quote:
          "This is where a sample client testimonial can go. Replace it with a real review, with permission.",
        name: "Sample client",
        detail: "EXAMPLE REVIEW",
      },
      {
        quote:
          "A little space for the kind words your clients share after their visit.",
        name: "Sample client",
        detail: "EXAMPLE REVIEW",
      },
      {
        quote:
          "Your real client stories belong here. No made-up ratings, just genuine love.",
        name: "Sample client",
        detail: "EXAMPLE REVIEW",
      },
    ],
  },
  booking: {
    eyebrow: "COME ON IN",
    title: "Let’s make time for you.",
    description: "Tell us what you have in mind and we’ll take it from there.",
    service: "Service",
    date: "Preferred date",
    time: "Preferred time",
    name: "Your name",
    servicePlaceholder: "Select a service",
    namePlaceholder: "Your name",
    button: "Request on WhatsApp",
    confirmation: "Every booking is confirmed by the salon on WhatsApp.",
    messageIntro: "Hello! I’d like to request an appointment.",
    messageService: "Service",
    messageDate: "Preferred date",
    messageTime: "Preferred time",
    messageName: "Name",
    locationTitle: "Find your way to us",
    directions: "Get directions",
    hoursTitle: "Opening hours",
    mapTitle: "Map showing the salon location",
  },
  footer: {
    description:
      "A little space for beauty, care, and coming back to yourself.",
    explore: "EXPLORE",
    contact: "SAY HELLO",
    follow: "FOLLOW ALONG",
    copyright: "All rights reserved.",
    sampleNotice:
      "Demo template · All business details, prices and testimonials are examples.",
    call: "Call",
    whatsapp: "WhatsApp",
    directions: "Directions",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${salon.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
