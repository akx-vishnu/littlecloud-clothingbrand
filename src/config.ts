// ─── Site ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  currencySymbol: string;
}

export const siteConfig: SiteConfig = {
  title: "LittleCloud Baby Wear | Premium Baby Clothing Manufacturer",
  description: "Specialized manufacturer of premium baby clothes for ages 1-3 years. Organic cotton, skin-safe dyes, export quality. Bulk orders, private label & distributor inquiries welcome.",
  language: "en",
  currencySymbol: "₹",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface MenuLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  menuLinks: MenuLink[];
  socialLinks: SocialLink[];
  searchPlaceholder: string;
  cartEmptyText: string;
  cartCheckoutText: string;
  continueShoppingText: string;
  menuBackgroundImage: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "LittleCloud",
  menuLinks: [
    { label: "Home", href: "#hero" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Manufacturing", href: "#manufacturing" },
    { label: "Blog", href: "#blog" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "#" },
    { icon: "Facebook", label: "Facebook", href: "#" },
    { icon: "Twitter", label: "Twitter", href: "#" },
  ],
  searchPlaceholder: "Search baby clothes...",
  cartEmptyText: "Your cart is empty",
  cartCheckoutText: "Request Quote",
  continueShoppingText: "Continue Shopping",
  menuBackgroundImage: "/images/hero-bg.jpg",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  tagline: string;
  title: string;
  ctaPrimaryText: string;
  ctaPrimaryTarget: string;
  ctaSecondaryText: string;
  ctaSecondaryTarget: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  tagline: "Premium Baby Clothing Manufacturer",
  title: "Soft & Safe\nFor Your Little Ones",
  ctaPrimaryText: "Explore Our Collection",
  ctaPrimaryTarget: "#products",
  ctaSecondaryText: "Get Bulk Quote",
  ctaSecondaryTarget: "#contact",
  backgroundImage: "/images/hero-bg.jpg",
};

// ─── SubHero ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SubHeroConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  linkText: string;
  linkTarget: string;
  image1: string;
  image2: string;
  stats: Stat[];
}

export const subHeroConfig: SubHeroConfig = {
  tag: "Our Story",
  heading: "Crafting Comfort for Babies Worldwide",
  bodyParagraphs: [
    "LittleCloud Baby Wear specializes in manufacturing premium quality baby clothing for ages 1-3 years. With over 15 years of experience, we've perfected the art of creating soft, safe, and comfortable garments that parents trust and babies love.",
    "Our state-of-the-art manufacturing facility combines traditional craftsmanship with modern technology, ensuring every piece meets the highest standards of quality and safety. From organic cotton sourcing to skin-safe dyes, we prioritize your baby's wellbeing at every step.",
  ],
  linkText: "Discover Our Story",
  linkTarget: "#about",
  image1: "/images/manufacturing.jpg",
  image2: "/images/happy-baby.jpg",
  stats: [
    { value: 500, suffix: "+", label: "Happy Clients" },
    { value: 2, suffix: "M+", label: "Pieces Produced" },
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 50, suffix: "+", label: "Countries Exported" },
  ],
};

// ─── Video Section ───────────────────────────────────────────────────────────

export interface VideoSectionConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  ctaText: string;
  ctaTarget: string;
  backgroundImage: string;
}

export const videoSectionConfig: VideoSectionConfig = {
  tag: "Manufacturing Excellence",
  heading: "From Fiber to Fashion",
  bodyParagraphs: [
    "Our manufacturing process is designed with your baby's comfort and safety in mind. We start with 100% organic cotton, carefully sourced from certified sustainable farms. Each garment undergoes rigorous quality checks at every stage of production.",
    "Our facility features cutting-edge sewing technology operated by skilled artisans who understand the delicate nature of baby clothing. We use only OEKO-TEX certified, skin-safe dyes that are gentle on sensitive baby skin.",
    "With a monthly production capacity of 200,000 pieces, we're equipped to handle bulk orders while maintaining the highest quality standards. Our export-ready packaging ensures your products arrive in perfect condition, anywhere in the world.",
  ],
  ctaText: "Learn About Our Process",
  ctaTarget: "#manufacturing",
  backgroundImage: "/images/quality-check.jpg",
};

// ─── Products ────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface ProductsConfig {
  tag: string;
  heading: string;
  description: string;
  viewAllText: string;
  addToCartText: string;
  addedToCartText: string;
  categories: string[];
  products: Product[];
}

