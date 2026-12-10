// Resolved in priority order so the sitemap, robots.txt, canonical URLs, and
// OG tags always point at the real host:
//   1. NEXT_PUBLIC_SITE_URL         — set this once a custom domain is live
//   2. VERCEL_PROJECT_PRODUCTION_URL — stable production domain on Vercel
//   3. VERCEL_URL                    — per-deployment URL (preview builds)
//   4. localhost                     — local development
// Without this chain a deployed build would advertise localhost to crawlers.
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const site = {
  name: "Oxford Public School",
  place: "Kotulpur",
  tagline: "Kotulpur · C.B.S.E.",
  strapline:
    "Inspiring excellence through quality education.\nDiscover the joy of learning",
  email: "oxfordpublicschoolkotulpur@gmail.com",
  phone: "+91 94349 67205",
  phoneLink: "+919434967205",
  officeHours: "Monday to Saturday, 10:00 a.m. – 5:00 p.m.",
  whatsapp: "919434967205",
  address: "Mill More, Opposite Bireshwar Cold Store, Kotulpur, Bankura, West Bengal 722141",
  facebook: "https://www.facebook.com/oxford.kotulpur/",
  mapUrl: "https://maps.app.goo.gl/QwM4t5GJwqyL46GK6",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.4082713076573!2d87.60730129999999!3d23.0087771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f821958ef1e015%3A0x224bdc89af88e783!2sOXFORD%20PUBLIC%20SCHOOL!5e0!3m2!1sen!2sin!4v1786654214581!5m2!1sen!2sin",
};

export const motto = {
  title: "Discover the Joy of Learning",
  paragraphs: [
    "Learning is a lifelong journey filled with curiosity, creativity, imagination, and discovery. Our motto reflects our belief that every child learns best in an environment that inspires happiness, confidence, and meaningful engagement.",
    "At Oxford Public School, we encourage students to ask questions, think independently, solve problems creatively, and develop a lifelong love for learning. We strive to create an atmosphere where education becomes an enjoyable experience that nurtures academic excellence, character, and personal growth.",
  ],
};

// NOTE: Placeholder interpretation of the emblem — please review and replace
// with the school's own official wording before publishing.
export const logoIntro =
  "Every element of our emblem carries meaning. Together they express what Oxford Public School stands for — knowledge pursued with discipline, and learning that liberates.";

export const logoMeaning = [
  {
    element: "The Open Book",
    description:
      "At the heart of the emblem, the open book represents knowledge freely offered and the foundation on which every other achievement is built.",
  },
  {
    element: "The Rising Sun",
    description:
      "Its rays break behind the book as a new day begins — the dawn of understanding, and the promise each child carries into the classroom.",
  },
  {
    element: "The Pen Nib",
    description:
      "Poised at the centre of the open pages, the nib stands for scholarship and self-expression — every student writing their own future.",
  },
  {
    element: "The Laurel Wreath",
    description:
      "Encircling the crest, the laurel is the ancient mark of honour and merit, framing our belief that excellence is earned through steady effort.",
  },
  {
    element: "The Seven Stars",
    description:
      "A crown of seven stars — one bright centre flanked by four on either side — represents aspiration, and the guidance that keeps young learners on course.",
  },
  {
    element: "Navy & Crimson",
    description:
      "Navy speaks of discipline, trust, and steadiness; crimson of energy, warmth, and the courage to begin. Together they set the tone of school life.",
  },
];

export const welcomeParagraphs = [
  "Welcome to Oxford Public School, where every child is valued, every dream is nurtured, and every achievement is celebrated. We believe that education is not simply about preparing students for examinations—it is about preparing them for life. Our mission is to inspire young minds with knowledge, strengthen them with values, and empower them with the confidence to shape a brighter future. As a co-educational English medium institution, we are committed to providing a safe, inclusive, and stimulating learning environment where curiosity is encouraged, creativity is celebrated, and excellence becomes a way of life. Every child is guided with care, compassion, and respect, enabling them to discover their unique potential and grow into confident, responsible, and compassionate individuals.",
  "At Oxford Public School, learning extends beyond the classroom. Through academic excellence, character education, co-curricular experiences, and a culture of integrity, we nurture not only capable learners but also thoughtful leaders and responsible citizens who are prepared to make a meaningful contribution to society.",
  "Guided by our timeless motto, \"सा विद्या या विमुक्तये\" (True Knowledge Is That Which Liberates), we remain committed to providing an education that enlightens the mind, strengthens character, and inspires a lifelong love for learning. At Oxford Public School, we don't just educate minds—we shape character, inspire dreams, and empower every child to discover the joy of learning and the confidence to create a better tomorrow.",
];

