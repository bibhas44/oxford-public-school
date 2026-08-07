export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const site = {
  name: "Oxford Public School",
  place: "Kotulpur",
  tagline: "Kotulpur · C.B.S.E.",
  strapline:
    "English medium advanced primary school, C.B.S.E. curriculum. Foundation for NEET, IIT-JEE, IAS, IPS, WBCS.",
  email: "oxfordpublicschoolkotulpur@gmail.com",
  phone: "9434******",
  address: "Mill More, Opposite Bireshwar Cold Store, Kotulpur, West Bengal 722141",
  facebook: "https://www.facebook.com/oxford.kotulpur/",
};

export const motto = {
  title: "Discover the Joy of Learning",
  paragraphs: [
    "Learning is a lifelong journey filled with curiosity, creativity, imagination, and discovery. Our motto reflects our belief that every child learns best in an environment that inspires happiness, confidence, and meaningful engagement.",
    "At Oxford Public School, we encourage students to ask questions, think independently, solve problems creatively, and develop a lifelong love for learning. We strive to create an atmosphere where education becomes an enjoyable experience that nurtures academic excellence, character, and personal growth.",
  ],
};

export const welcomeParagraphs = [
  "Welcome to Oxford Public School, a co-educational English medium institution dedicated to nurturing young minds through quality education, strong values, and holistic development. Our school is committed to providing a joyful, inclusive, and stimulating learning environment where every child is encouraged to discover, explore, innovate, and excel.",
  "Inspired by the educational philosophy of the CBSE curriculum and the vision of the National Education Policy (NEP) 2020, we believe that education is not merely about academic success but about developing confident, compassionate, responsible, and lifelong learners.",
  "Currently offering education from Nursery to Class V, Oxford Public School is steadily progressing towards its vision of becoming a full-fledged Senior Secondary School (Nursery to Class XII), providing students with a continuous and enriching educational journey.",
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

export const aboutIntroParagraphs = [
  "Oxford Public School is committed to providing quality education that empowers every learner to achieve academic excellence while developing strong moral values, leadership qualities, creativity, and social responsibility.",
  "We believe that every child possesses unique talents and abilities. Our experienced educators guide students through activity-based, experiential, and child-centred learning experiences that encourage curiosity, innovation, and independent thinking.",
  "The school provides a safe, inclusive, and nurturing environment where children grow intellectually, emotionally, socially, physically, and ethically.",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admission", label: "Admission" },
  { href: "/notice-board", label: "Notice Board" },
  { href: "/important-dates", label: "Important Dates" },
  { href: "/co-curricular", label: "Co-curricular" },
  { href: "/events", label: "Events & News" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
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
  { href: "/co-curricular", label: "Co-curricular" },
  { href: "/events", label: "Events & News" },
  { href: "/blog", label: "Blog" },
];

export const contactNavLink = { href: "/contact", label: "Contact" };

export const stats = [
  { label: "Instruction & materials", value: "English Medium" },
  { label: "Curriculum aligned", value: "C.B.S.E." },
  { label: "Core age focus", value: "Primary Years" },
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
];

export const team = [
  {
    role: "Principal",
    title: "Academic Leadership",
    description:
      "Guides learning culture, classroom excellence, and student well-being with a focus on strong foundations.",
  },
  {
    role: "Secretary",
    title: "Administration",
    description:
      "Ensures smooth school operations, parent communication, and a supportive environment for students and staff.",
  },
  {
    role: "Academic Coordinator",
    title: "Curriculum & Support",
    description:
      "Supports teachers with lesson planning and evaluation aligned to C.B.S.E. expectations and student needs.",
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
    title: "New session orientation",
    date: "2026-04-05",
    note: "",
  },
  {
    title: "PTM",
    date: "2026-04-12",
    note: "Time slots per class",
  },
  {
    title: "First assessment (primary)",
    date: "2026-06-10",
    note: "",
  },
  {
    title: "Half-yearly exams",
    date: "2026-09-20",
    note: "",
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
  "Birth certificate (original + photocopy)",
  "Passport-size photographs of the student",
  "Aadhaar card copy of the student and parents/guardians",
  "Transfer certificate, if applicable (for classes above nursery)",
  "Address proof",
];
