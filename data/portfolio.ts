/**
 * ============================================================================
 *  PORTFOLIO CONTENT  ‑  your words live here.
 * ============================================================================
 *
 *  Edit the values below. The types guide you: your editor will autocomplete
 *  fields and flag anything missing. To add an experience, copy an existing
 *  object in the `experience` array and change the values. To remove a whole
 *  section, set its toggle to false in config/site.config.ts instead of
 *  deleting content here.
 */

export interface About {
  /** Two or three short paragraphs. Plain sentences read best. */
  paragraphs: string[];
  /** A few quick facts shown beside the text. Keep them scannable. */
  highlights: { label: string; value: string }[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  /** e.g. "Berlin, Germany" or "Remote". */
  location: string;
  /** e.g. "Jul 2021" */
  start: string;
  /** "Present" for current roles. */
  end: string;
  /** Optional context line, e.g. "via Toptal". */
  via?: string;
  /** Bullet points. Lead with impact where you can. */
  points: string[];
  tech: string[];
}

export interface Project {
  name: string;
  /** Short description, one or two sentences. */
  description: string;
  href: string;
  tech: string[];
  /** Optional tag shown on the card, e.g. "Live" or "Open Source". */
  tag?: string;
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface PortfolioData {
  about: About;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
}

export const portfolio: PortfolioData = {
  about: {
    paragraphs: [
      'I am a senior software engineer in Berlin with more than ten years of experience. I build mobile, web and AI products and take them from the first idea to production. At MyPostcard.com I lead the iOS app: architecture, checkout, experiments and releases. It stays at 99.8% crash-free.',
      'I was a founding engineer at early-stage companies. At TelloTalk I led the mobile team and built the chat SDK that partners used. ',
      'Razade Technologies UG is my software company in Berlin, registered in 2026. We build native iOS and Android, React Native, Next.js and AI products for startups and small companies, and we take each project from the first conversation to production. We also build and run our own products. Tuck is a private video and photo compressor on Google Play. Discernion is an AI news platform with iOS and Android apps. Plainstamp is an open-source assistant for German bureaucracy. PlayAcorn has ad-free games for children, Gadgets By Raza has 30+ developer tools that run in the browser, and Shirts Studio is a 3D shirt designer for online shops. Biznefit, a commerce and accounting platform with AI chat automation, is a project I built from the first conversation to production.',
      'I use AI agents every day. One agent writes code and tests, and a second one checks each change before a person does. I read and test everything before it ships. I spoke about this at NSSpain. I am open to Senior, Lead and Founding Engineer roles and to freelance projects. I can start right away.',
    ],
    highlights: [
      { label: 'Experience', value: '10+ years' },
      { label: 'Scale', value: '3M+ iOS & 1M+ Android downloads' },
      { label: 'Quality', value: '99.8% crash-free' },
      { label: 'Company', value: 'Razade Technologies UG' },
      { label: 'Based in', value: 'Berlin, Germany' },
      { label: 'Languages', value: 'English, German (B1), Urdu' },
    ],
  },

  skills: [
    {
      title: 'iOS',
      items: [
        'Swift',
        'SwiftUI',
        'UIKit',
        'Combine',
        'async/await',
        'Objective-C',
        'RxSwift',
        'Core Data',
        'AVFoundation',
        'Swift Package Manager',
        'SDK design',
      ],
    },
    {
      title: 'Architecture & Quality',
      items: [
        'MVVM',
        'Clean Architecture',
        'Dependency Injection',
        'XCTest',
        'Swift Testing',
        'UI testing',
        'Code review',
        'Pair programming',
      ],
    },
    {
      title: 'Payments & Growth',
      items: [
        'Stripe',
        'Braintree',
        'Apple Pay',
        'RevenueCat',
        '3D Secure',
        'A/B testing',
        'CleverTap',
        'Amplitude',
        'Firebase',
      ],
    },
    {
      title: 'AI & Agents',
      items: [
        'Claude Code',
        'Codex',
        'Cursor',
        'Multi-agent workflows',
        'Claude API',
        'RAG',
        'AI chat automation',
        'OpenClaw',
        'Hermes Agent',
      ],
    },
    {
      title: 'Android & Cross-Platform',
      items: ['Kotlin', 'Jetpack Compose', 'Media3', 'Java', 'React Native', 'Flutter'],
    },
    {
      title: 'Web & Backend',
      items: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'Cloudflare Workers',
        'Supabase',
        'PostgreSQL',
        'AWS',
        'REST',
        'GraphQL',
        'WebSocket',
      ],
    },
    {
      title: 'CI/CD & Release',
      items: ['Fastlane', 'GitLab CI/CD', 'GitHub Actions', 'TestFlight', 'Bitrise', 'App Store Connect'],
    },
  ],

