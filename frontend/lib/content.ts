/**
 * Central content source for Shree Padm Charitable Trust.
 *
 * This file is intentionally structured so every list below can later be
 * moved to a CMS/database without touching the components. Components read
 * from these exports only â€” they never hardcode copy.
 *
 * CONTENT RULE: Nothing here invents statistics, registration numbers,
 * 80G/12A/FCRA status, awards, partnerships or named individuals. Where a
 * verified figure is not yet available we use qualitative statements and
 * clearly marked placeholders the organization can fill in later.
 */

export const org = {
  name: 'Shree Padm Charitable Trust',
  shortName: 'S.P.C. Seva Trust',
  location: 'Bhavnagar, Gujarat',
  mission: 'Building a Child Beggar-Free Bhavnagar.',
  tagline: 'Every child deserves a future beyond begging.',
  instagram: 'https://www.instagram.com/shree.padma.charitable.trust/',
  instagramHandle: '@shree.padma.charitable.trust',
  email: 'shreepadmatrust@gmail.com',
  phone: '+91 73839 56161',
  whatsapp: '+917383956161',
  addressLines: ['Bhavnagar, Gujarat, India'],
  mapQuery: 'Bhavnagar, Gujarat, India',
}

export const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Impact', href: '/impact' },
  { label: 'Stories', href: '/stories' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Media & News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

export type VideoStory = {
  id: string
  title: string
  subtitle: string
  category: string
  badge: string
  location: string
  situation: string
  intervention: string
  outcome: string
  quote: string
  description: string
  src: string
  poster: string
  durationLabel: string
}

export const videoStories: VideoStory[] = [
  {
    id: 'street-outreach',
    title: 'From Streets to School: Direct Field Outreach',
    subtitle: 'Meeting children at traffic intersections and opening the doorway to education',
    category: 'Ground Outreach',
    badge: 'Field Work',
    location: 'Crossroads & Slums of Bhavnagar, Gujarat',
    situation: 'Children spending long hours seeking coins at busy traffic junctions.',
    intervention: 'Dedicated outreach workers holding empathetic family dialogues and securing school enrollments.',
    outcome: 'A daily routine built around books and learning rather than the street.',
    quote: 'Behind every child we meet on the street is a story, a family, and a future waiting to be supported.',
    description: 'On-the-ground documentation as our team connects directly with vulnerable children and families across Bhavnagar, guiding parents away from begging and providing immediate pathways to formal schooling.',
    src: 'https://res.cloudinary.com/tq2wjk5s/video/upload/f_auto,q_auto:good/v1797425065/SPC/videos/story-street-outreach.mp4',
    poster: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425050/SPC/images/real-work-1.jpg',
    durationLabel: 'Full Video',
  },
  {
    id: 'collector-appreciation',
    title: 'Official Commendation: Collector of Bhavnagar (IAS Manish Bansal)',
    subtitle: 'District Collector IAS Manish Bansal appreciates Shree Padm Charitable Trustâ€™s mission',
    category: 'District Administration',
    badge: 'Official Commendation',
    location: 'Collector Office, Bhavnagar, Gujarat',
    situation: 'Addressing child begging through coordinated administrative and social action.',
    intervention: 'District Collector IAS Manish Bansal reviews the field methodology and applauds the trustâ€™s rehabilitation work.',
    outcome: 'Strengthened administrative support and citywide encouragement for making Bhavnagar child beggar-free.',
    quote: 'Connecting children from the streets into classrooms creates lasting transformation for our society.',
    description: 'The Collector of Bhavnagar, IAS Manish Bansal, officially commends and encourages the mission and vision of Shree Padm Charitable Trust and founder Puja Pandit Jani for rehabilitating street children into formal education.',
    src: 'https://res.cloudinary.com/tq2wjk5s/video/upload/f_auto,q_auto:good/v1797425069/SPC/videos/story-classroom-community.mp4',
    poster: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425049/SPC/images/poster-collector-bhavnagar.jpg',
    durationLabel: 'Full Video',
  },
  {
    id: 'ig-bhavnagar-address',
    title: 'Mission & Vision Address: Inspector General of Police (IG of Bhavnagar)',
    subtitle: 'IG Bhavnagar Range encourages public awareness and the Child Beggar-Free vision',
    category: 'Gujarat Police Leadership',
    badge: 'Police Leadership',
    location: 'Gujarat Police Headquarters, Bhavnagar',
    situation: 'Promoting community awareness and strong legal protection for vulnerable street children.',
    intervention: 'The Inspector General of Police (IG), Bhavnagar Range, delivers an official address supporting the trustâ€™s mission.',
    outcome: 'Enhanced police collaboration and heightened public vigilance against child exploitation.',
    quote: 'A combined effort between law enforcement, charitable trusts, and citizens ensures every child belongs in school, not on the road.',
    description: 'The Inspector General of Police (IG) of Bhavnagar delivers an official address informing and encouraging the mission and vision of Shree Padm Charitable Trust, urging collective public support.',
    src: 'https://res.cloudinary.com/tq2wjk5s/video/upload/f_auto,q_auto:good/v1797425076/SPC/videos/story-ig-bhavnagar.mp4',
    poster: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425049/SPC/images/poster-ig-bhavnagar.jpg',
    durationLabel: 'Full Video',
  },
]

// Qualitative "impact" statements â€” no invented numbers.
export const impactPillars = [
  { title: 'Children First', note: 'Every decision starts with a child\u2019s safety and dignity.' },
  { title: 'Education Focused', note: 'Learning is the pathway beyond the street.' },
  { title: 'Community Driven', note: 'Change built together with families and neighbours.' },
  { title: 'Bhavnagar Based', note: 'Rooted in and accountable to our own city.' },
]

export const values = [
  { title: 'Dignity', note: 'Every child is met with respect, never pity.' },
  { title: 'Education', note: 'Learning opens doors that begging never can.' },
  { title: 'Compassion', note: 'We lead with understanding, not judgement.' },
  { title: 'Opportunity', note: 'A fair chance changes the shape of a life.' },
  { title: 'Community', note: 'Lasting change is a shared responsibility.' },
]

export const initiativeSteps = [
  {
    no: '01',
    title: 'Identify',
    body: 'Finding children who are vulnerable or involved in begging across the streets and communities of Bhavnagar.',
  },
  {
    no: '02',
    title: 'Understand',
    body: 'Listening to each child and their family to understand their educational, social and personal circumstances.',
  },
  {
    no: '03',
    title: 'Support',
    body: 'Providing guidance, intervention and the practical support a family needs to imagine a different path.',
  },
  {
    no: '04',
    title: 'Education',
    body: 'Helping children access schooling and learning opportunities so they can build real skills and confidence.',
  },
  {
    no: '05',
    title: 'Empower',
    body: 'Walking alongside children toward a safer, more independent and self-determined future.',
  },
]

export const workAreas = [
  {
    title: 'Education',
    body: 'Helping children access education and learning opportunities so the classroom becomes a real alternative to the street.',
  },
  {
    title: 'Child Welfare',
    body: 'Supporting vulnerable children and their families with care that centres safety, health and dignity.',
  },
  {
    title: 'Community Outreach',
    body: 'Reaching children and families directly within the community, where trust is built face to face.',
  },
  {
    title: 'Awareness',
    body: 'Creating awareness around child begging and the importance of education across Bhavnagar.',
  },
  {
    title: 'Guidance & Support',
    body: 'Helping families understand the pathways toward education and a better future for their children.',
  },
]

export const journeyStages = [
  { label: 'Street', note: 'A child\u2019s starting point \u2014 met with dignity, not judgement.' },
  { label: 'Support', note: 'Guidance and intervention alongside the family.' },
  { label: 'School', note: 'A place to learn, belong and imagine more.' },
  { label: 'Growth', note: 'Confidence, skills and steady progress.' },
  { label: 'Future', note: 'A safer, more independent path ahead.' },
]

// Real work video stories are documented in videoStories above.


export type GalleryImage = {
  src: string
  category: string
  title: string
  alt: string
}

export const galleryImages: GalleryImage[] = [
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425051/SPC/images/real-work-2.jpg',
    category: 'Classroom & Learning',
    title: 'Classroom Mentorship & Literacy',
    alt: 'Founder Puja Pandit Jani teaching and engaging with children during an interactive Gujarati classroom session in Bhavnagar',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425053/SPC/images/real-work-5.jpg',
    category: 'School Supplies',
    title: 'School Bag & Stationery Kits',
    alt: 'Children proudly sitting with their brand new school backpacks, notebooks, and stationery sets provided by the trust',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425050/SPC/images/real-work-1.jpg',
    category: 'Rehabilitation & Campus',
    title: 'Campus Guidance & Welfare',
    alt: 'Puja Pandit Jani standing with rehabilitated children at the educational campus entrance in Bhavnagar',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425052/SPC/images/real-work-3.jpg',
    category: 'Community & Assemblies',
    title: 'Morning Prayer & Cultural Assembly',
    alt: 'Children performing the traditional morning school prayer with educators and trust volunteers in Bhavnagar',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425054/SPC/images/real-work-6.jpg',
    category: 'Classroom & Learning',
    title: 'New Books & Learning Materials',
    alt: 'Four young students holding their new learning books and backpacks with joyful smiles',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425055/SPC/images/real-work-8.jpg',
    category: 'School Supplies',
    title: 'Official School Uniform Delivery',
    alt: 'Young student receiving and holding her tailored formal school uniform for daily classes',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425055/SPC/images/real-work-7.jpg',
    category: 'Community & Assemblies',
    title: 'Family & Mothers Support Drive',
    alt: 'Mothers and young children gathered together receiving clothing and family essentials in Bhavnagar',
  },
  {
    src: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425056/SPC/images/real-work-9.jpg',
    category: 'Classroom & Learning',
    title: 'School Enrollment in Action',
    alt: 'Group of newly enrolled children standing inside the school corridor ready for their class schedule',
  },
]

