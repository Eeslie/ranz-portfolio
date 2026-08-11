/**
 * Web + QA project showcase data.
 * Each project has a dedicated page at `/projects/[slug]`.
 */

export const webProjects = {
  featured: {
    id: 'living-doll',
    slug: 'living-doll',
    image: '/img/ldoll/ldoll.png',
    tags: ['Living Doll PH', 'E-boutique'],
    href: '/projects/living-doll',
    liveUrl: 'https://livingdollph.store',
    title: 'Living Doll PH | E-boutique',
    overview:
      'A fully functioning e-commerce website with PayPal payment integration and a complete Inventory Management System — built for both shoppers and store admins.',
    role: 'Web Developer',
    category: 'Web Development',
    highlights: [
      'Fully functioning e-commerce experience from browse to checkout',
      'PayPal payment integration for secure online payments',
      'Separate customer storefront and admin inventory system',
      'End-to-end flows for shopping, profiles, collections, and stock control',
    ],
    sections: [
      {
        id: 'customer',
        title: 'E-boutique — Customer side',
        summary:
          'The shopper-facing storefront where customers discover Living Doll pieces, explore collections, manage their profile, and complete purchases.',
        description:
          'On the customer side, Living Doll PH works as a full e-boutique. Shoppers can browse products, open curated collections, read brand stories on the blog, update their profile, and move through a complete checkout flow with PayPal. The focus is a clean shopping journey — from first visit to paid order — so the brand feels polished and ready for real customers.',
        points: [
          'Homepage and product browsing built for discovery',
          'Collections pages for curated shopping paths',
          'Customer profile for account and order-related details',
          'Blog content to support brand storytelling',
          'PayPal-ready checkout for a complete purchase flow',
        ],
        images: [
          { src: '/img/ldoll/ldoll.png', alt: 'Living Doll e-boutique homepage' },
          { src: '/img/ldoll/ldoll-hm.png', alt: 'Living Doll homepage and merchandising' },
          { src: '/img/ldoll/collections-ldoll.png', alt: 'Living Doll collections page' },
          { src: '/img/ldoll/ldoll-profile.png', alt: 'Living Doll customer profile' },
          { src: '/img/ldoll/ldoll-blog.png', alt: 'Living Doll blog page' },
        ],
        eyebrow: 'Customer experience',
      },
      {
        id: 'admin',
        eyebrow: 'Admin operations',
        title: 'Inventory Management System — Admin side',
        summary:
          'The back-office system used to run the store — managing products, stock, and day-to-day inventory operations.',
        description:
          'On the admin side, Living Doll PH includes a dedicated Inventory Management System for operators. This is where products, stock levels, and store data are controlled so the e-boutique stays accurate and sellable. Instead of only looking like a shop, the platform supports the operational side of e-commerce — keeping inventory organized while the customer storefront stays in sync.',
        points: [
          'Admin dashboard for store and inventory oversight',
          'Product and stock management workflows',
          'Operational screens for keeping catalog data current',
          'Back-office support that powers the live e-boutique',
          'Built so customer-facing availability stays reliable',
        ],
        images: [
          { src: '/img/ldoll/ldoll-admin.png', alt: 'Living Doll admin dashboard' },
          { src: '/img/ldoll/ldoll-admin2.png', alt: 'Living Doll admin inventory view 2' },
          { src: '/img/ldoll/ldoll-admin3.png', alt: 'Living Doll admin inventory view 3' },
          { src: '/img/ldoll/ldoll-admin4.png', alt: 'Living Doll admin inventory view 4' },
          { src: '/img/ldoll/ldoll-admin5.png', alt: 'Living Doll admin inventory view 5' },
          { src: '/img/ldoll/ldoll-admin6.png', alt: 'Living Doll admin inventory view 6' },
        ],
      },
    ],
  },
  grid: [
    {
      id: 'kafe-kultura',
      slug: 'kafe-kultura',
      image: '/img/ck/cafe.png',
      tags: ['Kafe Kultura', 'Coffee shop'],
      href: '/projects/kafe-kultura',
      title: 'Kafe Kultura',
      overview:
        'A coffee shop website for Kafe Kultura that showcases local farmers’ coffee beans and the beauty of Philippine-grown beans — with menu browsing, checkout for menu orders, and an inquiries section.',
      role: 'Web Developer',
      category: 'Web Development',
      highlights: [
        'Highlights local farmers and the beauty of Philippine coffee beans',
        'Menu experience for browsing café offerings',
        'Checkout flow for menu orders',
        'Inquiries section for customer questions and outreach',
      ],
      sections: [
        {
          id: 'overview',
          eyebrow: 'Coffee shop website',
          title: 'Kafe Kultura — local beans, culture, and café experience',
          summary:
            'Kafe Kultura is a coffee shop website built to celebrate Philippine coffee culture — especially the farmers and beans behind every cup.',
          description:
            'The site showcases local farmers’ coffee beans and the beauty of our own beans, giving visitors a clear sense of origin, craft, and café identity. Beyond storytelling, it also supports real café needs: a menu to explore offerings, checkout for menu orders, and an inquiries section so guests can reach out easily. The goal is a warm digital presence that feels rooted in Kultura — culture, community, and coffee grown closer to home.',
          points: [
            'Storytelling around local farmers and Philippine-grown coffee beans',
            'Visual showcase of the beauty and character of local beans',
            'Menu section for browsing café drinks and offerings',
            'Checkout flow for menu-related orders',
            'Inquiries section for questions, reservations, or café outreach',
          ],
          images: [
            { src: '/img/ck/cafe.png', alt: 'Kafe Kultura homepage' },
            { src: '/img/ck/cafe2.png', alt: 'Kafe Kultura screen 2' },
            { src: '/img/ck/cafe3.png', alt: 'Kafe Kultura screen 3' },
            { src: '/img/ck/cafe4.png', alt: 'Kafe Kultura screen 4' },
            { src: '/img/ck/cafe5.png', alt: 'Kafe Kultura screen 5' },
          ],
        },
      ],
    },
    {
      id: 'starkson',
      slug: 'starkson',
      image: '/img/starkson/stkson.png',
      tags: ['Internship', 'IT Ticketing'],
      href: '/projects/starkson',
      title: 'Starkson Incident Ticketing System',
      overview:
        'An incident ticketing system for IT staff — built during my internship to log, track, and resolve support tickets across day-to-day IT operations.',
      role: 'Intern / Developer',
      category: 'Web Development',
      highlights: [
        'Built for IT staff handling incident tickets',
        'Supports logging and tracking support issues',
        'Helps organize ticket ownership and resolution flow',
        'Internship project focused on real IT support operations',
      ],
      sections: [
        {
          id: 'overview',
          eyebrow: 'IT support operations',
          title: 'Starkson — incident ticketing for IT staff',
          summary:
            'Starkson is an incident ticketing system designed for IT staff to manage support tickets from report to resolution.',
          description:
            'During my internship, I worked on Starkson as a ticketing system for IT incidents. It helps IT staff log issues, monitor ticket progress, and keep support work organized in one place. Instead of scattered requests, the system brings structure to incident handling — so tickets can be tracked, assigned, and resolved more clearly across everyday IT support workflows.',
          points: [
            'Incident ticketing built for IT staff use',
            'Log and track support tickets end to end',
            'Clearer organization of ticket status and ownership',
            'Supports day-to-day IT support and resolution workflows',
            'Internship project grounded in real operational needs',
          ],
          images: [
            { src: '/img/starkson/stkson.png', alt: 'Starkson ticketing system screen 1' },
            { src: '/img/starkson/stkson2.png', alt: 'Starkson ticketing system screen 2' },
            { src: '/img/starkson/stkson3.png', alt: 'Starkson ticketing system screen 3' },
            { src: '/img/starkson/stkson4.png', alt: 'Starkson ticketing system screen 4' },
          ],
        },
      ],
    },
  ],
}

