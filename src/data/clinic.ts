// All facts come from veon/client.json (ids in comments). Nothing here is invented.
//   — non-breaking space between a number and its unit.
const nb = " ";

export const clinic = {
  name: "Prytula Dental Studio", // company.name
  since: 2018, // C-B001
  doctorsCount: 9, // C-B004
  directionsCount: 8, // C-B005
  phone: { label: `+38${nb}097${nb}000${nb}80${nb}15`, href: "tel:+380970008015" }, // C-B003
  email: { label: "prytulalviv@gmail.com", href: "mailto:prytulalviv@gmail.com" }, // C-B003
  address: {
    street: `вул.${nb}Виговського,${nb}5Б`, // C-B002
    city: "Львів",
    district: "Залізничний район",
    map: "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Prytula Dental Studio, вул. Виговського, 5Б, Львів"),
  },
  // C-B002: Пн–Пт 9:00–21:00, Сб 9:00–15:00, Нд вихідний
  hours: [
    { label: "Пн–Пт", days: [1, 2, 3, 4, 5], time: `9:00–21:00` },
    { label: "Субота", days: [6], time: `9:00–15:00` },
    { label: "Неділя", days: [0], time: "вихідний" },
  ],
} as const;

// company.contacts.messengers, socials[] (confirmed)
export const channels = {
  viber: { label: "Viber", href: "viber://chat?number=+380970008015" },
  telegram: { label: "Telegram", href: "https://t.me/prytulalviv" },
  whatsapp: { label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=+380970008015" },
  messenger: { label: "Messenger", href: "https://m.me/PrytulaDentalStudio" },
  instagram: { label: "Instagram", href: "https://instagram.com/prytula.lviv.ua" },
  facebook: { label: "Facebook", href: "https://www.facebook.com/PrytulaDentalStudio" },
} as const;

// C-B006, company.products_services[0]
export const implants = [
  { system: "Straumann", country: "Швейцарія", price: 700 },
  { system: "Alpha Dent", country: "Німеччина", price: 450 },
  { system: "Osstem", country: "Південна Корея", price: 400 },
];

// C-B007, company.products_services[2] — усі самолігуючі
export const braces = [
  { name: "Металева GC", price: 1000 },
  { name: "Родій-міні", price: 1200 },
  { name: "Металева Pitts21", price: 1200 },
  { name: "Керамічна", price: 1500 },
];

// company.products_services[6] — прайс-лист у гривнях
export const priceList = [
  { item: "Консультація з планом лікування і кошторисом", price: `1${nb}000` },
  { item: "Професійна гігієна", price: `1${nb}700–2${nb}100` },
  { item: "Пломба", price: `1${nb}700–2${nb}000` },
  { item: "Реставрація", price: `2${nb}000–3${nb}000` },
  { item: "Лікування каналів під мікроскопом, «все включено»", price: `3${nb}000–6${nb}200`, unit: "за зуб" },
  { item: "Коронка", price: `від${nb}5${nb}000` },
  { item: "Видалення", price: `від${nb}800` },
  { item: "Ургентна допомога", price: `1${nb}000` },
  { item: "Дитяча професійна гігієна", price: `1${nb}200` },
];

// C-B004 (прізвища), C-B017 (ім'я Юлії); фото — з головної клініки
// повні імена: client.json facts C-001 (https://prytula.lviv.ua/)
export const founder = { name: "Любов Притула", role: "засновниця клініки" };
export const doctors = [
  { name: "Андрій Слобода", photo: "dr-sloboda" },
  { name: "Тетяна Флешар", photo: "dr-fleshar" },
  { name: "Тарас Царик", photo: "dr-tsaryk" },
  { name: "Дарина Заліско", photo: "dr-zalisko" },
  { name: "Степан Бойчук", photo: "dr-boichuk" },
  { name: "Юлія Лазаревич-Крушельницька", photo: "dr-lazarevych" },
  { name: "Семен Геник", photo: "dr-henyk", note: "тимчасово не приймає — захищає Україну" },
  { name: "Ростислав Саврук", photo: "dr-savruk" },
];

export const fmt = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, nb);

// Anchors of the homepage (concept.md §8.6)
export const nav = [
  { href: "#implantatsiia", label: "Імплантація" },
  { href: "#ortodontiia", label: "Ортодонтія" },
  { href: "#tsiny", label: "Ціни" },
  { href: "#likari", label: "Лікарі" },
  { href: "#kontakty", label: "Контакти" },
];
