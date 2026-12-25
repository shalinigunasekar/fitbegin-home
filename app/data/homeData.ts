export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'trainer' | 'nutrition' | 'instruments' | 'shower' | 'locker' | 'community';
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  iconKey: 'growth' | 'revenue';
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  bgColor: string;
  curveVariant: 'leftDip' | 'rightRise';
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  alt: string;
  theme: 'pink' | 'peach' | 'mint';
  rating: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date?: string;
  excerpt?: string;
  image?: string;
  alt?: string;
  content: string;
}

export interface FunctionalPillar {
  id: string;
  title: string;
  movement: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Blog', href: '#blog' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_STATS = [
  { value: '500+', label: 'MEMBERS' },
  { value: '50+', label: 'TRAINERS' },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'trainer',
    title: '1 - 1 Functional Coaching',
    description:
      'Personalized coaching focused on how your body moves in real life—improving posture, strength, and joint control.',
    iconKey: 'trainer',
  },
  {
    id: 'nutrition',
    title: 'Nutrition & Diet Plan',
    description:
      'Practical meal plans tailored to your weight loss, muscle gain, lifestyle, and daily energy goals.',
    iconKey: 'nutrition',
  },
  {
    id: 'instruments',
    title: 'Functional Gear & Turf',
    description:
      'Kettlebells, battle ropes, sleds, barbells, and smart tracking equipment built for full-body movement.',
    iconKey: 'instruments',
  },
  {
    id: 'shower',
    title: 'Shower Facility',
    description:
      'Clean, private, and fully equipped showers with hot water and fresh amenities after intense bootcamp sessions.',
    iconKey: 'shower',
  },
  {
    id: 'locker',
    title: 'Personal Locker',
    description:
      'Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.',
    iconKey: 'locker',
  },
  {
    id: 'community',
    title: 'Bootcamp Community',
    description:
      'Train for life with supportive teammates, high-energy group bootcamps, and certified fitness coaches.',
    iconKey: 'community',
  },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'growth',
    title: 'Movement Quality',
    description: 'Train your body for how it moves in real life—not just how it looks.',
    iconKey: 'growth',
  },
  {
    id: 'revenue',
    title: 'Real Results',
    description: 'Build core stability, mobility, stamina, and injury-free strength.',
    iconKey: 'revenue',
  },
];

export const FUNCTIONAL_PILLARS: FunctionalPillar[] = [
  {
    id: 'squat-hinge',
    title: 'Squat & Hinge',
    movement: 'Lower-Body Power',
    description:
      'Strengthen legs, hips, and lower back for effortless lifting, climbing stairs, and everyday movement.',
  },
  {
    id: 'push-pull',
    title: 'Push & Pull',
    movement: 'Upper-Body Balance',
    description:
      'Build balanced chest, shoulder, and back strength using multi-joint presses, rows, and cable work.',
  },
  {
    id: 'carry-core',
    title: 'Carry & Rotation',
    movement: 'Core Stability',
    description:
      'Protect your spine and boost grip strength with loaded carries, planks, and rotational athletic drills.',
  },
  {
    id: 'mobility-cardio',
    title: 'Mobility & Conditioning',
    movement: 'Endurance & Recovery',
    description:
      'Improve flexibility, joint range of motion, and heart-rate stamina so daily life feels lighter.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'personal-training',
    title: 'Functional Training',
    summary:
      'Compound multi-joint workouts designed around squats, lunges, presses, and carries to improve everyday strength and biomechanics.',
    image: '/images/service-personal-training.png',
    alt: 'Personal trainer coaching a client during functional strength training',
    bgColor: '#e2f291',
    curveVariant: 'leftDip',
  },
  {
    id: 'assessments',
    title: 'Fitness Assessments',
    summary:
      'Movement screening, body composition tracking, and mobility benchmarks to build a safe, personalized training plan.',
    image: '/images/service-assessments.png',
    alt: 'Fitness smartwatch displaying workout split timer',
    bgColor: '#b5dceb',
    curveVariant: 'rightRise',
  },
  {
    id: 'group-classes',
    title: 'Fitness Bootcamps',
    summary:
      'High-energy group classes combining HIIT conditioning, kettlebells, agility drills, and team motivation.',
    image: '/images/service-group-classes.png',
    alt: 'Members participating in a group fitness bootcamp class',
    bgColor: '#cfb8f2',
    curveVariant: 'rightRise',
  },
  {
    id: 'nutrition-coaching',
    title: 'Weight & Nutrition Coaching',
    summary:
      'Sustainable weight loss and muscle gain coaching with balanced meal guidance and weekly progress check-ins.',
    image: '/images/service-nutrition.png',
    alt: 'Woman enjoying a fresh balanced nutrition bowl',
    bgColor: '#ffb1b3',
    curveVariant: 'rightRise',
  },
];