  experience: [
    {
      role: 'Founder and Software Engineer',
      company: 'Razade Technologies UG',
      location: 'Berlin, Germany',
      start: 'Sep 2026',
      end: 'Present',
      points: [
        'Founded a software company for startups and small companies. We build native iOS and Android, React Native, Next.js and AI products.',
        'Built and launched Tuck on Google Play with Kotlin, Jetpack Compose and Media3. It works on the device and uses Play Billing.',
        'Built Discernion, including iOS and Android apps with push and offline reading. Its pipeline reads 385 sources and has published 39,000+ stories.',
        'Built Biznefit from the first conversation to production: courier booking and tracking, order and payout matching, and AI assistants for customer chats.',
        'Built Plainstamp, an open-source assistant that cites official German pages. It cited the right page 93% of the time on a 121-question test set.',
        'Also shipped PlayAcorn, Gadgets By Raza and Shirts Studio.',
      ],
      tech: ['Kotlin', 'Jetpack Compose', 'Swift', 'React Native', 'Next.js', 'TypeScript', 'Cloudflare', 'Claude API'],
    },
    {
      role: 'Staff / Senior iOS Engineer',
      company: 'MyPostcard.com',
      location: 'Berlin, Germany',
      start: 'Jul 2021',
      end: 'Present',
      points: [
        'Lead iOS from requirements to App Store release, working with product and design. The app has 3M+ iOS and 1M+ Android downloads.',
        'Rebuilt a codebase that was hard to work in. It now runs at 99.8% crash-free and ships every two to three weeks.',
        'Shipped an iOS pricing test that brought about 4% more orders per new user, and a full colour rebrand behind an A/B test.',
        'Delivered the iOS side of the Premium subscription with RevenueCat, a new recurring revenue line.',
        'Cut download size by 8% and install size by 17% in four months.',
        'Replaced the deprecated Braintree Drop-in with our own checkout sheet, including 3D Secure.',
        'Moved most of the app from CocoaPods to Swift Package Manager, one library at a time, and removed or replaced eight third-party libraries.',
        'Made revenue events backend-driven, with one schema for CleverTap, Amplitude and our own API. Product changes sit behind remote variables, so we can test them without a new release.',
        'Built the DeineBriefmarke stamp flow with one other engineer as a Swift package. The DeineBriefmarke app and MyPostcard both use it.',
        'Fixed an iOS 27 launch crash early, before it blocked a release, and moved poster rendering off the main thread.',
        'Wrote the team coding guidelines. I run code reviews, knowledge-sharing sessions and iOS interviews, and I review Android pull requests.',
        'Use AI agents for tests and review. A second agent checks each change before a person does. I spoke about this at NSSpain.',
      ],
      tech: ['Swift', 'SwiftUI', 'UIKit', 'Swift Package Manager', 'Braintree', 'Apple Pay', 'RevenueCat', 'CleverTap', 'Amplitude', 'Fastlane', 'Claude Code'],
    },
    {
      role: 'iOS Developer',
      company: 'ASD.ai',
      location: 'Remote',
      start: 'Aug 2020',
      end: 'Jan 2022',
      via: 'via Toptal',
      points: [
        'Built Rootines, an iOS app that helps clinicians track daily routines for neurodiverse patients.',
        'Designed complex animated screens in SwiftUI and structured the app with MVVM and dependency injection.',
        'Used Combine for data flow and RealmSwift for local storage, and added the Binah.ai SDK.',
      ],
      tech: ['Swift', 'SwiftUI', 'Combine', 'MVVM', 'RealmSwift', 'Binah.ai SDK', 'Stripe'],
    },
    {
      role: 'Lead Software Engineer (Founding Engineer)',
      company: 'TelloTalk, Inc.',
      location: 'Karachi, Pakistan',
      start: 'Dec 2017',
      end: 'Jun 2021',
      points: [
        'Joined as a founding engineer and was promoted to Lead. Built the iOS app from scratch and led the whole mobile team, iOS and Android.',
        'Refactored the iOS and Android apps to MVVM and Clean Architecture.',
        'Built and documented TelloCast, an SDK that adds the chat app to another product with one line of code.',
        'Built push notification services on Node.js and AWS, and added p2p and group calling.',
        'Set up CI/CD with Fastlane and GitLab Runner, reviewed iOS and Android pull requests, and ran weekly tech talks.',
      ],
      tech: ['Swift', 'Kotlin', 'Java', 'UIKit', 'Clean Architecture', 'Fastlane', 'XMPP', 'WebRTC', 'Node.js', 'AWS'],
    },
    {
      role: 'iOS Developer (Founding Engineer)',
      company: 'CoinBundle',
      location: 'Remote',
      start: 'May 2018',
      end: 'Dec 2018',
      via: 'Contract',
      points: [
        'Built a fintech iOS app from zero to launch that let non-technical users invest in crypto.',
        'Built custom screens and animations from Figma designs and added Rave for card payments.',
        'Used MVVM with RealmSwift for storage.',
      ],
      tech: ['Swift', 'UIKit', 'MVVM', 'RealmSwift', 'Apple Pay', 'Alamofire'],
    },
    {
      role: 'Software Engineer (iOS)',
      company: 'VentureDive',
      location: 'Karachi, Pakistan',
      start: 'Apr 2017',
      end: 'Dec 2017',
      points: [
        'Shipped features and fixes across several iOS apps with cross-functional teams.',
        'Wrote unit tests for edge cases to keep the apps reliable.',
        'Helped move Objective-C apps to Swift and ran a hands-on RxSwift session for the team.',
      ],
      tech: ['Swift', 'Objective-C', 'RxSwift', 'MVVM', 'VIPER', 'UIKit'],
    },
    {
      role: 'Software Engineer (iOS), one of the first employees',
      company: 'Invision Custom Solutions',
      location: 'Karachi, Pakistan',
      start: 'Feb 2016',
      end: 'Mar 2017',
      points: [
        'One of the first hires and the first iOS developer. Built apps for social, health, video call and image processing.',
        'Added OpenTok for video calls and Twilio for communication.',
        'Gathered requirements with the business team, worked with client teams and ran technical interviews.',
      ],
      tech: ['Swift', 'Objective-C', 'Alamofire', 'OpenTok', 'Twilio', 'AWS'],
    },
    {
      role: 'Software Engineer',
      company: 'Panacloud',
      location: 'Karachi, Pakistan',
      start: 'Jun 2014',
      end: 'Jan 2016',
      points: [
        'Wrote Swift while it was still in Apple beta and built an iOS app for an international client.',
        'Trained other developers and moved Objective-C code to Swift.',
        'Gave Swift training sessions at universities in Karachi.',
      ],
      tech: ['Swift', 'Objective-C', 'Firebase', 'Node.js', 'MongoDB', 'Express.js'],
    },
  ],