export const qaFeaturedProject = {
  id: 'chainport-qa',
  slug: 'chainport-qa',
  image: '/img/qa/chainport.png',
  tags: ['QA Projects', 'Automation', 'Dcentralab & Varley'],
  href: '/projects/chainport-qa',
  title: 'QA Testing & Automation — Dcentralab & Varley',
  overview:
    'Hands-on QA across Web3 and e-commerce products — handling 40–50 tickets a day, validating Figma-to-website UI/UX, testing critical product features, and building Python Selenium automation for 24/7 coverage.',
  role: 'QA Tester',
  category: 'QA',
  highlights: [
    'Accommodated 40–50 tickets every day',
    'Validated UI/UX from Figma designs to the live website',
    'Tested ChainPort features including chatbot behaviour, currency exchange, and trading',
    'Created Python Selenium automation to keep features working reliably around the clock',
  ],
  sections: [
    {
      id: 'chainport',
      eyebrow: 'Web3 product QA',
      title: 'ChainPort — testing, tickets, and automation',
      summary:
        'QA coverage for ChainPort (Dcentralab), a Web3 cross-chain bridge product — from daily ticket handling to deep feature validation and automation.',
      description:
        'In my QA work on ChainPort, I accommodated around 40–50 tickets every day while keeping product quality tight. I tested UI/UX by validating Figma designs against the live website, making sure what was designed was what users actually got. Feature testing covered critical product behaviour end to end — including chatbot behaviour, currency exchange, and trading flows. Beyond manual coverage, I also created numerous automation scripts using Python and Selenium to validate features continuously and help ensure the product stayed stable 24/7 without issues.',
      points: [
        'Handled and monitored about 40–50 tickets daily',
        'Validated UI/UX from Figma to the implemented website',
        'Tested chatbot behaviour across key user journeys',
        'Covered currency exchange and trading feature flows',
        'Built Python Selenium automation for ongoing 24/7 validation',
      ],
      images: [
        { src: '/img/qa/chainport.png', alt: 'ChainPort cross-chain bridge product' },
      ],
    },
    {
      id: 'varley',
      eyebrow: 'E-commerce QA',
      title: 'Varley — quality across website behaviour',
      summary:
        'QA support for Varley e-commerce experiences — validating interface behaviour, flows, and release confidence alongside broader product testing work.',
      description:
        'Alongside ChainPort, my QA work also covered Varley. I applied the same quality mindset: careful manual testing, UI/UX checks against expected design behaviour, and attention to how features behave for real users. This included validating website behaviour across key shopping and product flows so releases stayed dependable. Combined with ticket handling and automation practices from my QA role, Varley was part of keeping e-commerce experiences polished and trustworthy.',
      points: [
        'QA coverage for Varley website behaviour and flows',
        'UI/UX validation focused on real user experience',
        'Manual testing to catch regressions before release',
        'Supported dependable e-commerce product quality',
      ],
      images: [
        { src: '/img/qa/varley.png', alt: 'Varley e-commerce website' },
      ],
    },
  ],
}

export function getAllProjects() {
  return [webProjects.featured, ...webProjects.grid, qaFeaturedProject]
}

export function getProjectBySlug(slug) {
  return getAllProjects().find((project) => project.slug === slug) || null
}

/** @deprecated Prefer webProjects / qaFeaturedProject */
export const featuredProject = webProjects.featured
export const gridProjects = webProjects.grid
