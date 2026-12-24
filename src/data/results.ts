export type ResultClass = "5th" | "8th" | "10th" | "12th";

export interface ResultRecord {
  classLevel: ResultClass;
  yearTag: string;
  year: string;
  yearNum: number;
  title: string;
  image: string;
}

export const RESULT_CLASSES: { key: ResultClass; label: string; shortLabel: string }[] = [
  { key: "12th", label: "Class 12th Board", shortLabel: "12th Class" },
  { key: "10th", label: "Class 10th Board", shortLabel: "10th Class" },
  { key: "8th", label: "Class 8th Board", shortLabel: "8th Class" },
  { key: "5th", label: "Class 5th Board", shortLabel: "5th Class" },
];

export const RESULTS: ResultRecord[] = [
  {
    classLevel: "12th",
    yearTag: "12th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "12th Result 2024-25",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/31086068_d_result_2024-25.jpg",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "10th board result 2024-25",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/31946246_d_result_2024-25.jpg",
  },
  {
    classLevel: "8th",
    yearTag: "8th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "8th board result 2024-25",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/52975869_d_result_2024-25.jpg",
  },
  {
    classLevel: "5th",
    yearTag: "5th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "5th board result 2024-25",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/50240886_th_board_2024-25.jpg",
  },
  {
    classLevel: "12th",
    yearTag: "12th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "12th result 2023-24",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/84931099_th_result_23-24.jpeg",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "10th result 2023-24",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/63112149_th_result-23-24.jpeg",
  },
  {
    classLevel: "8th",
    yearTag: "8th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "8th result 2023-24",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/5821459_th_result_23-24.jpeg",
  },
  {
    classLevel: "5th",
    yearTag: "5th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "5th result 2023-24",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/website_management/98198121_th_result_23-24.jpeg",
  },
  {
    classLevel: "12th",
    yearTag: "12th_2022",
    year: "2022-2023",
    yearNum: 2022,
    title: "Blockbuster Results",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/22235460_-20220614-WA0006.jpg",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "SOF Olympiad Gold Medal Winners 2023",
    image:
      "https://cbaschool.in/data-content/simptionerp.com/cbarajsamand/gallery/52707617_-19_07-56-16-564.jpg",
  },
];
