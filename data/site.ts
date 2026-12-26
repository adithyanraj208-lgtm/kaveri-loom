// Centralized Brand & Store Configuration
// Update the placeholder values below with your own boutique details before launch.

export const SITE = {
  brandName: "Kaveri Loom",
  brandMonogram: "KL",
  tagline: "Woven with grace, tailored for today.",
  description:
    "A South Indian women's fashion boutique offering handcrafted half sarees, anarkalis, 3-piece kurti sets, skirt & top ensembles, dresses, loungewear, maternity, and kids' festive wear.",
  domain: "https://kaveriloom.example.com",

  // Replace with your WhatsApp business number (country code + number, digits only)
  whatsappNumber: "919840000000",
  whatsappDisplay: "+91 98400 00000",

  // Social links
  instagramUrl: "https://instagram.com/kaveriloom.example",
  instagramHandle: "@kaveriloom.example",
  email: "care@kaveriloom.example",

  // Store address & contact details (placeholder — edit before launch)
  store: {
    name: "Kaveri Loom Flagship Boutique",
    addressLine1: "No. 42, First Main Road, Mylapore",
    addressLine2: "Chennai, Tamil Nadu 600004",
    fullAddress: "No. 42, First Main Road, Mylapore, Chennai, Tamil Nadu 600004",
    phone: "+91 98400 00000",
    hours: "Mon – Sun: 10:30 AM – 8:30 PM IST",
    mapUrl: "https://maps.google.com/?q=Mylapore+Chennai+Tamil+Nadu+600004",
    note: "Sample showroom address — update in /data/site.ts before launch.",
  },

  // Rotating announcement bar messages
  announcements: [
    "Complimentary shipping across India on orders above ₹1,999",
    "Same-day dispatch on Immediate Dispatch styles ordered before 3 PM IST",
    "Made-to-Order pieces tailored with care in 5–7 business days",
    "Buy 1 Get 1 edit now live in sizes 2XS to 4XL",
  ],

  // Short brand mission (Homepage section 9)
  mission: {
    eyebrow: "Our Heritage",
    heading: "Thoughtfully tailored for every season of womanhood.",
    body: "Born out of a love for breathable natural fabrics and timeless South Indian silhouettes, Kaveri Loom crafts small-batch clothing that honours tradition while moving effortlessly with modern life. From heirloom half sarees to everyday cotton loungewear, every stitch is guided by comfort, fit inclusivity from 2XS to 4XL, and enduring quality.",
  },

  // Sizes used across filters and Buy 1 Get 1 strip
  sizes: ["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"] as const,

  // Kids age sizes
  kidsSizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y"] as const,

  // Customer reviews carousel (clearly marked sample placeholders)
  reviews: [
    {
      id: "rev-1",
      name: "Meenakshi R.",
      location: "Coimbatore",
      rating: 5,
      product: "Silk Half Saree",
      text: "The drape feels weightless and the zari border catches warm light beautifully. Received many compliments at our family function.",
      isSample: true,
    },
    {
      id: "rev-2",
      name: "Ananya K.",
      location: "Bengaluru",
      rating: 5,
      product: "Chanderi Anarkali",
      text: "True-to-size tailoring and soft cotton lining throughout. The maroon shade looks even richer in person than in photos.",
      isSample: true,
    },
    {
      id: "rev-3",
      name: "Divya S.",
      location: "Chennai",
      rating: 5,
      product: "3-Piece Kurti Set",
      text: "Ordered an Immediate Dispatch set in the morning and it arrived the very next afternoon. Neat stitching and thoughtful packaging.",
      isSample: true,
    },
    {
      id: "rev-4",
      name: "Priya N.",
      location: "Hyderabad",
      rating: 5,
      product: "Cotton Maternity Dress",
      text: "Finally found festive maternity wear that feels breathable and graceful. Plenty of room around the waist without looking boxy.",
      isSample: true,
    },
    {
      id: "rev-5",
      name: "Kavitha M.",
      location: "Kochi",
      rating: 5,
      product: "Kids Festive Lehenga",
      text: "My daughter wore it comfortably for four hours straight. No itchy seams and the colours stayed vibrant after a gentle hand wash.",
      isSample: true,
    },
  ],

  // Size chart data (in inches)
  sizeChart: [
    { size: "2XS", bust: "30", waist: "24", hip: "34", lengthNote: "Standard 44–46" },
    { size: "XS", bust: "32", waist: "26", hip: "36", lengthNote: "Standard 44–46" },
    { size: "S", bust: "34", waist: "28", hip: "38", lengthNote: "Standard 45–47" },
    { size: "M", bust: "36", waist: "30", hip: "40", lengthNote: "Standard 45–47" },
    { size: "L", bust: "38", waist: "32", hip: "42", lengthNote: "Standard 46–48" },
    { size: "XL", bust: "40", waist: "34", hip: "44", lengthNote: "Standard 46–48" },
    { size: "2XL", bust: "42", waist: "36", hip: "46", lengthNote: "Standard 46–48" },
    { size: "3XL", bust: "44", waist: "38", hip: "48", lengthNote: "Standard 47–49" },
    { size: "4XL", bust: "46", waist: "40", hip: "50", lengthNote: "Standard 47–49" },
  ],
} as const;

