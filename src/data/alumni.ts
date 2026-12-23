export type AlumniCategory =
  | "All"
  | "Engineering"
  | "Medical"
  | "Universities & CA"
  | "Law & Defence"
  | "Corporate"
  | "Design & Ed.";

export interface AlumniMember {
  name: string;
  institution: string;
  location: string;
  quote: string;
  image: string;
  category: Exclude<AlumniCategory, "All">;
}

export const ALUMNI_CATEGORIES: AlumniCategory[] = [
  "All",
  "Engineering",
  "Medical",
  "Universities & CA",
  "Law & Defence",
  "Corporate",
  "Design & Ed.",
];

export const ALUMNI: AlumniMember[] = [
  {
    "name": "Darshana Purohit",
    "institution": "AIIMS (All India Institute of Medical Science)",
    "location": "Nagpur",
    "quote": "In CBA, we were made well aware of the exam patterns, and the strategies to crack the competition exams.",
    "image": "https://thecba.in/assets/images/Darshana%20Purohit.jpeg",
    "category": "Medical"
  },
  {
    "name": "Tushar Mangal",
    "institution": "I I T",
    "location": "Kanpur",
    "quote": "The Creative Brain Academy is not just an institution, it's a family that has always supported me through thick and thin.",
    "image": "https://thecba.in/assets/images/Tushar%20Mangal.jpg",
    "category": "Engineering"
  },
  {
    "name": "Divyanshu Kumawat",
    "institution": "I I T",
    "location": "Mandi",
    "quote": "CBA is not just an institution or school in which you pay to study, rather it is a family that directsyou to the right path.",
    "image": "https://thecba.in/assets/images/Divyanshu%20Kumawat.jpg",
    "category": "Engineering"
  },
  {
    "name": "Paritosh Sanadhya",
    "institution": "I I T",
    "location": "Roorki",
    "quote": "Director Mr. Shiv Hari Sir is one of the best teachers, I have come across in years of my board & JEE preparations.",
    "image": "https://thecba.in/assets/images/Paritosh%20Sanadhya.jpg",
    "category": "Engineering"
  },
  {
    "name": "Shivani Sahu",
    "institution": "I I M",
    "location": "Ranchi",
    "quote": "CBA is the place where you can build your future. It is not just a school but the first step towards the ladder of success.",
    "image": "https://thecba.in/assets/images/Shivani%20Sahu.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Raghunandan Singh",
    "institution": "INDIAN AIR FORCE",
    "location": "(NDA Cadate)",
    "quote": "If you have dreamt something, you can achieve it only in CBA. Mentors in the CBA are highly educated and experienced.",
    "image": "https://thecba.in/assets/images/Raghunandan%20Singh.jpg",
    "category": "Law & Defence"
  },
  {
    "name": "Kartavya Nandwana",
    "institution": "SMS Medical College",
    "location": "Jaipur",
    "quote": "CBA...This small word means a lot to me. It's the first & last institute of my school life which has given me all the things a student requires",
    "image": "https://thecba.in/assets/images/Kartavya%20Nandwana.jpg",
    "category": "Medical"
  },
  {
    "name": "Kartik Salvi",
    "institution": "RNT Medical College",
    "location": "Udaipur",
    "quote": "I Thank my parents who admitted me in CBA, where I got the best mentors who guided me to my success.",
    "image": "https://thecba.in/assets/images/Kartik%20Salvi.jpg",
    "category": "Medical"
  },
  {
    "name": "Meetanshi Gorana",
    "institution": "Govt. Medical College",
    "location": "Pali",
    "quote": "Being a medical student, I now realized that medical science is not all about studying hours long & practicing on cadavers.",
    "image": "https://thecba.in/assets/images/Meetanshi%20Gorana.jpg",
    "category": "Medical"
  },
  {
    "name": "Jeetendra Singh Deval",
    "institution": "J N U",
    "location": "Delhi",
    "quote": "I want to say that from CBA I have learned that how you should see dreams and fulfill them.",
    "image": "https://thecba.in/assets/images/Jeetendra%20Singh.jpg",
    "category": "Law & Defence"
  },
  {
    "name": "Aayush Laddha",
    "institution": "National Law Of University",
    "location": "Jodhpur (NLU)",
    "quote": "I was an average student when before I joined CBA. When I joined CBA I found that how a good decision can change your life.",
    "image": "https://thecba.in/assets/images/Aayush%20Laddha.jpg",
    "category": "Law & Defence"
  },
  {
    "name": "Nandini Jagetia",
    "institution": "National Institute Of Fashion & Technology",
    "location": "NIFT",
    "quote": "Hello! everyone out there . Iam Nandini Jagetiya studying at National Institute of Fashion and Technology.",
    "image": "https://thecba.in/assets/images/Nandini%20Jagetia.jpg",
    "category": "Design & Ed."
  },
  {
    "name": "Kamlesh Singh",
    "institution": "CLC (Campus Law Centre)",
    "location": "Delhi",
    "quote": "Looking back at the years I spent in CBA, there are so many memories that come as flashback.",
    "image": "https://thecba.in/assets/images/Kamlesh%20Singh.jpg",
    "category": "Law & Defence"
  },
  {
    "name": "Arpan Sodani",
    "institution": "Shri Ram College Of Commerce (SRCC)",
    "location": "Delhi University (DU)",
    "quote": "CBA family is the only one who has motivated me throughout my life, which has helped me to achieve great heights in both fields i.e. academic as well as sports.",
    "image": "https://thecba.in/assets/images/Arpan%20Sodani.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Raman Jeengar",
    "institution": "NIT( National Institute of Technology)",
    "location": "Allahbad",
    "quote": "My journey as a student of this school started in June 2014. I am thankful to all my teachers who have left no stone unturned to carve my journey.",
    "image": "https://thecba.in/assets/images/Raman%20Jeengar.jpg",
    "category": "Engineering"
  },
  {
    "name": "Lakshita Upadhyay",
    "institution": "Gargi College",
    "location": "Delhi",
    "quote": "Bonjour! It hasn't been that long that I completed my schoolingat CBA. Although Iwas a part of the CBA family.",
    "image": "https://thecba.in/assets/images/Lakshita%20Upadhyay.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Lokesh Purbia",
    "institution": "Deshbandhu College",
    "location": "Delhi",
    "quote": "CBA helped dream big and widened the point view towards my career.",
    "image": "https://thecba.in/assets/images/Lokesh%20Purbia.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Siddhant Pagaria",
    "institution": "Kirorimal College",
    "location": "Delhi",
    "quote": "Every phase has its own importance. The most important phase is schooling.",
    "image": "https://thecba.in/assets/images/Siddhant%20Pagaria.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Dilip Dave",
    "institution": "Hindu College",
    "location": "Delhi University (DU)",
    "quote": "CBA is the journey of my transformation. It is the place where I got everything which was necessary for my development.",
    "image": "https://thecba.in/assets/images/Dilip%20Dave.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Shrey Vyas",
    "institution": "Ramanujanm Collage",
    "location": "Delhi University (DU)",
    "quote": "CBA also showed me a clear road to my goal that was vague at that time. The ideology of sir and ma’am to view school as a family .",
    "image": "https://thecba.in/assets/images/Shrey%20Vyas.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Nikita Rathore",
    "institution": "Dolatram College,",
    "location": "Delhi",
    "quote": "CBA is a combination of quality education as well as discipline & this is the reason our parents rely upon school regarding our future.",
    "image": "https://thecba.in/assets/images/Nikita%20Rathore.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Sunil Suthar",
    "institution": "Hindu College,",
    "location": "Delhi",
    "quote": "I joined CBA in 11th class. I was a good student but my nature was introvert. After joining CBA, I explored myself.",
    "image": "https://thecba.in/assets/images/Sunil%20Suthar.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Rumit Nagori",
    "institution": "VIT (Vellore Institute of Technology)",
    "location": "Vellore",
    "quote": "CBA introduced to diverse sources from which they are able to acquire tremendous information, which is important for their growth.",
    "image": "https://thecba.in/assets/images/Rumit%20Nagori.jpg",
    "category": "Engineering"
  },
  {
    "name": "Mansi Gupta",
    "institution": "MIT WPU College",
    "location": "Pune",
    "quote": "Director Sir & Principal Ma'am started school with a very different ideology. A school generally focuses on academics only but CBA focuses on personality development too.",
    "image": "https://thecba.in/assets/images/Mansi%20Gupta.jpg",
    "category": "Engineering"
  },
  {
    "name": "Drushti Rathi",
    "institution": "Christ College",
    "location": "Bengaluru",
    "quote": "CBA has never been a school for me but a family. When I say family, I mean it. From studies to personal guidance, whatever I asked teachers, I always got it.",
    "image": "https://thecba.in/assets/images/drushti%20rathi.jpeg",
    "category": "Universities & CA"
  },
  {
    "name": "Ronak Maheshwari",
    "institution": "MIT (Maharashtra Institute of Technology), WPU College",
    "location": "Pune",
    "quote": "CBA has enlightened us with exposure and perspective toawars life and career.",
    "image": "https://thecba.in/assets/images/Ronak%20Maheshwari.jpg",
    "category": "Engineering"
  },
  {
    "name": "Khushi Girnara",
    "institution": "Nirma University",
    "location": "Ahemdabad",
    "quote": "I have been studying in CBA since standard 2. This beginning in CBA has helped me a lot to reach near my goal.",
    "image": "https://thecba.in/assets/images/Khushi%20Girnara.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Jitendra Singh",
    "institution": "Nirma University",
    "location": "Ahemdabad",
    "quote": "CBA is not a school it’s a family. CBA has taught me infinite things about education as well as my life.",
    "image": "https://thecba.in/assets/images/Jitendra%20Singh.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Kritika Sanadhya",
    "institution": "RIE (Regional Institute of Education)",
    "location": "Ajmer",
    "quote": "CBA has provided a number of opportunities and exposure during my 13 years of school life.",
    "image": "https://thecba.in/assets/images/Kritika%20Sanadhya.jpg",
    "category": "Design & Ed."
  },
  {
    "name": "Priyal Maheshwari",
    "institution": "Nirma University",
    "location": "(Ahemdabad)",
    "quote": "For me, CBA is not just a school but my second home where I have had the most amazing and memorable days of my life.",
    "image": "https://thecba.in/assets/images/Priyal%20Maheshwari.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Rishi Kumawat",
    "institution": "Aayojan School of Architecture",
    "location": "Jaipur",
    "quote": "My journey in CBA started as a foundation laid for a strong & firm building turning out to be a good attitude.",
    "image": "https://thecba.in/assets/images/Rishi%20Kumawat.jpg",
    "category": "Design & Ed."
  },
  {
    "name": "Chanchal Bhatia",
    "institution": "Janardan Rai Vidhyapeeth",
    "location": "Udaipur",
    "quote": "First of all, I am grateful to be a part of CBA family. The eight years of my life in this school were glorious.",
    "image": "https://thecba.in/assets/images/Chanchal%20Bhatia.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Kaushal Khandelwal",
    "institution": "American International Institute of Medical Science",
    "location": "Udaipur",
    "quote": "First of all a heartful thank you to the whole CBA family and especially to the gems of the school Mrs. Sheetal Ma’am and Mr. Shiv Hari Sir.",
    "image": "https://thecba.in/assets/images/Kaushal%20Khandelwal.jpg",
    "category": "Medical"
  },
  {
    "name": "Khushi Swarnkar",
    "institution": "College of Dairy and Food Technology",
    "location": "Udaipur",
    "quote": "I studied in CBA for 8 years & CBA helped a lot in building my personality. As I got exposure to various other fields.",
    "image": "https://thecba.in/assets/images/Khushi%20Swarnkar.jpg",
    "category": "Medical"
  },
  {
    "name": "CA Nayan Madrecha",
    "institution": "CA (Charted Accountant)",
    "location": "Former Article Assistant KPMG",
    "quote": "First of all I am very grateful to CBA for being a part of my lifes journey. CBA is not just a school but a family.",
    "image": "https://thecba.in/assets/images/Nayan%20Madrecha.jpeg",
    "category": "Universities & CA"
  },
  {
    "name": "Shubham Somani",
    "institution": "CA, (Chartered Accountant)",
    "location": "Udaipur",
    "quote": "CBA has led to my overall personality development. CBA has taught me how to handle an adverse situation.",
    "image": "https://thecba.in/assets/images/Shubham%20Somani.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Neha Chechani",
    "institution": "Cashfree(Senior Growth Associate)",
    "location": "Banglore",
    "quote": "The name ‘The Creative Brain Academy’ justifies itself. The moto of the school is to develop kids multidimensionally which it always proves.",
    "image": "https://thecba.in/assets/images/Neha%20Chechani.jpg",
    "category": "Corporate"
  },
  {
    "name": "Rohit Lakhotia",
    "institution": "PWC, (Asia’s Top Audit Firm)",
    "location": "Mumbai",
    "quote": "After coming and studying in the school I developed discipline, belief in myself and many more qualities.",
    "image": "https://thecba.in/assets/images/Rohit%20Lakhotia.jpg",
    "category": "Corporate"
  },
  {
    "name": "Mohit Ameta",
    "institution": "TCS, (Tata Consultancy Services)",
    "location": "Ahemdabad",
    "quote": "I am alumnus of The \"Creative Brain Academy\" the symbol of Perfection and Jack of all trends in Rajsamand.",
    "image": "https://thecba.in/assets/images/Mohit%20Ameta.jpg",
    "category": "Corporate"
  },
  {
    "name": "Kartik Kumawat",
    "institution": "TCS, (Tata Consultancy Services)",
    "location": "Ahemdabad",
    "quote": "For me CBA was not just school, You are the FAMILY. Team CBA paid attention to mine every small & large stuff.",
    "image": "https://thecba.in/assets/images/Kartik%20Kumawat.jpg",
    "category": "Corporate"
  },
  {
    "name": "Priyanshu Somani",
    "institution": "INFOSYS (Specialist Programmer)",
    "location": "Pune",
    "quote": "CBA is not just a school, it's a family. It has taught me great lessons. CBA has always helped and guided me to achieve my goals.",
    "image": "https://thecba.in/assets/images/Priyanshu%20Somani.jpg",
    "category": "Corporate"
  },
  {
    "name": "Aryan Sharma",
    "institution": "Accenture",
    "location": "Banglore",
    "quote": "My school always taught me good grades and high scores were not always necessary but all then.",
    "image": "https://thecba.in/assets/images/Aryan%20Sharma.jpg",
    "category": "Corporate"
  },
  {
    "name": "Pooja Bhatia",
    "institution": "Sarva Yoga Fitness, (C.E.O.)",
    "location": "",
    "quote": "This is Dr. Pooja Bhatia from Nathdwara, who has been graduated by bachelor in physiotherapy",
    "image": "https://thecba.in/assets/images/Pooja%20Bhatia.jpg",
    "category": "Corporate"
  },
  {
    "name": "Himanshi Kabra",
    "institution": "Darshan Dental College",
    "location": "Udaipur",
    "quote": "CBA is a platform where you get the opportunity not only to dream big but also to achieve it.",
    "image": "https://thecba.in/assets/images/Himanshi%20Kabra.jpg",
    "category": "Medical"
  },
  {
    "name": "Abhidev Sharma",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Abhidev%20Sharma.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Arihant Jain",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Arihant%20Jain.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Sanskar Bhatia",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Sanskar%20Bhatia.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Naman Trivedi",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Naman%20Trivedi.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Ishit Parikh",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Ishit%20Parikh.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Devang Hiran",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Devang%20Hiran.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Aayushman Singh",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Aayushman%20Singh.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Kushal Purohit",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "",
    "image": "https://thecba.in/assets/images/Kushal%20Purohit.jpeg",
    "category": "Universities & CA"
  },
  {
    "name": "Tapasya Salvi",
    "institution": "Govt. Medical College",
    "location": "Ratlam",
    "quote": "I am thankful to entire CBA family for giving me such a great school life and helping me building my career.",
    "image": "https://thecba.in/assets/images/tpasya.jpeg",
    "category": "Medical"
  },
  {
    "name": "Pratham Lodha",
    "institution": "VIT (Vellore Institute of Technology)",
    "location": "Bhopal",
    "quote": "I want to thank my CBA family for this achievement because without them I won’t be able to achieve it",
    "image": "https://thecba.in/assets/images/Pratham%20Lodha.jpeg",
    "category": "Engineering"
  },
  {
    "name": "Keerti Thakkar",
    "institution": "H.R. College Of Commerce & Economics",
    "location": "Mumbai",
    "quote": "Shiv Hari sir has made all possible efforts to prepare each and every child of CBA and bring a new challenge in the society.",
    "image": "https://thecba.in/assets/images/keerti%20thakkar.jpeg",
    "category": "Universities & CA"
  },
  {
    "name": "Harsh Soni",
    "institution": "GOVT. Medical College",
    "location": "Bhilwara",
    "quote": "",
    "image": "https://thecba.in/assets/images/harsh%20soni.jpg",
    "category": "Medical"
  },
  {
    "name": "Tina Tungaria",
    "institution": "GOVT. Medical College",
    "location": "Datia",
    "quote": "",
    "image": "https://thecba.in/assets/images/tina%20tungaria.jpg",
    "category": "Medical"
  },
  {
    "name": "Srishti Pagaria",
    "institution": "MIT-WPU (Maharashtra Institute Of Technology)",
    "location": "Pune",
    "quote": "",
    "image": "https://thecba.in/assets/images/srishti%20pagaria.jpg",
    "category": "Engineering"
  },
  {
    "name": "Shubhi Joshi",
    "institution": "GEETANJALI INSTITUTE OF PHYSIOTHERAPY",
    "location": "Udaipur",
    "quote": "",
    "image": "https://thecba.in/assets/images/shubhi%20joshi.jpg",
    "category": "Medical"
  },
  {
    "name": "Aagya Bagora",
    "institution": "DU, DELHI UNIVERSITY, (Matreyi College)",
    "location": "Delhi",
    "quote": "",
    "image": "https://thecba.in/assets/images/aagya%20bagora.jpg",
    "category": "Universities & CA"
  },
  {
    "name": "Yash Paliwal",
    "institution": "DU, DELHI UNIVERSITY (Kirorimal College)",
    "location": "Delhi",
    "quote": "",
    "image": "https://thecba.in/assets/images/yash%20paliwal.jpg",
    "category": "Universities & CA"
  }
];

export const ALUMNI_LEGACY_SLIDES: string[] = [
  "https://thecba.in/assets/images/1.jpg",
  "https://thecba.in/assets/images/2.jpg",
  "https://thecba.in/assets/images/3.jpg",
  "https://thecba.in/assets/images/4.jpg",
  "https://thecba.in/assets/images/5.jpg",
  "https://thecba.in/assets/images/6.jpg",
  "https://thecba.in/assets/images/7.jpg",
  "https://thecba.in/assets/images/8.jpg",
  "https://thecba.in/assets/images/9.jpg",
  "https://thecba.in/assets/images/10.jpg",
  "https://thecba.in/assets/images/11.jpg",
];
