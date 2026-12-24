export interface FacilitySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface FacilityItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Academics & Tech" | "Campus & Safety" | "Growth & Activities";
  tagline: string;
  paragraphs: string[];
  sections?: FacilitySection[];
  highlights?: string[];
  images: string[];
  heroImage: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    slug: "well-equipped-labs",
    title: "Well-Equipped Laboratories",
    shortTitle: "Well-equipped Labs",
    category: "Academics & Tech",
    tagline: "Hands-on Physics, Chemistry, Biology, and Computer laboratories for experiential science.",
    paragraphs: [],
    sections: [
      {
        heading: "Physics Laboratory",
        body: "We have a sophisticated Physics Laboratory with the latest facilities that equip the students to have hands on experience. The flat topped tables used as student workstations allow multiple arrangements and combinations for laboratory work and small-group activities. There is wide range of equipments from common to sophisticated instruments which are used to give an experimental foundation for the theoretical concepts taught in class.",
      },
      {
        heading: "Chemistry Laboratory",
        body: "Chemistry Laboratory provides a platform for students to nurture the budding scientist within them. The laboratory is furnished with latest hi-tech interactive smart boards for a virtual real life learning experience. The Lab is provided with the state-of-the-art devices having sufficient number of equipments. The student friendly designing of lab helps kids to engage into experimental learning with proper safety measures.",
      },
      {
        heading: "Biology Laboratory",
        body: "Biology Laboratory planned to meet the demands of the advancement in science and technology. The laboratory apparatus ranges from simple slides, test-tube, petri dishes to the composite microscopes of varying powers to observe samples and organisms closely. They are high powered, extremely expensive, and sensitive pieces of equipments that can make even the smallest part of a single cell seem clear. The proper ventilation efficiently sustains a comfortable environment in the room.",
      },
      {
        heading: "Computer Laboratory",
        body: "The computer education is an essential part of today's era of education. This is a technological tool. The school has spacious computer lab. The entire campus is networked and INTRANET & INTERNET facilities are provided for various tasks pertaining to the daily routine. Computer science is taught as an additional subject right from Class I to Class VI.",
      },
    ],
    highlights: ["Physics Lab", "Chemistry Lab", "Biology Lab", "Computer Lab", "Smart Boards & Safety"],
    heroImage: "/images/gallery/52707617_-19_07-56-16-564.jpg",
    images: [
      "/images/gallery/52707617_-19_07-56-16-564.jpg",
      "/images/gallery/42388852_0_at_5.48.04_PM.jpeg",
      "/images/gallery/92877792__8.56.17_AM__3_.jpeg",
      "/images/gallery/15186748_2_at_9.20.52_AM.jpeg",
    ],
  },
  {
    slug: "sports",
    title: "Sports Facilities",
    shortTitle: "Sports",
    category: "Growth & Activities",
    tagline: "District-leading single-premises sports complex with trained coaches and Sports Gurukul Mumbai tie-up.",
    paragraphs: [
      "Games and sports are forms of competitive or non-competitive or casual physical activities or a form of play that maintain and include a horde of skills such as strength stamina, healthy body and mind, cognitive skills, increases mental ability, brain speed, multi tasking skills etc. for the overall development of the students.",
      "Healthy mind lives in a healthy body, keeping this scenario in mind is regularly increasing the number of sports facilities with highly trained coaches. CBA is the only school in district having the facility of almost all the games in a single premises.",
      "Here the student not only learns about games but also about sportsmanship.",
    ],
    highlights: [
      "Trained Coaches Available",
      "Special Sports Facilities For Class HKG to 5",
      "Tie Up With Sports Gurukul, Mumbai",
    ],
    heroImage: "/images/gallery/15977727_10.53.06_AM__1_.jpeg",
    images: [
      "/images/gallery/15977727_10.53.06_AM__1_.jpeg",
      "/images/gallery/66360190_-20230712-WA0002.jpg",
      "/images/gallery/16295684__9.28.58_AM__2_.jpeg",
      "/images/gallery/4572404_-20230805-WA0000.jpg",
      "/images/gallery/99231511_11.31.27_PM__5_.jpeg",
      "/images/gallery/88123432_3_at_8.19.52_AM.jpeg",
    ],
  },
  {
    slug: "infrastructure",
    title: "Infrastructure & Playgrounds",
    shortTitle: "Infrastructure",
    category: "Campus & Safety",
    tagline: "A 3-acre eco-friendly school campus complemented by 7 acres of dedicated playgrounds.",
    paragraphs: [
      "We stand firm by the motto of the school and strive to provide the best infrastructure to the students. Properly planned school infrastructure is an out & out key factor in effective teaching and learning. A vast expanse of 3 acres provides a perfect ambience for an aesthetically character school building. The open lawns are marked with a colourful bonanza of fresh floral bounty. We are conveniently located just 10 minutes away from Nathdwara and 15 minutes away from Rajsamand.",
    ],
    highlights: [
      "Building is designed in such a way that teachers can monitor the activities of students from all the angles.",
      "School is located in the lap of nature with complete eco-friendly environment.",
      "Spacious & Clutter Free Environment.",
    ],
    sections: [
      {
        heading: "Kids Classroom",
        body: "Thoughtfully designed learning spaces for young learners to explore joyfully.",
        bullets: [
          "Decorative Classroom for kids",
          "Smart Boards",
          "Interactive Content",
          "DLP HD Projectors",
          "Fun-way Learning Method",
        ],
      },
      {
        heading: "Smart Classroom",
        body: "Technology-enabled classrooms supporting audio-visual and adaptive instruction.",
        bullets: [
          "Digital Sound Systems",
          "Audio-Visual Tools",
          "Adaptive & Computing Learning",
          "Student Friendly Furniture",
          "Positive Study Environment",
        ],
      },
      {
        heading: "Classrooms",
        body: "Bright, well-ventilated spaces crafted around student comfort and focus.",
        bullets: [
          "Well-lit and Spacious Classrooms",
          "Good Channel System of Air Flow",
          "With Proper Windows & Curtains",
          "Cupboard",
          "Student Centric Classrooms",
        ],
      },
      {
        heading: "Playgrounds (7 Acres)",
        body: "Spread over an area of 7 acres, the playground is fully equipped to conduct various outdoor sports activities like Basket Ball, Volleyball, Skating Rink, Cricket, Hand Ball, Throw Ball, Tennis, Swimming etc. Emphasis on regular exercise and physical fitness is built into the programme and all games are supervised by masters. P.T. or yoga under qualified instructors is compulsory in the early morning. Cricket, Hockey and Football are played in their respective seasons and are compulsory in the early morning. In addition, the school offers a choice of tennis, basketball, volleyball, swimming, badminton and taekwondo as well.",
      },
    ],
    heroImage: "/images/notices/55220508__at_10.07.22_AM.jpeg",
    images: [
      "/images/notices/55220508__at_10.07.22_AM.jpeg",
      "/images/gallery/25432821_07__1_.jpg",
      "/images/gallery/66360190_-20230712-WA0002.jpg",
      "/images/gallery/15977727_10.53.06_AM__1_.jpeg",
      "/images/gallery/99231511_11.31.27_PM__5_.jpeg",
      "/images/gallery/43418827_16-0203.jpg",
    ],
  },
  {
    slug: "auditorium",
    title: "3D Theatre Cum Auditorium",
    shortTitle: "3D Theatre & Auditorium",
    category: "Campus & Safety",
    tagline: "Spacious 600–800 seat auditorium with international JBL & Yamaha digital audio-visual systems.",
    paragraphs: [
      "Our Auditorium is well ventilated and quite spacious with a large number of comfortable seating arrangements. It can accommodate 600-800 people at a time. The stage of the auditorium has been specially built for plays and musical concerts. The digital audio-visual system on the stage includes Spot lights, LED Par Lights, Moving heads, 3D projector and digital sound technology from JBL and Yamaha.",
      "It is a treat for all the students, teachers and parents who can enjoy outstanding performances on special occasions, special assemblies, PTM, Inter school Competitions and major events of the school.",
    ],
    highlights: [
      "Seating capacity for 600–800 people",
      "Well Equipped Auditorium With International Brands Of Audio-Visual Tools",
      "Spot lights, LED Par Lights & Moving heads",
      "JBL & Yamaha Digital Sound Technology",
    ],
    heroImage: "/images/gallery/41159614_at_13.46.08__1_.jpeg",
    images: [
      "/images/gallery/41159614_at_13.46.08__1_.jpeg",
      "/images/gallery/72039011_-20250214-WA0007.jpg",
      "/images/gallery/12139479_9_at_8.00.18_AM.jpeg",
      "/images/gallery/29019557__at_10.10.56_AM.jpeg",
    ],
  },
  {
    slug: "library",
    title: "Library",
    shortTitle: "Library",
    category: "Academics & Tech",
    tagline: "The heart and soul of the academy — stocked with academic books, newspapers, journals, and past papers.",
    paragraphs: [
      "A library is the heart and soul of an educational institution. A library is the temple of knowledge and a boon to the people. It is the place where knowledge is preserved. A library forms a very important part of an educational institution. It widens the knowledge of the students with new ideas and new thoughts.",
      "It also inspires the students to develop a habit of reading books. Library provides an atmosphere where everyone wants to read books. A reader remains in touch with the new discoveries, inventions and day-to-day matters of the world.",
      "There is no furniture so charming as books. So, how can an institution of learning not house a library? After all, libraries are places where people and information come together. School libraries do not just support the student population. They also allow the faculty members to access relevant resources and tools which they otherwise may not know of or have access to. Moreover, with the evolution of technology, digital libraries have come into existence making knowledge even more readily accessible – at your fingertips. However, even in the midst of the quickening pace of technological change, the role of libraries remain immutable.",
      "The Creative Brain Academy believes that an on-campus library is integral to the teaching and learning process. Our library is stocked with books of academic interests, newspapers, journals, research papers, and various question papers from the previous years that assist the students in their academic preparations.",
    ],
    highlights: [
      "A well-stocked library brimming with books on a variety of fields sets into motion the ‘learner’s agency’, where children are free to initiate their own learning process, in their own pace and on their respective fields of interest.",
      "Students acquire knowledge that is not limited to their curriculum books. This deepens and widens their thinking capacities.",
      "A library explains democracy in its truest sense where children, irrespective of their constraints and backgrounds are able to free dive into the depths of knowledge.",
      "A library also has a disciplinary function. It helps in developing a sense of discipline among the students as they are required to sit in quietude while carrying out their study or research.",
    ],
    heroImage: "/images/gallery/71289800_-17_09-55-31-181.jpg",
    images: [
      "/images/gallery/71289800_-17_09-55-31-181.jpg",
      "/images/gallery/42388852_0_at_5.48.04_PM.jpeg",
      "/images/gallery/96549344_act_18.jpeg",
    ],
  },
  {
    slug: "computer-lab",
    title: "Computer Lab",
    shortTitle: "Computer Lab",
    category: "Academics & Tech",
    tagline: "Spacious networked lab maintaining a 1:1 student-to-computer ratio with multimedia workstations.",
    paragraphs: [
      "The Creative Brain Academy has one well equipped Computer Lab. The computer education is an essential part of today's era of education. This is a technological tool. The school has spacious computer lab. The entire campus is networked and INTRANET & INTERNET facilities are provided for various tasks pertaining to the daily routine.",
      "Computer science is taught as an additional subject right from Class I to Class VII.",
    ],
    highlights: [
      "The ratio of one student per computer is maintained.",
      "All the computers are multimedia equipped.",
      "Software available: Paintbrush, Microsoft Word, Power Point, Microsoft Excel, Visual Basic, C++, Java, My SQL, MS-Access.",
      "CDs on different subjects are used to make the learning process more effective and enjoyable.",
    ],
    heroImage: "/images/gallery/35290504_7834747_1.jpeg",
    images: [
      "/images/gallery/35290504_7834747_1.jpeg",
      "/images/gallery/52707617_-19_07-56-16-564.jpg",
    ],
  },
  {
    slug: "creative-corner",
    title: "Creative Corner",
    shortTitle: "Creative Corner",
    category: "Growth & Activities",
    tagline: "Manifold creative opportunities in art, drama, music, puppetry, storytelling, and dance.",
    paragraphs: [
      "Every child is gifted with a unique set of skills that can be channelled for the edification of the society they live in. Creative opportunities allow these dormant talents to rise to the surface. The right blend of creativity and curriculum can encourage the children to be more innovative and learn new things.",
      "The Creative Brain Academy empowers its children with manifold creative opportunities in the form of art, drama, music, puppetry, and dance among others. Such activities ensure the overall development of a child’s personality.",
    ],
    highlights: [
      "Perhaps the most important reason to include creative activities in the school curriculum is to induce lifelong learning in the child. A curious and creative mind is always eager to learn and it is this perpetual longing for learning that allows an individual to succeed in life.",
      "Children are able to learn with fun. Taking part in storytelling and drama allows children to learn without the pressure that comes with learning.",
      "Creative activities such as debate and puppetry allow kids to come out of their shells. Kids are free to express their truest selves in such environments.",
      "When children spend time away from the pressure of academics to explore their hobbies, they experience reduced stress and anxiety. This, in turn, empowers them to perform well in academics too.",
      "All individuals, by birth, possess imaginative thinking capabilities and creative activities such as art activate such capabilities by allowing children to explore and discover their potential.",
      "Brainstorming activities such as puzzles develop problem-solving skills in children as they stretch their thinking and push their boundaries.",
      "Allowing kids to take part in activities of their interest improves their concentration levels significantly.",
    ],
    heroImage: "/images/gallery/45274042__and_cartoon-_1.jpeg",
    images: [
      "/images/gallery/45274042__and_cartoon-_1.jpeg",
      "/images/gallery/3261275_7_at_7.54.25_AM.jpeg",
      "/images/gallery/84100863_0_at_2.05.57_PM.jpeg",
      "/images/gallery/29019557__at_10.10.56_AM.jpeg",
      "/images/gallery/8823207_5216_FD-21-22_3.jpeg",
    ],
  },
  {
    slug: "counseling",
    title: "Counseling",
    shortTitle: "Counseling",
    category: "Growth & Activities",
    tagline: "Career Counselling Cell and Psychological Counsellor supporting emotional well-being and career clarity.",
    paragraphs: [
      "The Career Counselling Cell and a Psychological counsellor to ensure emotional health of the students. While specific problems are individually addressed and resolved, the counsellor also provides guidance to parents and works towards achieving a harmonious working environment in school.",
      "Likewise, the career counsellors empower you to make choices and career decisions based on understanding the science behind the whole process. They help and develop career planning and decision making, maximising career opportunities, generating awareness among students of senior school.",
    ],
    highlights: [
      "Individual psychological & emotional support",
      "Parental guidance & harmonious school environment",
      "Science-backed career planning for senior school students",
    ],
    heroImage: "/images/gallery/42675786_t_13.38.31__10_.jpeg",
    images: [
      "/images/gallery/42675786_t_13.38.31__10_.jpeg",
      "/images/gallery/42388852_0_at_5.48.04_PM.jpeg",
      "/images/gallery/38188731__20220424_083334.jpg",
    ],
  },
  {
    slug: "smart-classes",
    title: "Smart Classes",
    shortTitle: "Smart Classes",
    category: "Academics & Tech",
    tagline: "Interactive Boards, LCD projectors, and 3D multimedia modules mapped to the curriculum.",
    paragraphs: [
      "Smart class, a comprehensive solution designed to provide teachers with an instant access to multimedia content and instruction material mapped exactly to the specific curriculum guidelines for use in class. With a focus to make our faculty Techno Savvy, smart class facilities have been arranged for the students as well as the teachers.",
      "The Creative Brain Academy have Smart class rooms and Activity Hall equipped with Interactive Board, LCD, Sound System, Projectors. The rooms, with an uninterrupted power supply and internet make learning an enjoyable experience for students improving their overall academic performance.",
      "The students & teachers use the systems for regular school activities like learning, assessments, projects and problem solving. It also simplifies the problems of teaching abstract curriculum concepts that are difficult for students to visualize or relate to through the provision of three dimensional, interactive multimedia modules. The well designed modules allow a student to visualize the concepts much better than static images or oral instruction and hence improve learning greatly.",
    ],
    highlights: [
      "Interactive Boards, LCDs, Sound Systems & Projectors",
      "Uninterrupted power supply & high-speed internet",
      "3D interactive multimedia curriculum modules",
    ],
    heroImage: "/images/gallery/92877792__8.56.17_AM__3_.jpeg",
    images: [
      "/images/gallery/92877792__8.56.17_AM__3_.jpeg",
      "/images/gallery/42388852_0_at_5.48.04_PM.jpeg",
    ],
  },
  {
    slug: "smart-school-software",
    title: "Smart School Software",
    shortTitle: "Smart School Software",
    category: "Academics & Tech",
    tagline: "In collaboration with MAP (My Academic Partner) for real-time parent updates via mobile app and web.",
    paragraphs: [
      "In Collaboration with MAP, The school has taken advance step to keep parents updated with school activities and progress of their ward.",
      "My Academic Partner is an Advanced Backup System for School. It incorporates best practices and result-oriented methods followed in various departments of school/education institution, thereby enabling quantum improvements in productivity levels of school or institution. My Academic Partner improves the quality and effectiveness of education and institution, by empowering students, parents and educators with real-time information and access online.",
      "The Parents can access all information of their ward via Mobile App or website. Now Parents can view Daily Attendance, Home Work, Date Sheet, Time Table, Notice, Holidays List and Download Assignments, Syllabus, Holidays Homework etc.",
    ],
    highlights: [
      "Daily Attendance & Homework updates",
      "Date Sheet, Time Table, Notices & Holidays List",
      "Download Assignments, Syllabus & Holiday Homework",
      "Mobile App & Website access for parents",
    ],
    heroImage: "/images/gallery/67525739_rents_activity6.jpeg",
    images: ["/images/gallery/67525739_rents_activity6.jpeg"],
  },
  {
    slug: "wifi-campus",
    title: "Wi-Fi Campus",
    shortTitle: "Wi-Fi Campus",
    category: "Campus & Safety",
    tagline: "Connected campus enabling digital content access and modern e-learning habits.",
    paragraphs: [
      "To increase the access of digital content among students, we are well equipped with Wi-Fi campus that enhances the e-learning habits in students.",
    ],
    highlights: [
      "Campus-wide wireless connectivity",
      "Supports digital content & e-learning",
      "Networked academic & administrative blocks",
    ],
    heroImage: "/images/gallery/25432821_07__1_.jpg",
    images: ["/images/gallery/25432821_07__1_.jpg", "/images/notices/55220508__at_10.07.22_AM.jpeg"],
  },
  {
    slug: "cctv-surveillance",
    title: "CCTV Surveillance",
    shortTitle: "CCTV Surveillance",
    category: "Campus & Safety",
    tagline: "Round-the-clock camera coverage and dedicated security personnel across campus and buses.",
    paragraphs: [
      "Stern and staff security personnel are kept to ensure 100% safety of students in schools and buses. Also all classrooms, playgrounds, administrative area and all school buses is under CCTV surveillance on which the top management keeps a close eye.",
    ],
    highlights: [
      "All classrooms under CCTV monitoring",
      "Playgrounds & administrative areas covered",
      "All school buses monitored by top management",
      "Trained security personnel on campus & buses",
    ],
    heroImage: "/images/gallery/70735596_-19_at_07.44.21.jpeg",
    images: ["/images/gallery/70735596_-19_at_07.44.21.jpeg", "/images/gallery/25432821_07__1_.jpg"],
  },
  {
    slug: "conveyance",
    title: "Conveyance",
    shortTitle: "Conveyance",
    category: "Campus & Safety",
    tagline: "Own fleet of safe, GPS-tracked, CCTV-equipped buses covering every part of the city.",
    paragraphs: [
      "School has its own fleet of buses providing safe, secure and convenient transport facilities to every part of the city with the facilities of CCTV surveillance, Reverse parking camera, GPS tracking, Police Verified Staff, 24x7 Accidental Insurance.",
    ],
    highlights: [
      "CCTV surveillance inside buses",
      "Reverse parking camera",
      "Live GPS tracking",
      "Police Verified Staff",
      "24x7 Accidental Insurance",
    ],
    heroImage: "/images/gallery/76688338__at_12.34.31_PM.jpeg",
    images: ["/images/gallery/76688338__at_12.34.31_PM.jpeg", "/images/notices/55220508__at_10.07.22_AM.jpeg"],
  },
];

export function getFacilityBySlug(slug: string): FacilityItem | undefined {
  return FACILITIES.find((f) => f.slug === slug);
}