export const CLUB_GALLERY = [
  {
    src: '/images/club-gym-1.png',
    alt: 'Modern cable crossover and strength training machines',
  },
  {
    src: '/images/club-gym-2.png',
    alt: 'Athlete training on seated press equipment',
  },
  {
    src: '/images/club-gym-3.png',
    alt: 'Spacious indoor gym floor with cardio and rack zones',
  },
  {
    src: '/images/club-gym-4.png',
    alt: 'Free weights and power rack station inside FitBegin',
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: 'alex-carter',
    name: 'Alex Carter',
    role: 'Functional Strength Coach',
    specialty: 'Compound barbell training, posture alignment, and injury prevention.',
    image: '/images/trainer-alex.png',
    alt: 'Alex Carter, Functional Strength Coach at FitBegin',
  },
  {
    id: 'iron-zen',
    name: 'Iron Zen',
    role: 'Mobility & Conditioning Coach',
    specialty: 'Functional conditioning, core stability, and kettlebell circuits.',
    image: '/images/trainer-iron.png',
    alt: 'Iron Zen, Mobility and Conditioning Coach',
  },
  {
    id: 'flex-fuel',
    name: 'FlexFuel',
    role: 'Bootcamp & Cardio Coach',
    specialty: 'Metabolic endurance, sprint mechanics, and heart-rate zone training.',
    image: '/images/trainer-flex.png',
    alt: 'FlexFuel, Bootcamp and Cardio Coach at FitBegin',
  },
  {
    id: 'andy-joy',
    name: 'Andy Joy',
    role: 'Transformation Coach',
    specialty: 'Lean muscle building, body recomposition, and sustainable strength.',
    image: '/images/trainer-andy.png',
    alt: 'Andy Joy, Transformation Coach at FitBegin',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'celia-almeda',
    name: 'Celia Almeda',
    role: 'Corporate Professional',
    quote:
      '" Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the functional bootcamp classes keep me energized every day! "',
    avatar: '/images/testimonial-celia.png',
    alt: 'Portrait of Celia Almeda',
    theme: 'pink',
    rating: 5,
  },
  {
    id: 'caleb-hart',
    name: 'Caleb Hart',
    role: 'Fitness Enthusiast',
    quote:
      '" The strength and conditioning program here took my performance to the next level. My posture, stamina, and confidence have improved dramatically! "',
    avatar: '/images/testimonial-caleb.png',
    alt: 'Portrait of Caleb Hart',
    theme: 'peach',
    rating: 5,
  },
  {
    id: 'harper-quinn',
    name: 'Harper Quinn',
    role: 'Homemaker',
    quote:
      '" I love how clean and welcoming the studio is. Every exercise feels purposeful—carrying groceries, climbing stairs, and staying active at home feel effortless now. "',
    avatar: '/images/testimonial-harper.png',
    alt: 'Portrait of Harper Quinn',
    theme: 'mint',
    rating: 5,
  },
];

export const FEATURED_BLOG: BlogArticle = {
  id: 'compound-vs-isolation',
  title: 'COMPOUND VS. ISOLATION EXERCISES: BENEFITS AND HOW TO USE THEM',
  category: 'Functional Training',
  date: '22 Feb',
  image: '/images/blog-featured.png',
  alt: 'Athlete performing a seated full-body hamstring stretch',
  content:
    'Compound exercises recruit multiple joints and muscle groups at once—giving you stronger real-life movement, higher calorie burn, and better core stability.',
};

