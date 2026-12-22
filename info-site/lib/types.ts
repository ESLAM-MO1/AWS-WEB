export type ServiceItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
};

export type Course = {
  id: string;
  title: string;
  level: string;
  duration: string;
  description: string;
  price: number;
};

export type Package = {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  featured: boolean;
};

export type Section = {
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  items: ServiceItem[];
  courses: Course[];
  packages: Package[];
};

export type BankAccount = {
  id: string;
  bankName: string;
  accountName: string;
  iban: string;
  color: string;
};

export type CardInfo = {
  holder: string;
  number: string;
  expiry: string;
};

export type PaymentMethod = {
  id: string;
  name: string;
  description: string;
};

export type Payments = {
  accountName: string;
  banks: BankAccount[];
  card: CardInfo;
  methods: PaymentMethod[];
  note: string;
};

export type Settings = {
  telegram: string;
  whatsapp: string;
  email: string;
  phone: string;
  address: string;
  currencySymbol: string;
};

export type SiteData = {
  settings: Settings;
  sections: Section[];
  payments: Payments;
};

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
};
