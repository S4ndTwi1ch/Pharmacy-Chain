export interface Store {
  id: number;
  name: string;
  short: string;
  tag: string;
  address: string;
  mapUrl: string;
  isMain: boolean;
  whatsapp: string;
  phone: string;
  landline: string | null;
}

export const stores: Store[] = [
  {
    id: 1,
    name: "Supervalue Pharmacy — Vikas Nagar",
    short: "Vikas Nagar",
    tag: "Main Branch",
    address: "Shop No 2/2A LGF, Sector 2, Vikas Nagar, Lucknow, UP 226021",
    mapUrl: "https://maps.app.goo.gl/vqhtumg4V3vXpR8u7",
    isMain: true,
    whatsapp: "918726085555",
    phone: "+91 87260 85555",
    landline: "0522-4044944",
  },
  {
    id: 2,
    name: "Supervalue Pharmacy — Indira Nagar",
    short: "Indira Nagar",
    tag: "Indira Nagar",
    address: "Indira Nagar, Lucknow, UP",
    mapUrl: "https://www.google.com/maps/search/Supervalue+Pharmacy+Indira+Nagar+Lucknow",
    isMain: false,
    whatsapp: "918726315559",
    phone: "+91 87263 15559",
    landline: "0522-4107799",
  },
  {
    id: 3,
    name: "Supervalue Pharmacy — Gomti Nagar",
    short: "Gomti Nagar",
    tag: "Vivek Khand",
    address: "3/22, near Brijwasi Bakery, Vivek Khand 3, Gomti Nagar, Lucknow, UP 226010",
    mapUrl: "https://maps.app.goo.gl/sHnNpWYpiNtC3qhZ6",
    isMain: false,
    whatsapp: "917084795555",
    phone: "+91 70847 95555",
    landline: "0522-4235800",
  },
  {
    id: 4,
    name: "Supervalue Pharmacy — Narhi, Hazratganj",
    short: "Narhi, Hazratganj",
    tag: "Central Lucknow",
    address: "41/14 Business Centre, Narhi, Hazratganj, Lucknow, UP 226001",
    mapUrl: "https://maps.app.goo.gl/d7NxnaFpXAA6syT57",
    isMain: false,
    whatsapp: "918601905555",
    phone: "+91 86019 05555",
    landline: "0522-4334079",
  },
  {
    id: 5,
    name: "Supervalue Pharmacy — Gokhale Marg",
    short: "Gokhale Marg",
    tag: "Central Lucknow",
    address: "6 Way Road, Wazir Hasan Road, Gokhale Marg, Lucknow, UP 226001",
    mapUrl: "https://maps.app.goo.gl/3jAC8rWkUmJ42Gc87",
    isMain: false,
    whatsapp: "918601975555",
    phone: "+91 86019 75555",
    landline: "0522-3587598",
  },
  {
    id: 6,
    name: "Supervalue Pharmacy — Indira Nagar (A Block)",
    short: "Indira Nagar — A Block",
    tag: "A Block",
    address: "A Block, Indira Nagar, Lucknow, UP",
    mapUrl: "https://www.google.com/maps/search/Supervalue+Pharmacy+Indira+Nagar+A+Block+Lucknow",
    isMain: false,
    whatsapp: "918765592555",
    phone: "+91 87655 92555",
    landline: "0522-4050695",
  },
  {
    id: 7,
    name: "Supervalue Pharmacy — Mahanagar",
    short: "Mahanagar",
    tag: "Nishat Ganj",
    address: "Near Wineless Chauraha, Gole Market, Mahanagar, Lucknow, UP 226006",
    mapUrl: "https://maps.app.goo.gl/mJ5PuaAnLuAkm6rB6",
    isMain: false,
    whatsapp: "918765591555",
    phone: "+91 87655 91555",
    landline: null,
  },
];
