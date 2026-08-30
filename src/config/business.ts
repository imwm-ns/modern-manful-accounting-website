/**
 * Single source of truth for Manfu Accounting's NAP (name / address / phone) and
 * trust data. Used in the header/footer, contact page, and LocalBusiness JSON-LD.
 *
 * ⚠️ TODO(owner): replace every value marked `TODO` with the real business data.
 * These feed structured data that Google and the Ads reviewer read — placeholders
 * must not ship to production.
 */
export const business = {
  legalName: {
    th: "หม่านฟู๋ การบัญชี", // TODO(owner): confirm exact registered name
    en: "Manfu Accounting Management",
  },
  shortName: "Manfu Accounting",
  foundingYear: 2015, // TODO(owner): confirm

  // Contact
  phone: "+66000000000", // TODO(owner): real phone in E.164
  phoneDisplay: "0X-XXX-XXXX", // TODO(owner)
  email: "contact@example.com", // TODO(owner)
  lineId: "@manfu", // TODO(owner): LINE Official Account id
  lineUrl: "https://line.me/R/ti/p/@manfu", // TODO(owner)
  facebookUrl: "https://www.facebook.com/manfuaccounting",

  // Address (LocalBusiness schema)
  address: {
    streetAddress: {
      th: "TODO เลขที่/ถนน",
      en: "TODO street address",
    },
    addressLocality: {
      th: "บางบ่อ",
      en: "Bang Bo",
    },
    addressRegion: {
      th: "สมุทรปราการ",
      en: "Samut Prakan",
    },
    postalCode: "10560", // TODO(owner): confirm
    addressCountry: "TH",
  },
  geo: {
    // TODO(owner): exact coordinates of the office (Google Maps → right-click → copy)
    latitude: 13.5991,
    longitude: 100.8267,
  },
  // https://schema.org/openingHoursSpecification style, 24h
  openingHours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "09:00", closes: "18:00" },
  ],
  priceRange: "฿฿",

  // Trust signals (shown in hero / about)
  accountantRegistrationNo: "TODO เลขทะเบียนผู้ทำบัญชี", // TODO(owner)
  clientsServed: 200, // TODO(owner): approximate
  serviceAreas: {
    th: ["สมุทรปราการ", "กรุงเทพฯ", "ทั่วประเทศ (ออนไลน์)"],
    en: ["Samut Prakan", "Bangkok", "Nationwide (online)"],
  },
} as const;