export type CategorySlug =
  | "skirt-and-top"
  | "anarkali"
  | "dresses"
  | "half-saree"
  | "kurti-set"
  | "lounge"
  | "maternity"
  | "kids";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "skirt-and-top",
    name: "Skirt & Top",
    shortName: "Skirt & Top",
    description: "Twirl-worthy pleated skirts paired with structured blouses for festive evenings and intimate gatherings.",
    image: "/products/cat-skirt-and-top.webp",
    imageAlt: "Woman wearing an embroidered festive Indian skirt and top ensemble",
  },
  {
    slug: "anarkali",
    name: "Anarkali",
    shortName: "Anarkali",
    description: "Graceful floor-length and flared anarkalis finished with delicate threadwork and breathable linings.",
    image: "/products/cat-anarkali.webp",
    imageAlt: "Woman wearing a flowing South Asian anarkali dress outdoors",
  },
  {
    slug: "dresses",
    name: "Dresses",
    shortName: "Dresses",
    description: "Effortless cotton, linen, and ethnic maxi dresses crafted for warm South Indian afternoons.",
    image: "/products/cat-dresses.webp",
    imageAlt: "Woman wearing a soft summer cotton and linen dress",
  },
  {
    slug: "half-saree",
    name: "Half Saree",
    shortName: "Half Saree",
    description: "Heritage silk-blend half sarees and pavadai davani sets woven with classic temple and zari borders.",
    image: "/products/cat-half-saree.webp",
    imageAlt: "Indian woman draped in a traditional silk saree with gold borders",
  },
  {
    slug: "kurti-set",
    name: "3-Piece Kurti Set",
    shortName: "3-Piece Kurti Set",
    description: "Coordinated kurta, bottom, and dupatta ensembles suited for workdays, pujas, and family celebrations.",
    image: "/products/cat-kurti-set.webp",
    imageAlt: "Indian woman wearing an embroidered kurti and dupatta set",
  },
  {
    slug: "lounge",
    name: "Lounge",
    shortName: "Lounge",
    description: "Relaxed cotton co-ords and breathable homewear designed for unhurried mornings and restful evenings.",
    image: "/products/cat-lounge.webp",
    imageAlt: "Woman relaxing indoors wearing soft cotton loungewear",
  },
  {
    slug: "maternity",
    name: "Maternity",
    shortName: "Maternity",
    description: "Nursing-friendly and bump-accommodating silhouettes in gentle cottons with timeless festive charm.",
    image: "/products/cat-maternity.webp",
    imageAlt: "Expectant mother wearing a flowing traditional maternity dress",
  },
  {
    slug: "kids",
    name: "Kids",
    shortName: "Kids",
    description: "Soft-lined pattu pavadai sets, lehengas, and festive frocks tailored for little ones to move freely.",
    image: "/products/cat-kids.webp",
    imageAlt: "Young Indian girl smiling in a traditional festive lehenga dress",
  },
];

