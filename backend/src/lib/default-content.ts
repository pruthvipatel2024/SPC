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

export type GalleryImage = {
  src: string
  category: string
  title: string
  alt: string
}

export const defaultVideoStories: VideoStory[] = [
  {
    id: 'street-outreach',
    title: 'From Streets to School: Direct Field Outreach',
    subtitle: 'Meeting children at traffic intersections and opening the doorway to education',
    category: 'Ground Outreach',
    badge: 'Field Work',
    location: 'Crossroads & Slums of Bhavnagar, Gujarat',
    situation: 'Children spending long hours seeking coins at busy traffic junctions.',
    intervention:
      'Dedicated outreach workers holding empathetic family dialogues and securing school enrollments.',
    outcome: 'A daily routine built around books and learning rather than the street.',
    quote:
      'Behind every child we meet on the street is a story, a family, and a future waiting to be supported.',
    description:
      'On-the-ground documentation as our team connects directly with vulnerable children and families across Bhavnagar, guiding parents away from begging and providing immediate pathways to formal schooling.',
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
    intervention:
      'District Collector IAS Manish Bansal reviews the field methodology and applauds the trustâ€™s rehabilitation work.',
    outcome:
      'Strengthened administrative support and citywide encouragement for making Bhavnagar child beggar-free.',
    quote:
      'Connecting children from the streets into classrooms creates lasting transformation for our society.',
    description:
      'The Collector of Bhavnagar, IAS Manish Bansal, officially commends and encourages the mission and vision of Shree Padm Charitable Trust and founder Puja Pandit Jani for rehabilitating street children into formal education.',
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
    intervention:
      'The Inspector General of Police (IG), Bhavnagar Range, delivers an official address supporting the trustâ€™s mission.',
    outcome:
      'Enhanced police collaboration and heightened public vigilance against child exploitation.',
    quote:
      'A combined effort between law enforcement, charitable trusts, and citizens ensures every child belongs in school, not on the road.',
    description:
      'The Inspector General of Police (IG) of Bhavnagar delivers an official address informing and encouraging the mission and vision of Shree Padm Charitable Trust, urging collective public support.',
    src: 'https://res.cloudinary.com/tq2wjk5s/video/upload/f_auto,q_auto:good/v1797425076/SPC/videos/story-ig-bhavnagar.mp4',
    poster: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425049/SPC/images/poster-ig-bhavnagar.jpg',
    durationLabel: 'Full Video',
  },
]

export const defaultGalleryImages: GalleryImage[] = [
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