// Leadership messages, as supplied by the school. Short enough to show in full
// on the homepage — no truncation, no separate page.
//
// TODO: portraits at public/images/leadership/{headmistress,manager}.jpg
// (a placeholder renders until those files exist).
export const leadership = [
  {
    slug: "headmistress",
    deskTitle: "From the Headmistress's desk",
    photo: "/images/leadership/headmistress.jpg",
    salutation: "Dear Parents and Students,",
    message: [
      "At Oxford Public School, education means nurturing the mind, heart, and character. Each child is unique, and we guide them with care, compassion, and creativity. Through joyful learning and strong values, we strive to build confident, kind, and capable learners.",
    ],
    valediction: "Warm regards",
    name: "Ms. Triparna Sardar",
    designation: "Headmistress, Oxford Public School",
  },
  {
    slug: "manager",
    deskTitle: "From the Manager's desk",
    photo: "/images/leadership/manager.jpg",
    salutation: "Dear Parents and Guardians,",
    message: [
      "It is my pleasure to welcome you to Oxford Public School. Our vision is to provide a safe and nurturing environment where children grow in knowledge and character. We uphold high educational standards with a modern approach rooted in traditional values.",
    ],
    valediction: "Sincerely",
    name: "Mr. Radhashyam Mondal",
    designation: "Manager, Oxford Public School",
  },
];

export const visionText =
  "To become a center of excellence in education by nurturing confident, compassionate, innovative, and responsible global citizens who are equipped with knowledge, values, creativity, leadership skills, and a lifelong passion for learning.";

export const missionPoints = [
  "To provide quality education in a safe, caring, and inclusive environment.",
  "To build strong academic foundations through meaningful learning experiences.",
  "To encourage critical thinking, creativity, and problem-solving skills.",
  "To promote discipline, honesty, integrity, empathy, and respect.",
  "To foster leadership, teamwork, and effective communication.",
  "To integrate technology with modern teaching and learning practices.",
  "To nurture physical fitness, emotional well-being, and environmental awareness.",
  "To prepare students for higher education and future opportunities with confidence and competence.",
];

// Lead paragraph [0] is reused as the About page hero description and as the
// homepage "About the school" excerpt — keep it self-contained.
export const aboutIntroParagraphs = [
  "Oxford Public School is established, managed, and maintained by SEWA Trust. The Trust oversees the school's governance, administration, and long-term development, and its guidance shapes how the school is run day to day — disciplined in its systems, caring in its classrooms, and steady in its commitment to value-based education.",
  "Under the Trust's stewardship, the school is held to standards that go beyond academics alone. Transparent administration, well-maintained facilities, a safe campus, and the welfare of both students and staff are treated as responsibilities of the institution rather than afterthoughts.",
  "Guided by these principles, Oxford Public School is committed to providing an enriching learning environment where academic excellence, character formation, discipline, and holistic development are equally valued. We believe that education extends beyond the classroom—it is a transformative journey that nurtures intellectual curiosity, critical thinking, creativity, leadership, and a deep sense of social responsibility.",
  "With dedicated educators, innovative teaching methodologies, technology-enabled classrooms, and a safe, inclusive learning environment, we empower every student to discover their unique potential and develop the confidence, knowledge, and values required to thrive in an ever-changing world.\n" +
  "At Oxford Public School, we are committed to nurturing lifelong learners, responsible citizens, and compassionate leaders who uphold the highest standards of integrity, excellence, and service to society.",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admission", label: "Admission" },
  { href: "/notice-board", label: "Notice Board" },
  { href: "/important-dates", label: "Important Dates" },
  { href: "/co-curricular", label: "Co-curricular Activities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/career", label: "Career" },
];

export const primaryNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admission", label: "Admission" },
];