export const RUNNING_BLOG: BlogArticle = {
  id: 'start-functional-fitness',
  title: 'TRAIN FOR LIFE: HOW TO START FUNCTIONAL FITNESS SAFELY',
  category: 'Mobility',
  excerpt:
    'Functional training builds strength for real-world movement—squatting, reaching, pulling, and carrying—so your body feels stronger both inside and outside the gym ...',
  content:
    'Begin with bodyweight squats, lunges, planks, and resistance-band rows three days a week, focusing on smooth control before adding heavier weights.',
};

export const RUNNING_LINKS = [
  { id: 'func-1', label: '10 BEST FUNCTIONAL STRENGTH EXERCISES YOU SHOULD TRY' },
  { id: 'func-2', label: 'HOW TO BUILD MUSCLE: STEP-BY-STEP WORKOUT PLAN' },
];

export const LAZINESS_BLOG: BlogArticle = {
  id: 'overcoming-laziness-sports',
  title: 'OVERCOMING LAZINESS IN SPORTS & DAILY TRAINING',
  category: 'Life Style',
  image: '/images/blog-laziness.png',
  alt: 'Woman runner wearing a blue visor sprinting forward',
  content:
    'Replace motivation guesswork with friction-free habits: schedule training blocks like meetings, lay out gear early, and commit to a 10-minute warm-up rule.',
};

export const ATHLETIC_BLOG: BlogArticle = {
  id: 'athletic-training-hard-styles',
  title: 'ATHLETIC TRAINING: MULTI-JOINT MOVEMENTS FOR REAL STRENGTH',
  category: 'Strength & Conditioning',
  image: '/images/blog-athletic.png',
  alt: 'Athlete performing an inverted core and mobility stretch',
  content:
    'Structured athletic blocks combine mobility, rotational power, and controlled tempo to build resilient strength across every plane of motion.',
};

export const BLOG_CATEGORIES = [
  'Functional Training',
  'Strength & Conditioning',
  'Mobility & Rehab',
  'Fitness Bootcamp',
  'Weight Loss',
  'Muscle Gain',
  'Nutrition & Diet',
  'Healthy Lifestyle',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What are functional fitness gyms?',
    answer:
      'Functional fitness gyms focus on exercises that train your muscles to work together for everyday activities—like lifting, bending, pushing, pulling, and climbing—rather than isolating only one muscle at a time.',
  },
  {
    id: 'faq-2',
    question: 'What is the meaning of functional exercise?',
    answer:
      'Functional exercise uses multi-joint, compound movements (such as squats, lunges, presses, rows, and loaded carries) to build strength, balance, core stability, and mobility for real life.',
  },
  {
    id: 'faq-3',
    question: 'How is functional training different from traditional gym machines?',
    answer:
      'Traditional machines lock you into one fixed path. Functional training uses free weights, kettlebells, bodyweight, and cables so your stabilizer muscles, posture, and coordination improve together.',
  },
  {
    id: 'faq-4',
    question: 'Is functional fitness safe for beginners?',
    answer:
      'Yes! Every workout starts with a movement assessment and scales to your current fitness level. Our certified coaches guide your form step by step to keep joints safe.',
  },
  {
    id: 'faq-5',
    question: 'How many days a week should I train?',
    answer:
      'Most members see great progress training 3 to 4 days per week—mixing functional strength sessions, group bootcamps, and active mobility recovery.',
  },
];

export const FOOTER_EXPLORE = [
  { label: 'Functional Training', href: '#services' },
  { label: 'Top Facilities', href: '#facilities' },
  { label: 'Our Trainers', href: '#trainers' },
  { label: 'FAQ', href: '#faq' },
];

export const FOOTER_COMPANY = [
  { label: 'About Us', href: '#about' },
  { label: 'Member Stories', href: '#testimonials' },
  { label: 'Fitness Blog', href: '#blog' },
  { label: 'Book a Free Trial', href: '#home' },
];