  projects: [
    {
      name: 'Tuck: Video & Photo Compressor',
      description:
        'An Android app that shrinks videos and photos on the phone. It has no ads and no account, and your files stay on the device. I built it with Kotlin, Jetpack Compose and Media3.',
      href: 'https://play.google.com/store/apps/details?id=app.tuck.compress',
      tech: ['Kotlin', 'Jetpack Compose', 'Media3', 'Play Billing'],
      tag: 'Live',
    },
    {
      name: 'Discernion',
      description:
        'A solo-built AI news platform with iOS and Android apps. Every two hours a pipeline reads 385 sources from 300+ publishers. A multi-model AI cascade writes summaries and importance scores, and each story links to its source. More than 39,000 stories so far.',
      href: 'https://www.discernion.com',
      tech: ['Next.js', 'Supabase', 'PostgreSQL', 'TypeScript', 'React Native', 'Cloudflare'],
      tag: 'Live',
    },
    {
      name: 'Biznefit',
      description:
        'A commerce and accounting platform with AI chat automation. It pulls orders from many channels, books and tracks couriers, matches payments, and answers customers on WhatsApp, Instagram and Messenger. I built it from the first conversation to production.',
      href: 'https://www.biznefit.com',
      tech: ['AI Integration', 'Stripe', 'WhatsApp', 'Shopify'],
      tag: 'Live',
    },
    {
      name: 'Plainstamp',
      description:
        'An open-source assistant that explains German bureaucracy in plain language. Every answer links to the official page and the date it was checked. It cited the right page 93% of the time on a 121-question test set.',
      href: 'https://plainstamp.razadetechnologies.com',
      tech: ['TypeScript', 'Cloudflare Workers', 'Postgres', 'pgvector', 'Python'],
      tag: 'Open Source',
    },
    {
      name: 'PlayAcorn',
      description:
        'A free games site for children aged 3 to 12, with no ads and no sign-up. Each game runs in its own sandbox and talks to the site through a small message bridge. Progress stays on the child\'s device. There is also an offline Android app.',
      href: 'https://www.playacorn.com',
      tech: ['Astro', 'React', 'TypeScript', 'Tailwind', 'Android'],
      tag: 'Live',
    },
    {
      name: 'Shirts Studio',
      description:
        'A 3D shirt designer that online shops add to their own site. Customers turn the shirt around and change it, then send the design to the shop checkout. Shops keep their own orders, payments and tailors.',
      href: 'https://studio.razadetechnologies.com',
      tech: ['3D', 'Web', 'Shopify hand-off'],
      tag: 'Live',
    },
    {
      name: 'Gadgets By Raza',
      description:
        'More than 30 developer tools that run only in your browser, such as PDF to Markdown, a JSON beautifier and a JWT decoder. Nothing is uploaded and there are no accounts.',
      href: 'https://www.gadgetsbyraza.com',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
      tag: 'Live',
    },
    {
      name: 'MRSelectCountry',
      description: 'An open-source CocoaPod for picking a country in iOS apps.',
      href: 'https://cocoapods.org/pods/MRSelectCountry',
      tech: ['Swift', 'UIKit', 'CocoaPods'],
      tag: 'Open Source',
    },
    {
      name: 'MRTextField',
      description: 'An open-source CocoaPod that adds floating labels and validation to UITextField.',
      href: 'https://cocoapods.org/pods/MRTextField',
      tech: ['Swift', 'UIKit', 'CocoaPods'],
      tag: 'Open Source',
    },
    {
      name: 'Developer Portfolio',
      description:
        'This site, shared as a template you can fork. A static Next.js build where all content lives in two files, so anyone can make it their own without touching components.',
      href: 'https://github.com/mrazam110/mrazam110.github.io',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'GitHub Pages'],
      tag: 'Open Source',
    },
  ],

  education: [
    {
      degree: 'M.S. Computer Science',
      school: 'Institute of Business Administration (IBA)',
      location: 'Karachi, Pakistan',
      period: '2019 - 2021',
    },
    {
      degree: 'B.S. Computer Science',
      school: 'University of Karachi',
      location: 'Karachi, Pakistan',
      period: '2012 - 2016',
    },
  ],

  certifications: [
    { name: 'Programming for Everybody (Python)', issuer: 'Coursera', year: '2020' },
    { name: 'AI for Everyone', issuer: 'Coursera', year: '2020' },
    { name: 'Python 101 for Data Science', issuer: 'Cognitive Class', year: '2019' },
    { name: 'Blockchain Essentials', issuer: 'Cognitive Class', year: '2019' },
    { name: 'Bioinformatics I', issuer: 'Coursera', year: '2019' },
    { name: 'MongoDB for Node.js Developers', issuer: 'MongoDB University', year: '2014' },
  ],
};