export const productsConfig: ProductsConfig = {
  tag: "Our Collection",
  heading: "Baby Clothing Categories",
  description: "Discover our range of premium baby clothes, thoughtfully designed for comfort, safety, and style. Each piece is crafted with love using organic materials and skin-safe processes.",
  viewAllText: "View All Products",
  addToCartText: "Add to Inquiry",
  addedToCartText: "Added!",
  categories: ["All", "Onesies", "T-Shirts", "Sleepwear", "Gift Sets"],
  products: [
    { id: 1, name: "Organic Cotton Onesie - Peach", price: 12.99, category: "Onesies", image: "/images/product-onesies.jpg" },
    { id: 2, name: "Soft Toddler T-Shirt Set", price: 24.99, category: "T-Shirts", image: "/images/product-tshirts.jpg" },
    { id: 3, name: "Cozy Sleepwear Collection", price: 29.99, category: "Sleepwear", image: "/images/product-sleepwear.jpg" },
    { id: 4, name: "Newborn Gift Box Set", price: 49.99, category: "Gift Sets", image: "/images/product-sets.jpg" },
    { id: 5, name: "Premium Onesie - Mint", price: 14.99, category: "Onesies", image: "/images/product-onesies.jpg" },
    { id: 6, name: "Pastel T-Shirt Bundle", price: 34.99, category: "T-Shirts", image: "/images/product-tshirts.jpg" },
    { id: 7, name: "Nighttime Pajama Set", price: 27.99, category: "Sleepwear", image: "/images/product-sleepwear.jpg" },
    { id: 8, name: "Deluxe Baby Hamper", price: 79.99, category: "Gift Sets", image: "/images/product-sets.jpg" },
  ],
};

// ─── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  icon: "Truck" | "ShieldCheck" | "Leaf" | "Heart";
  title: string;
  description: string;
}

export interface FeaturesConfig {
  features: Feature[];
}

export const featuresConfig: FeaturesConfig = {
  features: [
    {
      icon: "Leaf",
      title: "100% Organic Cotton",
      description: "GOTS certified organic cotton that's gentle on baby skin and kind to the environment. No harmful chemicals or pesticides.",
    },
    {
      icon: "ShieldCheck",
      title: "Skin-Safe Dyes",
      description: "OEKO-TEX certified dyes that are hypoallergenic and safe for the most sensitive skin. Tested and trusted worldwide.",
    },
    {
      icon: "Heart",
      title: "Premium Quality",
      description: "Every stitch is crafted with care. Reinforced seams, tagless designs, and pre-washed fabric for lasting softness.",
    },
    {
      icon: "Truck",
      title: "Export Ready",
      description: "Global shipping capabilities with proper documentation. We export to over 50 countries with reliable delivery.",
    },
  ],
};

// ─── Blog ────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface BlogConfig {
  tag: string;
  heading: string;
  viewAllText: string;
  readMoreText: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  tag: "Baby Care Journal",
  heading: "Tips & Insights",
  viewAllText: "View All Articles",
  readMoreText: "Read More",
  posts: [
    {
      id: 1,
      title: "Why Organic Cotton Matters for Your Baby",
      date: "January 15, 2026",
      image: "/images/blog-organic.jpg",
      excerpt: "Discover the benefits of organic cotton for your little one's delicate skin and how it contributes to a healthier planet.",
    },
    {
      id: 2,
      title: "Understanding Skin-Safe Fabrics & Dyes",
      date: "January 10, 2026",
      image: "/images/blog-skin-safe.jpg",
      excerpt: "Learn about OEKO-TEX certifications and what makes certain fabrics and dyes safe for babies with sensitive skin.",
    },
    {
      id: 3,
      title: "The Journey of Creating Baby Clothes",
      date: "January 5, 2026",
      image: "/images/blog-mother-baby.jpg",
      excerpt: "From cotton field to your nursery - follow the journey of how premium baby clothing is made with love and care.",
    },
  ],
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqConfig {
  tag: string;
  heading: string;
  ctaText: string;
  ctaTarget: string;
  faqs: FaqItem[];
}

