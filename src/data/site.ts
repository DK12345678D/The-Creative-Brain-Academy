export const SITE_INFO = {
  name: "The Creative Brain Academy",
  shortName: "CBA",
  tagline: "(An ISO 9001:2015 certified digitally advanced sen. sec. school)",
  subtitle: "A Brand of quality education",
  founded: 2007,
  cbseAffiliation: "1731224",
  phones: ["9610710519", "9610710500"],
  primaryPhone: "9610710519",
  whatsappNumber: "+919610710500",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=+919610710500&text=Hy%20The%20Creative%20Brain%20Academy",
  email: "contact2cba@gmail.com",
  address:
    "Vill- Maja, Jagan Marble Road, Opp-Helipad, Jambu Talab, Maja, Rajsamand (313301)",
  websiteUrl: "thecreativebrainacademy.com",
  facebook: "https://www.facebook.com/shivharicba/",
  instagram: "https://www.instagram.com/cbaschool/",
  logo: "/cba-logo.svg",
  heroVideo: "",
  campusPoster:
    "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/55220508__at_10.07.22_AM.jpeg",
  campusAlt:
    "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/25432821_07_(1).jpg",
  feeStructurePdf:
    "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/6854892_est_fees_updated.pdf",
  legacyFeeStructurePdf: "https://thecba.in/fees_structure.pdf",
  academicCalendarPdf:
    "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/26152066_Calendar_2025-26.pdf",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7233.5884380961725!2d73.824035!3d24.973115!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x8b37a00050b5e2a7!2sThe%20Creative%20Brain%20Academy!5e0!3m2!1sen!2sin!4v1657010844025!5m2!1sen!2sin",
  copyright: "Copyright © 2026 The Creative Brain Academy. All rights reserved.",
};

export interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: { label: string; href: string; external?: boolean; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "About CBA", href: "/about", description: "Our learning philosophy & overview" },
      { label: "Our History", href: "/about/history", description: "Founded in 2007 in Rajsamand" },
      { label: "Vision & Mission", href: "/about/vision-mission", description: "Purpose & guiding values" },
      { label: "Director's Message", href: "/about/director-message", description: "From Mr. Shiv Hari Sharma" },
      { label: "Principal's Message", href: "/about/principal-message", description: "From Mrs. Sheetal Gurjar" },
      { label: "Faculty", href: "/about/faculty", description: "Our dedicated educators" },
      { label: "Review", href: "/about/reviews", description: "Give your review" },
      { label: "Alumni", href: "/about/alumni", description: "61+ featured achievers" },
    ],
  },
  {
    label: "Academic",
    children: [
      { label: "Fee Structure", href: "/academics/fee-structure", description: "Official PDF downloads" },
      { label: "Academic Courses", href: "/academics/courses", description: "Classes I to XII streams" },
      { label: "Suggestions to Parents", href: "/academics/suggestions-to-parents", description: "Guidance & key reminders" },
      { label: "Our Curriculum", href: "/academics/curriculum", description: "Holistic learning approach" },
      { label: "School Calendar", href: "/academics/calendar", description: "Academic Calendar 2025-26" },
    ],
  },
  {
    label: "Facilities",
    children: [
      { label: "Well-equipped Labs", href: "/facilities/well-equipped-labs", description: "Physics, Chemistry, Biology & CS" },
      { label: "Sports", href: "/facilities/sports", description: "Trained coaches & multi-sport" },
      { label: "Creative Corner", href: "/facilities/creative-corner", description: "Art, drama, music & dance" },
      { label: "Counseling", href: "/facilities/counseling", description: "Career & psychological guidance" },
      { label: "Infrastructure & Playgrounds", href: "/facilities/infrastructure", description: "3-acre campus, 7-acre grounds" },
      { label: "Library", href: "/facilities/library", description: "Temple of knowledge" },
      { label: "3D Theatre cum Auditorium", href: "/facilities/auditorium", description: "600–800 seat digital stage" },
      { label: "Wi-Fi Campus", href: "/facilities/wifi-campus", description: "Digital e-learning access" },
      { label: "CCTV Surveillance", href: "/facilities/cctv-surveillance", description: "100% campus & bus monitoring" },
      { label: "Conveyance", href: "/facilities/conveyance", description: "GPS-tracked bus fleet" },
      { label: "Computer Lab", href: "/facilities/computer-lab", description: "1:1 student-to-computer ratio" },
      { label: "Smart Classes", href: "/facilities/smart-classes", description: "Interactive multimedia boards" },
      { label: "Smart School Software", href: "/facilities/smart-school-software", description: "My Academic Partner (MAP)" },
    ],
  },
  { label: "Result", href: "/results" },
  { label: "Disclosure", href: "/mandatory-disclosure" },
  {
    label: "Gallery",
    children: [
      { label: "Photo Gallery", href: "/gallery/photos", description: "51 event & campus albums" },
      { label: "Video Gallery", href: "/gallery/videos", description: "Campus films & celebrations" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const LEADERSHIP = {
  director: {
    name: "Mr. Shiv Hari Sharma",
    role: "Director",
    image: "https://thecba.in/assets/images/Sir.jpg",
    shortQuote:
      "The Creative Brain Academy has covered some ground and proudly present an institution that we intend to make the epitome of true education. In this dynamic and ever-changing world, we fully understand that we have to be on our toes, evolving and innovating to provide the best educational practices.",
    fullMessage: [
      "The Creative Brain Academy has covered some ground and proudly present an institution that we intend to make the epitome of true education.",
      "In this dynamic and ever-changing world, we fully understand that we have to be on our toes, evolving and innovating to provide the best educational practices. This quick-thinking attitude is what we seek to inculcate in our students along with critical thinking and analytical skills that will help them become the leaders in the global village.",
      "I always want my students to be a confident self-learner with a heart of gold, who can apply their knowledge & potential to problem solving in real life is the ideal that we strive for.",
      "The most interesting aspect of the school is our emphasis on the process rather than the final result. Students are taught to imbibe the correct values that lead to 'education' in the truest sense of the word. Students are motivated to have a quest for knowledge and not merely marks; to learn for the sheer joy of learning and to infuse that wonderful spirit of inquiry. This process-driven approach equips them with the skills needed for life-long learning. The teaching method is interactive and class engagement is encouraged. To further promote this, the teachers keep changing the seating style of the classroom and encourage students to ask maximum questions in class.",
      "My message to the students and esteemed parents of CBA, is to dedicate time to a correct understanding of what education really means and let us all get benefit from this understanding.",
    ],
  },
  principal: {
    name: "Mrs. Sheetal Gurjar",
    role: "Principal",
    image: "https://thecba.in/assets/images/Mam.jpg",
    shortQuote:
      "In The Creative Brain Academy every child is like a seed which has the potential to grow if it is nourished with love and care under the right guidance. In the current challenging time it is essential that children should not only excel in academics but should also develop in them courtesy, discipline, smart personality, social sensitivity and be imbibed.",
    fullMessage: [
      "In The Creative Brain Academy every child is like a seed which has the potential to grow if it is nourished with love and care under the right guidance.",
      "In the current challenging time it is essential that children should not only excel in academics but should also develop in them courtesy, discipline, smart personality, social sensitivity and be imbibed with the traditional values and culture of our country. We are committed to ensure that each and every student in our institute gets the attention and care of our professional educators. CBA is a friendly school where each and every student is understood, valued and attended too.",
      "The school’s role goes beyond imparting only curriculum based knowledge. It creates and maintains an environment that allows the individual student to develop himself/herself while acquiring the skills and attitude required to evolve into an active and responsible citizen.",
      "We offer our students a stress free learning environment which encourages creativity and critical thinking. Our students are like family to us and we nurture them with parental feelings. We are dedicated to impart unabridged quality learning and are utterly committed to a continuous process of improvement for the benefit of the students.",
      "We are always open for refreshing views and suggestions which can add more value to the students of our school.",
    ],
  },
};

export const ABOUT_CONTENT = {
  overview: {
    title: "About Us",
    text: "Our school focuses on individual learning abilities. Here every child is provided with opportunities to achieve academic success and to develop into confident and independent adults ready to face the challenge of this world. Our team of educators completely dedicated to the students helps them, guide them and support them. We provide an exceptionally caring and learning-focused environment for our students. Tiny tots of primary wing play the perfect host when they dress up as community helpers during the Mini Parent Teacher Meeting. Children pay a tribute to all the community helpers whose work makes our day-to-day lives easier.",
    images: [
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/55220508__at_10.07.22_AM.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/25432821_07_(1).jpg",
    ],
  },
  history: {
    title: "Our Philosophy (We at The Creative Brain Academy believe in)",
    paragraphs: [
      "Founded in 2007. Since it’s inception, CBA has grown and established a reputation for incorporating innovative and modern methods of the teaching and learning process; not to mention academic excellence. The school is well known for its best board results, overall growth of students, various sports facilities and co-curricular activities.",
      "The vast perspective and creative ideology of Director Sir MR. SHIVHARI SHARMA and principal mam MRS. SHEETAL GURJAR, since the establishment of the school is continuously leading new pathways of success and development of the students of the school.",
      "CBA is famous for its creative and fruitful methods of teaching and evolving education awareness in Rajsamand District. It is the top school in Rajsamand and Nathdwara region, providing all necessary aids for the overall growth of students.",
    ],
    images: [
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/70735596_-19_at_07.44.21.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/97788574_8_at_8.06.38_AM.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/83409696__8.46.41_AM_(1).jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/45260616_-20231025-WA0000.jpg",
    ],
  },
  visionMission: {
    title: "Our Vision And Mission",
    paragraphs: [
      "As an educational institute, we provide for students the opportunity to make a positive difference in their lives to help them accomplish unexpected goals. We enhance learning to support our students in achieving their highest potential by integrating technology into the curriculum. We integrate conceptual technology learning techniques that will implement concrete knowledge of technology that will emphasize mastery of understanding. Through committed support from educators, faculty, staff, parents, and the community, we advance learning to support our students. This will allow students to become confident, creative, motivated, technology-ready students.",
      "We prepare our students to be self-reliant, self-motivated and confident human beings.",
    ],
    images: [
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/15186748_2_at_9.20.52_AM.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/77522104_-20230910-WA0001.jpg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/11879821_-30_08-58-12-501.jpg",
    ],
  },
};

export const ACADEMICS_CONTENT = {
  courses: [
    {
      level: "Classes I to V",
      label: "Primary Wing",
      subjects:
        "English, Hindi, Mathematics, Environmental Studies, Social-Science, General Knowledge, Art & Craft, Music, Computer Education from Class 1 onwards.",
      tags: [
        "English",
        "Hindi",
        "Mathematics",
        "Environmental Studies",
        "Social-Science",
        "General Knowledge",
        "Art & Craft",
        "Music",
        "Computer Education",
      ],
    },
    {
      level: "Classes VI to VIII",
      label: "Middle Wing",
      subjects:
        "English, Hindi, Mathematics, Science, Social-Science, Sanskrit, General Knowledge, Art & Craft, Music, Computer Science.",
      tags: [
        "English",
        "Hindi",
        "Mathematics",
        "Science",
        "Social-Science",
        "Sanskrit",
        "General Knowledge",
        "Art & Craft",
        "Music",
        "Computer Science",
      ],
    },
    {
      level: "Classes IX to X",
      label: "Secondary Wing",
      subjects: "English, Hindi, Mathematics, Science, Social Science, Sanskrit.",
      tags: ["English", "Hindi", "Mathematics", "Science", "Social Science", "Sanskrit"],
    },
    {
      level: "Classes XI & XII",
      label: "Senior Secondary Wing",
      streams: [
        {
          name: "Science Stream",
          subjects: "English (Comp.), Hindi (Comp.), Physics, Chemistry, Biology / Mathematics",
        },
        {
          name: "Commerce Stream",
          subjects:
            "English (Comp.), Hindi (Comp.), Accounts, Business Studies, Economics and Mathematics.",
        },
        {
          name: "Art Stream",
          subjects: "Various subjects",
        },
      ],
    },
  ],
  curriculum: {
    title: "Curriculum",
    paragraphs: [
      "The Creative Brain Academy is a world-class destination for truly holistic education. We know the importance of quality teaching supported by a spirited environment that encourages students to build confidence in their own abilities.",
      "We invest in teachers who are life-long learners and engage in the best international school practices to provide an international curriculum. The academic programmes are delivered through concepts and various intelligence modules. Within a safe and nurturing environment, we help our students develop a genuine love for learning, sports, and achieve quality academic success.",
    ],
    notice: "Admissions Open",
    images: [
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/92877792__8.56.17_AM_(3).jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/96549344_act_18.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/35290504_7834747_1.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/52707617_-19_07-56-16-564.jpg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/44425086_-27_07-53-16-370.jpg",
    ],
  },
  suggestionsToParents: {
    title: "Suggestions To Parents / Guardians",
    suggestions: [
      "Look into the School Diary daily to see the child's home assignments/projects, teachers' remarks and circulars.",
      "Address all communication to the Principal and not to the Class teacher or any specific teacher.",
      "Co-operate with the school to help the child progress in the right earnest.",
      "Take special care of the child's regularity, punctuality and discipline.",
      "Inform in writing about any change in telephone number so that CBA reaches you for providing necessary information.",
      "Intimate in writing about the change of your address.",
      "In case of any complaint or grievance or to know about the child's performance, contact the Principal.",
      "Do not criticize teachers or the school in the presence of your child because it results in making the child lose respect for teachers.",
      "Pay the fee well in time.",
      "Motivate the child and do not chide him/her.",
    ],
    remember: [
      "Be firm with your child. It makes him/her feel secure.",
      "Ensure that he spends time for self study as well.",
      "Don't pamper your child.",
      "Love your child but don't spoil him.",
      "Correct him/her in private and not in public.",
      "Help your child not to develop bad habits. It depends on you to detect bad habits at early stages.",
      "When needed, your child is allowed to use the school phone to contact you. Please don't give him a mobile phone.",
      "Your child is quickly growing up. So spend some quality time with him/her to keep pace with his/her growth.",
      "Appreciate your child for whatever good he has done.",
      "Motivate him to take part in sports and co-curricular activities.",
      "Give him/her good company so that he/she does not search for it outside.",
    ],
    closing: "LET US JOIN HANDS TO MAKE THE CHILD BRIGHT AND BRILLIANT",
    images: [
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/67525739_rents_activity6.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/12798817_7_at_3.16.02_PM.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/42388852_0_at_5.48.04_PM.jpeg",
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/38188731__20220424_083334.jpg",
    ],
  },
};