export const galleryFilters = [
  'All',
  'Classroom & Learning',
  'School Supplies',
  'Rehabilitation & Campus',
  'Community & Assemblies',
]

export const founder = {
  name: 'Puja Pandit Jani',
  role: 'Founder & Managing Trustee',
  titles: 'Gold Medalist Painting Artist â€¢ National Iconic Woman (2019) â€¢ Nari Ratna Awardee (2017)',
  bio: 'Daughter of respected educator and social reformer Late Arvindbhai Pandit. Continuing her familyâ€™s legacy of public service, she initiated the mission to make Bhavnagar free of child begging. Her grassroots model has rehabilitated 82+ children into formal schooling and garnered commendation from Gujarat Home Minister Harsh Sanghavi and Prime Minister Narendra Modi.',
  image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425062/SPC/news-articles/article-8.jpg',
  address: 'Bhavnagar, Gujarat',
  phone: '7211112411',
}

export type NewsArticle = {
  id: string
  titleGujarati: string
  titleEnglish: string
  publication: string
  date?: string
  badge: string
  summary: string
  image: string
  category: 'Divya Bhaskar' | 'Gujarat Chhaya' | 'Saurashtra Aaspas' | 'Regional Press'
}

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-divya-bhaskar-ahmedabad',
    titleGujarati: '82 àª¬àª¾àª³àª•à«‹àª¨à«‡ àª­àª¿àª•à«àª·àª¾àªµà«ƒàª¤à«àª¤àª¿àª®àª¾àª‚àª¥à«€ àª¹àªŸàª¾àªµà«€ àª¶àª¾àª³àª¾àª®àª¾àª‚ àª­àª£àª¤àª¾àª‚ àª•àª°à«àª¯àª¾ : àª­àª¾àªµàª¨àª—àª°àª¨à«€ àª¦à«€àª•àª°à«€àª àª¶àª°à«‚ àª•àª°à«àª¯à«àª‚ àª¬àª¾àª² àª­àª¿àª•à«àª·à«àª• àª®à«àª•à«àª¤àª¿ àª…àª­àª¿àª¯àª¾àª¨',
    titleEnglish: '82 Children Rescued from Begging and Enrolled into School: Bhavnagarâ€™s Daughter Leads Transformative Movement',
    publication: 'Divya Bhaskar (àª¦àª¿àªµà«àª¯ àª­àª¾àª¸à«àª•àª°) â€” Monday Positive',
    date: 'Ahmedabad Edition',
    badge: '82 Children Milestone',
    summary:
      'Front-page coverage on Divya Bhaskarâ€™s Monday Positive. Highlights Puja Pandit Janiâ€™s comprehensive model providing clean drinking water, uniforms, teachers, and rickshaw transportation to children. Gujarat Home Minister Harsh Sanghavi praised the initiative and recommended its implementation at the state level.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425060/SPC/news-articles/article-5.jpg',
    category: 'Divya Bhaskar',
  },
  {
    id: 'news-gujarat-chhaya-law',
    titleGujarati: 'àª•à«‹àªˆ àªªàª£ àª¬àª¾àª³àª• àª­à«€àª•à«àª·àª¾ àª®àª¾àª‚àª—àª¤à«‹ àªœ àª¨ àª¹à«‹àªµà«‹ àªœà«‹àªˆàª, àª•àª¾àª¯àª¦à«‹ àª¬àª¨àª¾àªµà«‹ : àªªà«‚àªœàª¾ àªªàª‚àª¡àª¿àª¤ àªœàª¾àª¨à«€',
    titleEnglish: 'No Child Should Ever Have to Beg, Make Strong Laws: Exclusive Interview with Founder Puja Pandit Jani',
    publication: 'Gujarat Chhaya (àª—à«àªœàª°àª¾àª¤ àª›àª¾àª¯àª¾)',
    date: 'Exclusive Feature',
    badge: 'Founder Interview',
    summary:
      'Full-page interview with founder Puja Pandit Jani advocating for strong legal protections against child begging, structured police coordination, parental livelihood support, and a nationwide drive against child exploitation.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425062/SPC/news-articles/article-8.jpg',
    category: 'Gujarat Chhaya',
  },
  {
    id: 'news-gujarat-chhaya-father-legacy',
    titleGujarati: 'àªàª• àª¸àª®àª¾àªœ àª¸à«àª§àª¾àª°àª• àª¶àª¿àª•à«àª·àª•àª¨à«€ àª¦àª¿àª•àª°à«€, àª¨àª¾àª® àªàª¨à«àª‚ àªªà«‚àªœàª¾ àªªàª‚àª¡àª¿àª¤',
    titleEnglish: 'Daughter of a Social Reformer Teacher, Her Name is Puja Pandit',
    publication: 'Gujarat Chhaya (àª—à«àªœàª°àª¾àª¤ àª›àª¾àª¯àª¾)',
    date: 'Special Edition',
    badge: 'Inspiring Legacy',
    summary:
      'Traces the inspirational roots back to 1982 when her father Arvindbhai Pandit established a village school in Vikliya. Highlights Prime Minister Narendra Modiâ€™s appreciation letter and recognition of Puja Janiâ€™s humanitarian artistry and mission.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425059/SPC/news-articles/article-3.jpg',
    category: 'Gujarat Chhaya',
  },
  {
    id: 'news-divya-bhaskar-bhavnagar',
    titleGujarati: 'àª­àª¾àªµàª¨àª—àª°àª¨à«€ àª¦à«€àª•àª°à«€àª¨àª¾ àªªà«àª°à«‹àªœà«‡àª•à«àªŸàª¨à«àª‚ àª°àª¾àªœà«àª¯àª•àª•à«àª·àª¾àª àª•àª°àª¾àª¯à«‡àª²à«àª‚ àª…àª®àª²à«€àª•àª°àª£',
    titleEnglish: 'State-Level Recognition and Implementation of Bhavnagarâ€™s Child Beggar-Free Project',
    publication: 'Divya Bhaskar (àª¦àª¿àªµà«àª¯ àª­àª¾àª¸à«àª•àª°)',
    date: 'Bhavnagar Edition',
    badge: 'State Recognition',
    summary:
      'Details the step-by-step methodology: police coordination with B-Division PI Anand Desai and Lady Constable Chetna Jani, child documentation, parental counseling, and school transport assistance.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425061/SPC/news-articles/article-6.jpg',
    category: 'Divya Bhaskar',
  },
  {
    id: 'news-saurashtra-aaspas',
    titleGujarati: 'àªªà«‚àªœàª¾ àªœàª¾àª¨à«€ : àª­àª¾àªµàª¨àª—àª°àª¨à«€ àª† àª¯à«àªµàª¤à«€ àª­àª¿àª•à«àª·à«àª• àª¬àª¾àª³àª•à«‹àª¨à«‡ "àª¸à«àªµàªšà«àª›" àª°àª¾àª–àªµàª¾ àª…àª­àª¿àª¯àª¾àª¨ àª›à«‡àª¡à«‡ àª›à«‡',
    titleEnglish: 'Puja Jani: Young Woman from Bhavnagar Launches Campaign for Health and Dignity of Beggar Children',
    publication: 'Saurashtra Aaspas (àª¸à«Œàª°àª¾àª·à«àªŸà«àª° àª†àª¸àªªàª¾àª¸)',
    date: 'Humanitarian Profile',
    badge: 'National Awardee',
    summary:
      'Profiles Gold Medalist Artist and National Iconic Woman awardee Puja Pandit Janiâ€™s early initiative "Harsharvind Group" and street-level drives ensuring clean clothes, hygiene, medical care, and food for street children.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425057/SPC/news-articles/article-1.jpg',
    category: 'Saurashtra Aaspas',
  },
  {
    id: 'news-tribute-initiative',
    titleGujarati: 'àª­àª¾àªµàª¨àª—àª°àª®àª¾àª‚ àª¬àª¾àª³-àª­àª¿àª•à«àª·à«àª• àª®à«àª•à«àª¤ àª…àª­àª¿àª¯àª¾àª¨ : àªªàª¿àª¤àª¾àª¨à«‡ àª¶à«àª°àª¦à«àª§àª¾àª‚àªœàª²àª¿ àª†àªªàªµàª¾ àª¦à«€àª•àª°à«€àª¨à«€ àª†àª—àªµà«€ àªªàª¹à«‡àª²',
    titleEnglish: 'Child Beggar-Free Movement in Bhavnagar: Unique Initiative by Daughter Puja Pandit Jani',
    publication: 'Regional Press Bhavnagar',
    date: 'Field Report',
    badge: 'Fatherâ€™s Tribute',
    summary:
      'Report on the grassroots intervention across Bhavnagarâ€™s Aatabhai Chowk, Gadhediya Field, Tilaknagar, and Balhanuman areas, successfully preventing child labor and petty crime through education.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425058/SPC/news-articles/article-2.jpg',
    category: 'Regional Press',
  },
  {
    id: 'news-methodology-framework',
    titleGujarati: 'àª†àª°à«àªŸàª¿àª¸à«àªŸ àªªà«‚àªœàª¾ àªªàª‚àª¡àª¿àª¤-àªœàª¾àª¨à«€àª¨à«àª‚ àª®àª¾àª¨àªµàª¸à«‡àªµàª¾ àª…àª­àª¿àª¯àª¾àª¨ àª…àª¨à«‡ àª…àª®àª²à«€àª•àª°àª£ àªªàª—àª²àª¾àª‚',
    titleEnglish: 'Operational Framework: How 82+ Children Were Successfully Integrated into Mainstream Schooling',
    publication: 'Divya Bhaskar Special Report',
    date: 'Analytical Report',
    badge: 'Action Framework',
    summary:
      'An analytical breakdown of the 4 pillar action plan: Police Department Alignment, Parental Economic Support (Pushcarts/Vending), Official School Enrollment & Aadhaar ID Documentation, and Transportation & Hygiene.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425062/SPC/news-articles/article-7.jpg',
    category: 'Divya Bhaskar',
  },
  {
    id: 'news-full-page-bhavnagar',
    titleGujarati: 'àª­àª¾àªµàª¨àª—àª°àª®àª¾àª‚ àª¬àª¾àª³-àª­àª¿àª•à«àª·à«àª• àª®à«àª•à«àª¤ àª…àª­àª¿àª¯àª¾àª¨àª¨à«€ àªµàª¿àª¸à«àª¤à«ƒàª¤ àª¸àª«àª³àª¤àª¾',
    titleEnglish: 'Comprehensive Media Feature on the Transformation of Bhavnagarâ€™s Street Children',
    publication: 'Gujarat Regional Press',
    date: 'Community Report',
    badge: 'Citywide Impact',
    summary:
      'Full-page documentation highlighting citizen involvement, teacher dedication, and the reduction of street begging across major crossroads in Bhavnagar.',
    image: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425060/SPC/news-articles/article-4.jpg',
    category: 'Regional Press',
  },
]