export const schoolLifeLinks = [
  { href: "/notice-board", label: "Notice Board" },
  { href: "/important-dates", label: "Important Dates" },
  { href: "/co-curricular", label: "Co-curricular Activities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
];

export const contactNavLink = { href: "/contact", label: "Contact" };

export const stats = [
  { label: "Instruction & materials", value: "English Medium \n(A co-ed school)" },
  { label: "Curriculum aligned", value: "C.B.S.E." },
  { label: "Core age focus", value: "Pre-primary to Primary Years" },
  { label: "Campus", value: "Kotulpur" },
];

export const academicStages = [
  {
    stage: "Stage 01",
    title: "Foundational Literacy & Numeracy",
    description:
      "Reading, writing and number sense built through daily practice and clear feedback.",
  },
  {
    stage: "Stage 02",
    title: "C.B.S.E.-Aligned Core Subjects",
    description:
      "English medium instruction mapped to the C.B.S.E. curriculum at every grade.",
  },
  {
    stage: "Stage 03",
    title: "STEM / STEAM Activities",
    description:
      "Hands-on experiments and projects that build curiosity and problem-solving early.",
  },
];

export const coCurricular = [
  {
    tag: "art & craft",
    title: "Art & Craft",
    description:
      "Colour, texture, and hands-on making that builds fine motor skill and self-expression.",
  },
  {
    tag: "sports",
    title: "Sports",
    description:
      "Daily physical activity and friendly competition that builds fitness and teamwork.",
  },
  {
    tag: "cultural program",
    title: "Cultural Program",
    description:
      "Music, dance, and recitation that give every child a stage to grow in confidence.",
  },
  {
    tag: "co-curricular activities",
    title: "Co-curricular activities",
    description:
      "Music, dance, and recitation that give every child a stage to grow in confidence.",
  },
];

// Homepage "Learning beyond textbooks" grid — gallery category tiles. Each tile
// shows the first/cover image of its category and links through to that
// category's gallery. Kept separate from `coCurricular` (which drives
// /co-curricular) because this set is broader — it spans academics and faculty.
//
// Tile covers are read automatically from the first image in each category
// folder (see lib/gallery.ts) — nothing to update here when photos are added.
// Faculties links to its own page; the rest open the combined gallery with
// their own category sorted to the top.
export const learningAreas = [
  {
    slug: "sports",
    title: "Sports",
    description: "Daily physical activity, games, and friendly competition.",
    href: "/gallery/sports",
  },
  {
    slug: "cultural-program",
    title: "Cultural Program",
    description: "Music, dance, and recitation on a stage of their own.",
    href: "/gallery/cultural-program",
  },
  {
    slug: "academic",
    title: "Academic",
    description: "Classroom learning mapped to the C.B.S.E. curriculum.",
    href: "/gallery/academic",
  },
  {
    slug: "co-curricular",
    title: "Co-curricular Activities",
    description: "Clubs and hands-on sessions beyond the syllabus.",
    href: "/gallery/co-curricular",
  },
  {
    slug: "activities",
    title: "Activities",
    description: "School life, celebrations, and special days through the year.",
    href: "/gallery/activities",
  },
  {
    slug: "faculties",
    title: "Faculties",
    description: "The teachers and staff who guide every child.",
    href: "/about",
  },
];

export const team = [
  {
    role: "Manager",
    title: "Governance & Direction",
    description:
      "Represents SEWA Trust in the running of the school, overseeing administration, infrastructure, and long-term development so that teaching stays the focus of everyone else's day.",
  },
  {
    role: "Headmistress & Academic Co-ordinator",
    title: "Academic Leadership & Curriculum Support",
    description:
      "Guides learning culture, classroom excellence, and student well-being, and supports teachers with lesson planning and evaluation aligned to C.B.S.E. expectations.",
  },
  {
    role: "Teaching Faculty",
    title: "Bilingual Teaching",
    description:
      "Teach in English with Bengali support, so children follow a concept in the language they think in before they express it in the language they are learning.",
  },
  {
    role: "Secretary",
    title: "Admin & Support",
    description:
      "Handles office operations, admissions enquiries, records, and parent communication, keeping families and staff well supported through the year.",
  },
];

export const testimonials = [
  {
    quote:
      "My child has become more confident and disciplined. The teachers communicate clearly and help us track progress.",
    author: "Parent",
  },
  {
    quote:
      "Classes are engaging and the basics are taught very well. I enjoy activities and events along with studies.",
    author: "Student",
  },
  {
    quote:
      "The school focuses on both academics and character-building. We feel supported throughout the year.",
    author: "Parent",
  },
];

export const events = [
  {
    slug: "sports-day-showcase",
    title: "Annual Sports Day & Co-curricular Showcase",
    date: "2026-05-03",
    description:
      "Sports events, student performances, and club showcases celebrating talent and teamwork.",
    body:
      "The Annual Sports Day brings together every class for a full day of track events, team games, and a showcase of the co-curricular clubs. Parents are welcome to attend and cheer on students across age groups. A detailed schedule of events and timings will be shared closer to the date via the Notice Board.",
  },
  {
    slug: "science-activity-week",
    title: "Science Activity Week",
    date: "2026-07-15",
    description:
      "Hands-on activities to build curiosity—simple experiments, models, and learning-by-doing.",
    body:
      "A full week dedicated to hands-on science: simple experiments, working models, and guided exploration designed for primary learners. The goal is to build curiosity and comfort with the scientific method well before it becomes exam pressure in later years.",
  },
];

export const notices = [
  {
    date: "2026-04-01",
    title: "Admissions Enquiry Window",
    description:
      "Admissions enquiries open. Visit the Admission page to view requirements and documents checklist.",
  },
  {
    date: "2026-04-12",
    title: "Parent–Teacher Meeting",
    description:
      "PTM for primary classes. Timings will be shared on the Notice Board and via school communication.",
  },
  {
    date: "2026-05-03",
    title: "Annual Sports & Co-curricular Showcase",
    description:
      "A day of sports, performances, and club showcases. Details and schedule will be updated soon.",
  },
];

export const importantDates = [
  {
    title: "Annual Day",
    date: "2026-12-11",
    note: "Tentative",
  },
  {
    title: "Copy Showing",
    date: "2026-12-19",
    note: "Term 2, C.T. 3 & 4, Midterm & Post Midterm",
  },
  {
    title: "Christmas Celebration & Winter Carnival",
    date: "2026-12-24",
    note: "",
  },
  {
    title: "Winter Vacation",
    date: "2026-12-25",
    note: "Until 1 January 2027",
  },
  {
    title: "School Reopens",
    date: "2027-01-04",
    note: "",
  },
  {
    title: "Annual Sports & Vivekananda Jayanti",
    date: "2027-01-12",
    note: "National Youth Day",
  },
];

export const blogPosts = [
  {
    slug: "building-strong-foundations",
    title: "Building Strong Foundations in Primary Years",
    date: "2026-03-10",
    excerpt:
      "How foundational literacy, numeracy, and habits shape long-term success—at school and beyond.",
    tags: ["Parenting", "Primary"],
    body:
      "The primary years are when children form the habits and confidence that carry them through every stage that follows. Strong literacy and numeracy foundations aren't built in a single term — they come from daily, low-pressure practice, honest feedback, and a classroom that celebrates effort as much as correctness. At Oxford Public School, our C.B.S.E.-aligned curriculum is designed to give every child that steady runway before the exam years begin.",
  },
  {
    slug: "study-routine-at-home",
    title: "A Simple Study Routine for Home",
    date: "2026-02-25",
    excerpt:
      "A lightweight, repeatable schedule that supports focus without overburdening young learners.",
    tags: ["Habits", "Home"],
    body:
      "A good home routine for a primary-age child doesn't need to be elaborate. A fixed, short block of focused reading or practice, a consistent time of day, and a calm space free of distraction go further than long hours. Keep it repeatable, keep it light, and let the classroom do the heavier lifting.",
  },
];

export const admissionSteps = [
  {
    step: "01",
    title: "Enquire",
    description: "Email or call the school office.",
  },
  {
    step: "02",
    title: "Visit",
    description: "See the campus, meet staff.",
  },
  {
    step: "03",
    title: "Documents",
    description: "Submit the checklist paperwork.",
  },
  {
    step: "04",
    title: "Confirm",
    description: "Seat confirmation & orientation.",
  },
];

export const admissionDocuments = [
  "Aadhaar card of the child — original",
  "Aadhaar card of the parent or guardian — original",
];