export const POLICY_DRAFT_LABEL = "Draft - edit before launch";

export const POLICIES = {
  shipping: {
    title: "Shipping Policy",
    updated: "Last updated: Draft Template",
    sections: [
      {
        heading: "Processing & Dispatch Timelines",
        body: "Immediate Dispatch styles ship within 1 business day when ordered before 3:00 PM IST. Made to Order styles are tailored individually and typically dispatch within 5–7 business days. You will receive tracking details on WhatsApp once your parcel leaves our Chennai studio.",
      },
      {
        heading: "Shipping Charges",
        body: "We offer complimentary standard shipping across India on orders of ₹1,999 and above. Orders below ₹1,999 carry a flat shipping charge of ₹99. Express delivery availability varies by pincode.",
      },
      {
        heading: "Estimated Delivery",
        body: "Metro cities across South India generally receive parcels within 2–4 business days after dispatch. Rest of India deliveries typically take 4–7 business days. Remote pincodes may require an additional 2 days.",
      },
      {
        heading: "Address Accuracy & Delivery Attempts",
        body: "Please verify your phone number, complete street address, and 6-digit pincode during WhatsApp checkout. Courier partners make up to 3 delivery attempts before returning an undelivered parcel to our studio.",
      },
    ],
  },
  returns: {
    title: "Returns & Exchanges Policy",
    updated: "Last updated: Draft Template",
    sections: [
      {
        heading: "Exchange Eligibility",
        body: "Immediate Dispatch styles are eligible for size exchange or store credit within 7 days of delivery, provided the garment is unworn, unwashed, and returned with original tags intact.",
      },
      {
        heading: "Made to Order & Custom Pieces",
        body: "Because Made to Order garments are cut and stitched specifically for your order, they are non-refundable. We gladly assist with size alterations or exchanges for manufacturing defects reported within 48 hours of delivery.",
      },
      {
        heading: "Unboxing Verification",
        body: "To help us resolve transit damage or missing-item claims swiftly, please share a short unboxing video on our WhatsApp support line within 48 hours of receiving your parcel.",
      },
      {
        heading: "Refunds & Store Credit",
        body: "Approved refunds or store credits are processed within 5–7 business days after the returned garment passes our quality inspection. Original shipping fees are non-refundable.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: Draft Template",
    sections: [
      {
        heading: "Information We Collect",
        body: "This storefront does not maintain user accounts, databases, or online payment gateways. Your shopping bag and wishlist are stored solely in your own browser using localStorage.",
      },
      {
        heading: "WhatsApp Checkout Details",
        body: "When you choose to place an order on WhatsApp, your name, phone number, delivery address, and pincode are formatted into a message sent directly from your device to our official WhatsApp number for order fulfilment.",
      },
      {
        heading: "Cookies & Local Storage",
        body: "We use browser localStorage strictly for core shopping features (cart items and saved wishlist items). Clearing your browser storage removes this data immediately.",
      },
      {
        heading: "Contact & Data Removal",
        body: "To request deletion of order messages or address details previously shared with us on WhatsApp, please message our boutique care line or email us using the contact details in the footer.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "Last updated: Draft Template",
    sections: [
      {
        heading: "Order Confirmation",
        body: "Submitting a WhatsApp order message sends an order request to our studio. Orders are confirmed once stock availability, sizing details, and payment instructions are verified over WhatsApp.",
      },
      {
        heading: "Pricing & Availability",
        body: "All prices are listed in Indian Rupees (₹) inclusive of applicable taxes unless stated otherwise. Promotional pricing, Buy 1 Get 1 offers, and stock statuses may change without prior notice.",
      },
      {
        heading: "Colour & Handcrafted Variations",
        body: "Minor variations in weave, border motif, embroidery placement, and dye tone are natural hallmarks of handcrafted textiles and may differ slightly under studio lighting or screen calibration.",
      },
      {
        heading: "Intellectual Property & Acceptable Use",
        body: "All original product descriptions, brand assets, and layout elements belong to the store owner listed in /data/site.ts. Unauthorized copying or commercial reuse is prohibited.",
      },
    ],
  },
} as const;