export const donationTiers = [
  { amount: 500, label: '\u20B9500', note: 'Learning materials for a child' },
  { amount: 1000, label: '\u20B91,000', note: 'Support for ongoing outreach' },
  { amount: 2500, label: '\u20B92,500', note: 'Help a family through a transition' },
  { amount: 5000, label: '\u20B95,000', note: 'Sustained support for a child\u2019s journey' },
]

export const transparencyCards = [
  {
    title: 'Our Mission',
    body: 'A clear, single purpose: helping children move away from begging and toward education and dignity.',
  },
  {
    title: 'How We Work',
    body: 'Identify, understand, support, educate and empower \u2014 a step-by-step approach rooted in the community.',
  },
  {
    title: 'Where Your Support Goes',
    body: 'Support is directed toward outreach, education access and family guidance in Bhavnagar.',
  },
  {
    title: 'Reports',
    body: 'Activity summaries and reports will be published here as they become available.',
    pending: true,
  },
  {
    title: 'Financial Transparency',
    body: 'Financial information will be shared here once verified and approved by the organization.',
    pending: true,
  },
  {
    title: 'Registration & Compliance',
    body: 'Registration details and any applicable tax-benefit information will appear here once verified.',
    pending: true,
  },
]

// Events use real dates/locations once provided. These are structured
// placeholders the team can edit or replace.
export const events = [
  {
    date: 'Ongoing',
    title: 'Community Outreach â€” Bhavnagar',
    location: 'Bhavnagar, Gujarat',
    body: 'Regular outreach connecting with children and families across the city.',
  },
  {
    date: 'Ongoing',
    title: 'Learning Support Sessions',
    location: 'Community Spaces, Bhavnagar',
    body: 'Guided learning sessions helping children build confidence and skills.',
  },
  {
    date: 'Upcoming',
    title: 'Awareness Drive',
    location: 'To be announced',
    body: 'Raising awareness on child begging and the importance of education.',
  },
]

export const volunteerInterests = [
  'Education & Tutoring',
  'Community Outreach',
  'Awareness Campaigns',
  'Events & Logistics',
  'Content & Social Media',
  'Wherever Needed',
]

export const contactReasons = [
  'General Enquiry',
  'Volunteering',
  'Donations',
  'Partnership',
  'Media',
  'Other',
]
