import syed from "../../DATA/Profile Photos/syed-iqrar-naqvi.webp";
import ahmad from "../../DATA/Profile Photos/ahmad-ali.webp";
import mehreen from "../../DATA/Profile Photos/mehreen-fatima.webp";
import parveen from "../../DATA/Profile Photos/parveen-fatima.webp";
import akhlaq from "../../DATA/Profile Photos/akhlaq-abbasi.webp";
import hina from "../../DATA/Profile Photos/hina-munir-raja.webp";
import alizy from "../../DATA/Profile Photos/alizy-aurangzeb.webp";
import raja from "../../DATA/Profile Photos/raja-jawad.webp";
import sadaqat from "../../DATA/Profile Photos/mohammad-sadaqat.webp";

const schoolToUndergraduate = [
  { level: "Grades 1–10", subjects: ["Mathematics", "English", "Computer science", "General science", "Arabic", "Urdu", "Pakistan studies"] },
  { level: "High school and intermediate", subjects: ["Physics", "Mathematics", "Economics", "Arabic", "English"] },
  { level: "Undergraduate", subjects: ["Statistics", "Quantitative reasoning", "Economics"] },
];

export const educators = [
  {
    id: "syed-iqrar-naqvi", name: "Syed Iqrar Naqvi", image: syed,
    subjects: ["Mathematics", "Economics", "Library science"],
    teaching: [...schoolToUndergraduate, { level: "Additional subjects", subjects: ["Library science"] }],
  },
  {
    id: "ahmad-ali", name: "Ahmad Ali", image: ahmad,
    subjects: ["Biology", "Mathematics", "Computer science"],
    teaching: [
      { level: "Grades 1–8", subjects: ["All subjects"] },
      { level: "Grades 9–10", subjects: ["Biology"] },
      { level: "Grades 11–12", subjects: ["Mathematics", "Computer science"] },
    ],
  },
  {
    id: "mehreen-fatima", name: "Mehreen Fatima", image: mehreen,
    subjects: ["Computer science", "Urdu"],
    teaching: [
      { level: "Grades 1–8", subjects: ["All subjects"] },
      { level: "Grades 9–12", subjects: ["Urdu", "Computer science"] },
    ],
  },
  {
    id: "parveen-fatima", name: "Parveen Fatima", image: parveen,
    subjects: ["Biology", "General subjects"],
    teaching: [
      { level: "Grades 1–8", subjects: ["All subjects"] },
      { level: "Grades 9–10", subjects: ["Biology and other subjects"] },
      { level: "Grades 11–12", subjects: ["Biology"] },
    ],
  },
  {
    id: "akhlaq-abbasi", name: "Akhlaq Abbasi", image: akhlaq,
    subjects: ["Mathematics", "Economics", "English"], teaching: schoolToUndergraduate,
  },
  {
    id: "hina-munir-raja", name: "Hina Munir Raja", image: hina,
    subjects: ["Mathematics", "Physics"],
    teaching: [
      { level: "Grades 6–8", subjects: ["Mathematics", "Arithmetic", "Algebra", "Geometry"] },
      { level: "Grades 9–10 and FSc", subjects: ["Mathematics", "Physics", "Algebra", "Trigonometry", "Calculus", "Mechanics", "Electricity"] },
    ],
  },
  {
    id: "alizy-aurangzeb", name: "Alizy Aurangzeb", image: alizy,
    subjects: ["English", "Grammar", "Literature"],
    teaching: [
      { level: "Grades 6–8", subjects: ["English", "Grammar", "Vocabulary", "Reading", "Writing", "Comprehension"] },
      { level: "Grades 9–10 and FSc", subjects: ["English", "Literature", "Essay writing", "Composition", "Grammar", "Exam preparation"] },
    ],
  },
  {
    id: "raja-jawad", name: "Raja Jawad", image: raja,
    subjects: ["Economics", "Mathematics", "Computer science"],
    teaching: [
      { level: "Grades 1–10", subjects: ["All subjects", "Economics", "Computer science", "Mathematics", "English", "Urdu", "Islamiat", "Pakistan studies"] },
      { level: "Computer skills", subjects: ["Computer basics", "Microsoft Word", "Excel", "PowerPoint"] },
    ],
  },
  {
    id: "mohammad-sadaqat", name: "Mohammad Sadaqat", image: sadaqat,
    subjects: ["Physical education", "Sports coaching", "Urdu"],
    teaching: [
      { level: "All school grades", subjects: ["Urdu"] },
      { level: "Grades 9–12", subjects: ["Health and physical education"] },
      { level: "Undergraduate", subjects: ["Sports science", "Physical education"] },
      { level: "Sports coaching", subjects: ["Boxing", "Kickboxing", "Taekwondo", "Wrestling", "MMA", "Fitness"] },
    ],
  },
];
