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
    "classLevel": "5th",
    "yearTag": "5th_2023",
    "year": "2023-2024",
    "yearNum": 2023,
    "title": "8th result 2023 24",
    "image": "https://thecba.in/assets/images/result/8th_result_2023_24.jpeg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "5th Board 2022 23",
    "image": "https://thecba.in/assets/images/result/5th_Board_2022_23.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "5th Board 2021 22",
    "image": "https://thecba.in/assets/images/result/5th_Board_2021_22.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "5th Board 2021 22",
    "image": "https://thecba.in/assets/images/result/5th_Board_2021_22.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "5th Board 2021 22",
    "image": "https://thecba.in/assets/images/result/5th_Board_2021_22.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "5th Board 2021 22",
    "image": "https://thecba.in/assets/images/result/5th_Board_2021_22.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "5th Board 2021 22",
    "image": "https://thecba.in/assets/images/result/5th_Board_2021_22.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "5th Result 2018 19",
    "image": "https://thecba.in/assets/images/result/5th_Result_2018_19.jpg"
  },
  {
    "classLevel": "5th",
    "yearTag": "5th_2017",
    "year": "2017-2018",
    "yearNum": 2017,
    "title": "5th Board 2017 18",
    "image": "https://thecba.in/assets/images/result/5th_Board_2017_18.jpg"
  },
  {
    "classLevel": "8th",
    "yearTag": "8th_2023",
    "year": "2023-2024",
    "yearNum": 2023,
    "title": "5th result 2023 24",
    "image": "https://thecba.in/assets/images/result/5th_result_2023_24.jpeg"
  },
  {
    "classLevel": "8th",
    "yearTag": "8th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "8th Result 2022 23",
    "image": "https://thecba.in/assets/images/result/8th_Result_2022_23.jpg"
  },
  {
    "classLevel": "8th",
    "yearTag": "8th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "8th Result 2021 22",
    "image": "https://thecba.in/assets/images/result/8th_Result_2021_22.jpg"
  },
  {
    "classLevel": "8th",
    "yearTag": "8th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "8th Board 2018 19",
    "image": "https://thecba.in/assets/images/result/8th_Board_2018_19.jpg"
  },
  {
    "classLevel": "8th",
    "yearTag": "8th_2017",
    "year": "2017-2018",
    "yearNum": 2017,
    "title": "8th Board 2017 18",
    "image": "https://thecba.in/assets/images/result/8th_Board_2017_18.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2012",
    "year": "2012-2013",
    "yearNum": 2012,
    "title": "10th 2012 13",
    "image": "https://thecba.in/assets/images/result/10th_2012_13.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2012",
    "year": "2012-2013",
    "yearNum": 2012,
    "title": "2012 13 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2012_13%20Analysis_10th_.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2012",
    "year": "2012-2013",
    "yearNum": 2012,
    "title": "2012 13 Result",
    "image": "https://thecba.in/assets/images/result/2012_13_Result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2013",
    "year": "2013-2014",
    "yearNum": 2013,
    "title": "Result 2013 14",
    "image": "https://thecba.in/assets/images/result/Result_2013_14.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2013",
    "year": "2013-2014",
    "yearNum": 2013,
    "title": "2013 14 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2013_14_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2013",
    "year": "2013-2014",
    "yearNum": 2013,
    "title": "2013 14 Result",
    "image": "https://thecba.in/assets/images/result/2013_14_Result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2014",
    "year": "2014-2015",
    "yearNum": 2014,
    "title": "Result 2014 15",
    "image": "https://thecba.in/assets/images/result/Result_2014_15.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2014",
    "year": "2014-2015",
    "yearNum": 2014,
    "title": "2014 15 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2014_15%20Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2014",
    "year": "2014-2015",
    "yearNum": 2014,
    "title": "2014 15 Result",
    "image": "https://thecba.in/assets/images/result/2014_15_Result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2015",
    "year": "2015-2016",
    "yearNum": 2015,
    "title": "Results 2015 16",
    "image": "https://thecba.in/assets/images/result/Results_2015_16.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2015",
    "year": "2015-2016",
    "yearNum": 2015,
    "title": "2015 16 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2015_16_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2015",
    "year": "2015-2016",
    "yearNum": 2015,
    "title": "2015 16 Results",
    "image": "https://thecba.in/assets/images/result/2015_16_Results.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2016",
    "year": "2016-2017",
    "yearNum": 2016,
    "title": "2016 17 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2016_17_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2017",
    "year": "2017-2018",
    "yearNum": 2017,
    "title": "2017 18 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2017_18_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "10th 2018 19",
    "image": "https://thecba.in/assets/images/result/10th_2018_19.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "2018 9 result",
    "image": "https://thecba.in/assets/images/result/2018_9_result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "2018 19 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2018_19_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2019",
    "year": "2019-2020",
    "yearNum": 2019,
    "title": "Results 2019 20",
    "image": "https://thecba.in/assets/images/result/Results_2019_20.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2019",
    "year": "2019-2020",
    "yearNum": 2019,
    "title": "2019 20 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2019_20_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2020",
    "year": "2020-2021",
    "yearNum": 2020,
    "title": "2020 21 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2020_21_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "Result 2021 22",
    "image": "https://thecba.in/assets/images/result/Result_2021_22.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "2021 22 Analysis 10th",
    "image": "https://thecba.in/assets/images/result/2021_22_Analysis_10th.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "2021 22 Result",
    "image": "https://thecba.in/assets/images/result/2021_22_Result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "2022 23 Result",
    "image": "https://thecba.in/assets/images/result/2022_23_Result.jpg"
  },
  {
    "classLevel": "10th",
    "yearTag": "10th_2023",
    "year": "2023-2024",
    "yearNum": 2023,
    "title": "10th result 2023 24",
    "image": "https://thecba.in/assets/images/result/10th_result_2023_24.jpeg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2014",
    "year": "2014-2015",
    "yearNum": 2014,
    "title": "12th Commerce 2014 15",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2014_15.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2014",
    "year": "2014-2015",
    "yearNum": 2014,
    "title": "Results 2014 15",
    "image": "https://thecba.in/assets/images/result/Results_2014_15.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2015",
    "year": "2015-2016",
    "yearNum": 2015,
    "title": "12th Commerce 2015 16",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2015_16.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2015",
    "year": "2015-2016",
    "yearNum": 2015,
    "title": "12th Science 2015 16",
    "image": "https://thecba.in/assets/images/result/12th_Science_2015_16.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2016",
    "year": "2016-2017",
    "yearNum": 2016,
    "title": "12th Commerce 2016 17",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2016_17.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2016",
    "year": "2016-2017",
    "yearNum": 2016,
    "title": "12th Science 2016 17",
    "image": "https://thecba.in/assets/images/result/12th_Science_2016_17.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2017",
    "year": "2017-2018",
    "yearNum": 2017,
    "title": "12th Commerce 2017 18",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2017_18.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2017",
    "year": "2017-2018",
    "yearNum": 2017,
    "title": "12th Science 2017 18",
    "image": "https://thecba.in/assets/images/result/12th_Science_2017_18.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "12th Commerce 2018 19",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2018_19.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2018",
    "year": "2018-2019",
    "yearNum": 2018,
    "title": "12th Science 2018 19",
    "image": "https://thecba.in/assets/images/result/12th_Science_2018_19.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2019",
    "year": "2019-2020",
    "yearNum": 2019,
    "title": "12th Commerce 2019 20",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2019_20.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2019",
    "year": "2019-2020",
    "yearNum": 2019,
    "title": "12th Science 2019 20",
    "image": "https://thecba.in/assets/images/result/12th_Science_2019_20.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "12th Commerce 2021 22",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2021_22.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2021",
    "year": "2021-2022",
    "yearNum": 2021,
    "title": "12th Result 2021 22",
    "image": "https://thecba.in/assets/images/result/12th_Result_2021_22.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "12th Result arts 2022 23",
    "image": "https://thecba.in/assets/images/result/12th_Result_arts_2022_23.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "12th Result science 2022 23",
    "image": "https://thecba.in/assets/images/result/12th_Result_science_2022_23.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2022",
    "year": "2022-2023",
    "yearNum": 2022,
    "title": "12th Result commerce 2022 23",
    "image": "https://thecba.in/assets/images/result/12th_Result_commerce_2022_23.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2019",
    "year": "2019-2020",
    "yearNum": 2019,
    "title": "12th Commerce 2019 20",
    "image": "https://thecba.in/assets/images/result/12th_Commerce_2019_20.jpg"
  },
  {
    "classLevel": "12th",
    "yearTag": "12th_2023",
    "year": "2023-2024",
    "yearNum": 2023,
    "title": "12th result 23 24",
    "image": "https://thecba.in/assets/images/result/12th_result_23_24.jpeg"
  }
];