export const faqConfig: FaqConfig = {
  tag: "Common Questions",
  heading: "Frequently Asked Questions",
  ctaText: "Still have questions? Contact us",
  ctaTarget: "#contact",
  faqs: [
    {
      id: 1,
      question: "What is your minimum order quantity for bulk purchases?",
      answer: "Our minimum order quantity (MOQ) for bulk orders is 500 pieces per style/color. For distributors and private label partnerships, we offer flexible MOQs starting at 1,000 pieces. Contact us for customized quotes based on your specific requirements.",
    },
    {
      id: 2,
      question: "Do you offer private label manufacturing services?",
      answer: "Yes! We specialize in private label manufacturing for brands worldwide. Our services include custom design development, label and tag printing, packaging design, and full brand customization. We work closely with you to bring your vision to life.",
    },
    {
      id: 3,
      question: "What certifications do your products have?",
      answer: "All our products are GOTS (Global Organic Textile Standard) certified for organic cotton, and OEKO-TEX Standard 100 certified for skin safety. We also hold ISO 9001 for quality management and comply with CPSIA regulations for children's products.",
    },
    {
      id: 4,
      question: "How long does production and shipping take?",
      answer: "Standard production time is 4-6 weeks depending on order size and complexity. Shipping time varies by destination: 3-5 days for express air freight, 15-25 days for sea freight. We provide detailed timelines with every quote.",
    },
    {
      id: 5,
      question: "Can I request samples before placing a bulk order?",
      answer: "Absolutely! We encourage sample orders to evaluate our quality. Sample packs are available for $50 (shipping included) and contain representative pieces from our collection. Sample costs are credited toward your first bulk order.",
    },
    {
      id: 6,
      question: "What age ranges do you manufacture for?",
      answer: "We specialize in baby clothing for ages 1-3 years (sizes 12M-3T). Our sizing is standardized to US/EU measurements, and we can accommodate custom sizing requirements for specific markets.",
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export interface AboutSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  image: string;
  backgroundColor: string;
  textColor: string;
}

export interface AboutConfig {
  sections: AboutSection[];
}

export const aboutConfig: AboutConfig = {
  sections: [
    {
      tag: "Our Beginning",
      heading: "A Mother's Love, A Brand's Foundation",
      paragraphs: [
        "LittleCloud Baby Wear was born from a mother's desire to provide the softest, safest clothing for her newborn. What started as a small home-based business in 2010 has grown into a trusted manufacturer serving brands worldwide.",
        "Our founder, Sarah Mitchell, believed that every baby deserves clothing made with love, care, and the finest materials. This philosophy continues to guide every decision we make today.",
      ],
      quote: "Every stitch carries a promise - to keep babies comfortable, safe, and happy.",
      attribution: "— Sarah Mitchell, Founder",
      image: "/images/about-founder.jpg",
      backgroundColor: "#f9c4a8",
      textColor: "#3d3a37",
    },
    {
      tag: "Global Reach",
      heading: "Exporting Quality to 50+ Countries",
      paragraphs: [
        "Today, LittleCloud operates a 50,000 sq ft manufacturing facility with over 200 skilled artisans. We've built a reputation for reliability, quality, and on-time delivery that has earned us partnerships with leading baby brands across North America, Europe, Asia, and Australia.",
        "Our export capabilities include full documentation, compliance certificates, and flexible shipping options. Whether you're a startup brand or an established retailer, we have the capacity and expertise to support your growth.",
      ],
      quote: "",
      attribution: "",
      image: "/images/about-export.jpg",
      backgroundColor: "#b8e0f0",
      textColor: "#3d3a37",
    },
  ],
};

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface FormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  locationLabel: string;
  location: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  formFields: FormFields;
  submitText: string;
  submittingText: string;
  submittedText: string;
  successMessage: string;
  backgroundImage: string;
}

export const contactConfig: ContactConfig = {
  heading: "Let's Create Something Beautiful",
  description: "Ready to start your baby clothing line or place a bulk order? We'd love to hear from you. Reach out for quotes, samples, or partnership inquiries.",
  locationLabel: "Our Location",
  location: "123 Textile Park, Garment District\nMumbai, Maharashtra 400001, India",
  emailLabel: "Email Us",
  email: "hello@littlecloudbaby.com",
  phoneLabel: "Call or WhatsApp",
  phone: "+91 98765 43210",
  formFields: {
    nameLabel: "Your Name",
    namePlaceholder: "John Smith",
    emailLabel: "Email Address",
    emailPlaceholder: "john@yourcompany.com",
    messageLabel: "Your Message",
    messagePlaceholder: "Tell us about your requirements...",
  },
  submitText: "Send Message",
  submittingText: "Sending...",
  submittedText: "Sent!",
  successMessage: "Thank you for reaching out! We'll get back to you within 24 hours.",
  backgroundImage: "/images/contact-bg.jpg",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  linkGroups: FooterLinkGroup[];
  legalLinks: FooterLink[];
  copyrightText: string;
  socialLinks: FooterSocialLink[];
}

export const footerConfig: FooterConfig = {
  brandName: "LittleCloud",
  brandDescription: "Premium baby clothing manufacturer specializing in organic, skin-safe garments for ages 1-3 years. Crafting comfort with love since 2010.",
  newsletterHeading: "Stay Connected",
  newsletterDescription: "Subscribe for product updates, industry insights, and exclusive offers.",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Welcome to the LittleCloud family!",
  linkGroups: [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "#hero" },
        { label: "About Us", href: "#about" },
        { label: "Products", href: "#products" },
        { label: "Manufacturing", href: "#manufacturing" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Bulk Orders", href: "#contact" },
        { label: "Private Label", href: "#contact" },
        { label: "Distributor Inquiry", href: "#contact" },
        { label: "Sample Request", href: "#contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "FAQs", href: "#faq" },
        { label: "Size Guide", href: "#" },
        { label: "Shipping Info", href: "#" },
        { label: "Quality Standards", href: "#" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
  copyrightText: "© 2026 LittleCloud Baby Wear. All rights reserved.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "#" },
    { icon: "Facebook", label: "Facebook", href: "#" },
    { icon: "Twitter", label: "Twitter", href: "#" },
  ],
};
