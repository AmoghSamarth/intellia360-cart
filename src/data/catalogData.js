/**
 * Central Intellia360 Maths Syllabus Catalogue (Grades 1–10; 83 lessons total).
 * Grade 9 is included in the selector with an empty chapters list because no Grade 9 modules were supplied.
 * No fake lesson prices or preselected cart statuses are included.
 */

export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const DEFAULT_SELECTED_GRADE = 8;

/**
 * Structured grade-wise syllabus grouped by chapters.
 * Kept separate from React UI components so a backend API can replace it cleanly.
 */
export const SYLLABUS_BY_GRADE = {
  1: {
    grade: 'Grade 1',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: 'Numbers and Counting',
        lessons: [
          {
            id: 'g1-ch1-counting-numbers-up-to-100',
            title: 'Counting numbers up to 100',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: 'Addition',
        lessons: [
          {
            id: 'g1-ch2-number-bonds-for-addition',
            title: 'Number bonds for addition',
            thumbnailCategory: 'addition',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: 'Subtraction',
        lessons: [
          {
            id: 'g1-ch3-number-bonds-for-subtraction',
            title: 'Number bonds for subtraction',
            thumbnailCategory: 'subtraction',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: 'Introduction to Multiplication and Division',
        lessons: [
          {
            id: 'g1-ch4-basic-sharing-and-grouping-concepts',
            title: 'Basic sharing and grouping concepts',
            thumbnailCategory: 'division',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: 'Measurement',
        lessons: [
          {
            id: 'g1-ch5-measuring-using-non-standard-units',
            title: 'Measuring using non-standard units',
            thumbnailCategory: 'measurement',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: 'Geometry (Shapes)',
        lessons: [
          {
            id: 'g1-ch6-circle',
            title: 'Circle',
            thumbnailCategory: 'circles',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: 'Patterns',
        lessons: [
          {
            id: 'g1-ch7-recognising-number-patterns',
            title: 'Recognising Number Patterns',
            thumbnailCategory: 'patterns',
          },
        ],
      },
    ],
  },

  2: {
    grade: 'Grade 2',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: 'Chapter 1 : Numbers to 200',
        lessons: [
          {
            id: 'g2-ch1-counting-numbers-up-to-200',
            title: 'Counting numbers up to 200',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: 'Chapter 2 : Addition within 100',
        lessons: [
          {
            id: 'g2-ch2-addition-without-regrouping',
            title: 'Addition without regrouping',
            thumbnailCategory: 'addition',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: 'Chapter 3 : Subtraction within 100',
        lessons: [
          {
            id: 'g2-ch3-subtraction-without-regrouping',
            title: 'Subtraction without regrouping',
            thumbnailCategory: 'subtraction',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: 'Chapter 4 : Numbers to 1,000',
        lessons: [
          {
            id: 'g2-ch4-counting-to-1000',
            title: 'Counting to 1,000',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: 'Chapter 5 : Addition and Subtraction within 1,000',
        lessons: [
          {
            id: 'g2-ch5-column-addition',
            title: 'Column addition',
            thumbnailCategory: 'addition',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: 'Chapter 6 : Measurement',
        lessons: [
          {
            id: 'g2-ch6-length-cm-and-m',
            title: 'Length: cm and m',
            thumbnailCategory: 'measurement',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: 'Chapter 7 : Multiplication',
        lessons: [
          {
            id: 'g2-ch7-multiplication-as-repeated-addition',
            title: 'Multiplication as repeated addition',
            thumbnailCategory: 'multiplication',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: 'Chapter 8 : Division',
        lessons: [
          {
            id: 'g2-ch8-division-as-equal-sharing',
            title: 'Division as equal sharing',
            thumbnailCategory: 'division',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: 'Chapter 9 : Geometry',
        lessons: [
          {
            id: 'g2-ch9-2d-shapes-square-rectangle-triangle-circle',
            title: '2D shapes: square, rectangle, triangle, circle',
            thumbnailCategory: 'geometry-shapes',
          },
        ],
      },
      {
        chapterNumber: 10,
        chapterName: 'Chapter 10 : Money',
        lessons: [
          {
            id: 'g2-ch10-recognizing-coins-and-notes',
            title: 'Recognizing coins and notes',
            thumbnailCategory: 'money',
          },
        ],
      },
      {
        chapterNumber: 11,
        chapterName: 'Chapter 11 : Data Handling',
        lessons: [
          {
            id: 'g2-ch11-reading-pictographs',
            title: 'Reading pictographs',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
    ],
  },

  3: {
    grade: 'Grade 3',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: 'Chapter 1 : Whole Numbers (Up to 10,000)',
        lessons: [
          {
            id: 'g3-ch1-counting-up-to-10000',
            title: 'Counting up to 10,000',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: 'Chapter 2 : Addition and Subtraction',
        lessons: [
          {
            id: 'g3-ch2-addition-and-subtraction-up-to-4-digit-numbers',
            title: 'Addition and subtraction up to 4-digit numbers',
            thumbnailCategory: 'addition',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: 'Chapter 3 : Multiplication',
        lessons: [
          {
            id: 'g3-ch3-multiplication-tables-6-7-8-9',
            title: 'Multiplication tables: 6, 7, 8, 9',
            thumbnailCategory: 'multiplication',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: 'Chapter 4 : Division',
        lessons: [
          {
            id: 'g3-ch4-division-as-sharing-and-grouping',
            title: 'Division as sharing and grouping',
            thumbnailCategory: 'division',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: 'Chapter 5 : Fractions',
        lessons: [
          {
            id: 'g3-ch5-meaning-of-fractions',
            title: 'Meaning of fractions',
            thumbnailCategory: 'fractions',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: 'Chapter 6 : Money',
        lessons: [
          {
            id: 'g3-ch6-money-in-dollars-and-cents',
            title: 'Money in dollars and cents',
            thumbnailCategory: 'money',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: 'Chapter 7 : Measurement',
        lessons: [
          {
            id: 'g3-ch7-length',
            title: 'Length',
            thumbnailCategory: 'measurement',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: 'Chapter 8 : Geometry',
        lessons: [
          {
            id: 'g3-ch8-parallel-and-perpendicular-lines',
            title: 'Parallel and perpendicular lines',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: 'Chapter 9 : Data Handling (Statistics)',
        lessons: [
          {
            id: 'g3-ch9-bar-graphs-vertical-and-horizontal',
            title: 'Bar graphs (vertical and horizontal)',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
    ],
  },

  4: {
    grade: 'Grade 4',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: 'Chapter 1 : Whole Numbers (Up to 100,000)',
        lessons: [
          {
            id: 'g4-ch1-read-and-write-numbers-up-to-100000',
            title: 'Read and write numbers up to 100,000',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: 'Chapter 2 : Addition and Subtraction',
        lessons: [
          {
            id: 'g4-ch2-add-and-subtract-numbers-up-to-5-digits',
            title: 'Add and subtract numbers up to 5 digits',
            thumbnailCategory: 'addition',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: 'Chapter 3 : Multiplication',
        lessons: [
          {
            id: 'g4-ch3-multiplication-facts-up-to-9x9-tables',
            title: 'Multiplication facts (up to 9×9 tables)',
            thumbnailCategory: 'multiplication',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: 'Chapter 4 : Division',
        lessons: [
          {
            id: 'g4-ch4-division-with-remainder',
            title: 'Division with remainder',
            thumbnailCategory: 'division',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: 'Chapter 5 : Factors and Multiples',
        lessons: [
          {
            id: 'g4-ch5-factors-of-numbers',
            title: 'Factors of numbers',
            thumbnailCategory: 'multiplication',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: 'Chapter 6 : Fractions',
        lessons: [
          {
            id: 'g4-ch6-improper-fractions-mixed-numbers',
            title: 'Improper fractions → Mixed numbers',
            thumbnailCategory: 'fractions',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: 'Chapter 7 : Decimals',
        lessons: [
          {
            id: 'g4-ch7-decimals-up-to-2-decimal-places',
            title: 'Decimals up to 2 decimal places',
            thumbnailCategory: 'decimals',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: 'Chapter 8 : Measurement',
        lessons: [
          {
            id: 'g4-ch8-time',
            title: 'Time',
            thumbnailCategory: 'time',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: 'Chapter 9 : Geometry',
        lessons: [
          {
            id: 'g4-ch9-lines',
            title: 'Lines',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 10,
        chapterName: 'Chapter 10 : Data Handling (Statistics)',
        lessons: [
          {
            id: 'g4-ch10-tables-and-charts',
            title: 'Tables and charts',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
    ],
  },

  5: {
    grade: 'Grade 5',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: 'Chapter 1 : Whole Numbers',
        lessons: [
          {
            id: 'g5-ch1-numbers-up-to-10000000',
            title: 'Numbers up to 10,000,000',
            thumbnailCategory: 'counting-numbers',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: 'Chapter 2 : Fractions',
        lessons: [
          {
            id: 'g5-ch2-understanding-fractions',
            title: 'Understanding fractions',
            thumbnailCategory: 'fractions',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: 'Chapter 3 : Decimals',
        lessons: [
          {
            id: 'g5-ch3-place-value-up-to-three-decimal-places',
            title: 'Place value up to three decimal places',
            thumbnailCategory: 'decimals',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: 'Chapter 4 : Percentage',
        lessons: [
          {
            id: 'g5-ch4-understanding-percentages',
            title: 'Understanding percentages',
            thumbnailCategory: 'percentage',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: 'Chapter 5 : Ratio',
        lessons: [
          {
            id: 'g5-ch5-understanding-ratio',
            title: 'Understanding ratio',
            thumbnailCategory: 'ratio-proportion',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: 'Chapter 6 : Measurement',
        lessons: [
          {
            id: 'g5-ch6-length-metric-conversions',
            title: 'Length metric conversions',
            thumbnailCategory: 'measurement',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: 'Chapter 7 : Volume',
        lessons: [
          {
            id: 'g5-ch7-cubic-units',
            title: 'Cubic units',
            thumbnailCategory: 'volume-cubes',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: 'Chapter 8 : Time',
        lessons: [
          {
            id: 'g5-ch8-time-intervals',
            title: 'Time intervals',
            thumbnailCategory: 'time',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: 'Chapter 9 : Speed / Rate (Introduction)',
        lessons: [
          {
            id: 'g5-ch9-simple-rate-problems',
            title: 'Simple rate problems',
            thumbnailCategory: 'speed-rate',
          },
        ],
      },
      {
        chapterNumber: 10,
        chapterName: 'Chapter 10 : Area',
        lessons: [
          {
            id: 'g5-ch10-area-of-rectangles',
            title: 'Area of rectangles',
            thumbnailCategory: 'area-perimeter',
          },
        ],
      },
      {
        chapterNumber: 11,
        chapterName: 'Chapter 11 : Geometry',
        lessons: [
          {
            id: 'g5-ch11-types-of-angles',
            title: 'Types of angles',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 12,
        chapterName: 'Chapter 12 : Statistics',
        lessons: [
          {
            id: 'g5-ch12-line-graphs',
            title: 'Line graphs',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
    ],
  },

  6: {
    grade: 'Grade 6',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch1-division-of-fractions',
            title: 'Division of fractions',
            thumbnailCategory: 'fractions',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch2-equivalent-ratios',
            title: 'Equivalent ratios',
            thumbnailCategory: 'ratio-proportion',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch3-percentage-increase-and-decrease',
            title: 'Percentage increase and decrease',
            thumbnailCategory: 'percentage',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch4-variables',
            title: 'Variables',
            thumbnailCategory: 'algebra',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch5-angles-on-a-straight-line',
            title: 'Angles on a straight line',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch6-radius',
            title: 'Radius',
            thumbnailCategory: 'circles',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch7-composite-figures-involving-circles',
            title: 'Composite figures involving circles',
            thumbnailCategory: 'circles',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch8-cubes',
            title: 'Cubes',
            thumbnailCategory: 'volume-cubes',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: null,
        lessons: [
          {
            id: 'g6-ch9-mean-average',
            title: 'Mean (Average)',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
    ],
  },

  7: {
    grade: 'Grade 7',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch1-data-handling-and-probabilites-statistics',
            title: 'Data Handling and Probabilites Statistics',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch2-sharing-in-a-ratio',
            title: 'Sharing in a Ratio',
            thumbnailCategory: 'ratio-proportion',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch3-percentage-fractions-and-decimals',
            title: 'Percentage, Fractions & Decimals',
            thumbnailCategory: 'percentage',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch4-variables-and-algebraic-notation',
            title: 'Variables & Algebraic Notation',
            thumbnailCategory: 'algebra',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch5-understanding-equations',
            title: 'Understanding Equations',
            thumbnailCategory: 'algebra',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch6-visual-patterns',
            title: 'Visual Patterns',
            thumbnailCategory: 'patterns',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch7-points-lines-and-segments',
            title: 'Points, Lines & Segments',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch8-classifications-of-triangles',
            title: 'Classifications of Triangles',
            thumbnailCategory: 'geometry-shapes',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch9-perimeter-of-2d-shapes',
            title: 'Perimeter of 2D Shapes',
            thumbnailCategory: 'area-perimeter',
          },
        ],
      },
      {
        chapterNumber: 10,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch10-cartesian-plane',
            title: 'Cartesian Plane',
            thumbnailCategory: 'cartesian-coordinates',
          },
        ],
      },
      {
        chapterNumber: 11,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch11-data-collection-and-tables',
            title: 'Data Collection and Tables',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
      {
        chapterNumber: 12,
        chapterName: null,
        lessons: [
          {
            id: 'g7-ch12-chance-and-uncertainty',
            title: 'Chance & Uncertainty',
            thumbnailCategory: 'probability',
          },
        ],
      },
    ],
  },

  8: {
    grade: 'Grade 8',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch1-algebraic-terms',
            title: 'Algebraic terms',
            thumbnailCategory: 'algebra-terms',
          },
        ],
      },
      {
        chapterNumber: 2,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch2-solving-linear-equations',
            title: 'Solving linear equations',
            thumbnailCategory: 'algebra',
          },
        ],
      },
      {
        chapterNumber: 3,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch3-representing-solutions-on-number-lines',
            title: 'Representing Solutions On Number Lines',
            thumbnailCategory: 'number-lines',
          },
        ],
      },
      {
        chapterNumber: 4,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch4-direct-proportion',
            title: 'Direct proportion',
            thumbnailCategory: 'ratio-proportion',
          },
        ],
      },
      {
        chapterNumber: 5,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch5-percentage-increase-decrease',
            title: 'Percentage increase/decrease',
            thumbnailCategory: 'percentage',
          },
        ],
      },
      {
        chapterNumber: 6,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch6-cartesian-coordinates',
            title: 'Cartesian coordinates',
            thumbnailCategory: 'cartesian-coordinates',
          },
        ],
      },
      {
        chapterNumber: 7,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch7-angles',
            title: 'Angles',
            thumbnailCategory: 'angles-lines',
          },
        ],
      },
      {
        chapterNumber: 8,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch8-congruent-figures',
            title: 'Congruent figures',
            thumbnailCategory: 'congruence-similarity',
          },
        ],
      },
      {
        chapterNumber: 9,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch9-pythagorean-relationships',
            title: 'Pythagorean relationships',
            thumbnailCategory: 'congruence-similarity',
          },
        ],
      },
      {
        chapterNumber: 10,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch10-area-and-perimeter',
            title: 'Area and perimeter',
            thumbnailCategory: 'area-perimeter',
          },
        ],
      },
      {
        chapterNumber: 11,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch11-data-collection',
            title: 'Data collection',
            thumbnailCategory: 'statistics-graphs',
          },
        ],
      },
      {
        chapterNumber: 12,
        chapterName: null,
        lessons: [
          {
            id: 'g8-ch12-experimental-probability',
            title: 'Experimental probability',
            thumbnailCategory: 'probability',
          },
        ],
      },
    ],
  },

  9: {
    grade: 'Grade 9',
    chapters: [],
  },

  10: {
    grade: 'Grade 10',
    chapters: [
      {
        chapterNumber: 1,
        chapterName: null,
        lessons: [
          {
            id: 'g10-ch1-similarity-and-congruence',
            title: 'Similarity and Congruence',
            thumbnailCategory: 'congruence-similarity',
          },
        ],
      },
    ],
  },
};

/**
 * Normalized flat catalog derived from `SYLLABUS_BY_GRADE` so every lesson exists once.
 */
export const LESSONS_CATALOG = GRADES.flatMap((gradeNumber) => {
  const gradeGroup = SYLLABUS_BY_GRADE[gradeNumber];
  if (!gradeGroup) return [];

  return gradeGroup.chapters.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({
      id: lesson.id,
      grade: gradeNumber,
      gradeLabel: gradeGroup.grade,
      chapterNumber: chapter.chapterNumber,
      chapterName: chapter.chapterName,
      title: lesson.title,
      status: 'available',
      thumbnailCategory: lesson.thumbnailCategory,
    }))
  );
});

export function getLessonsForGrade(gradeNumber) {
  return LESSONS_CATALOG.filter((lesson) => lesson.grade === gradeNumber);
}

export function getLessonById(lessonId) {
  return LESSONS_CATALOG.find((lesson) => lesson.id === lessonId) || null;
}

export function formatChapterLabel(lesson) {
  if (!lesson.chapterName) {
    return `Chapter ${lesson.chapterNumber}`;
  }
  if (lesson.chapterName.startsWith('Chapter ')) {
    return lesson.chapterName;
  }
  return `Chapter ${lesson.chapterNumber} · ${lesson.chapterName}`;
}

export const MEMBERSHIP_PLANS = [
  {
    id: 'plus',
    name: 'Plus',
    description: 'Everything your child needs to learn math, personalised.',
    yearlyPrice: 300.0,
    monthlyPrice: 35.0,
    badgeTone: 'teal',
  },
  {
    id: 'ultra',
    name: 'Ultra',
    description: 'The most tutor time, bonus gems and priority help.',
    yearlyPrice: 4199.0,
    monthlyPrice: 449.0,
    badgeTone: 'amber',
  },
];


export const TOPIC_FILTERS = [
  'All Topics',
  'Numbers',
  'Fractions',
  'Algebra',
  'Geometry',
  'Measurement',
  'Statistics',
];

const CATEGORY_TO_TOPIC = {
  'counting-numbers': 'Numbers',
  addition: 'Numbers',
  subtraction: 'Numbers',
  multiplication: 'Numbers',
  division: 'Numbers',
  money: 'Numbers',
  patterns: 'Numbers',
  fractions: 'Fractions',
  decimals: 'Fractions',
  percentage: 'Fractions',
  'ratio-proportion': 'Fractions',
  algebra: 'Algebra',
  'algebra-terms': 'Algebra',
  'number-lines': 'Algebra',
  'cartesian-coordinates': 'Algebra',
  'geometry-shapes': 'Geometry',
  'angles-lines': 'Geometry',
  circles: 'Geometry',
  'congruence-similarity': 'Geometry',
  'volume-cubes': 'Geometry',
  'area-perimeter': 'Geometry',
  measurement: 'Measurement',
  time: 'Measurement',
  'speed-rate': 'Measurement',
  'statistics-graphs': 'Statistics',
  probability: 'Statistics',
};

const CATEGORY_SEARCH_KEYWORDS = {
  'counting-numbers': 'numbers counting',
  addition: 'numbers addition',
  subtraction: 'numbers subtraction',
  multiplication: 'numbers multiplication',
  division: 'numbers division',
  money: 'numbers money',
  patterns: 'numbers patterns',
  fractions: 'fractions',
  decimals: 'decimals',
  percentage: 'percentage percent',
  'ratio-proportion': 'ratio proportion',
  algebra: 'algebra equations variables',
  'algebra-terms': 'algebra terms variables',
  'number-lines': 'algebra number lines',
  'cartesian-coordinates': 'algebra coordinates graph',
  'geometry-shapes': 'geometry shapes',
  'angles-lines': 'geometry angles lines',
  circles: 'geometry circles',
  'congruence-similarity': 'geometry congruence similarity',
  'volume-cubes': 'geometry volume cubes',
  'area-perimeter': 'geometry measurement area perimeter',
  measurement: 'measurement length',
  time: 'measurement time',
  'speed-rate': 'measurement speed rate',
  'statistics-graphs': 'statistics data graphs charts',
  probability: 'statistics probability chance',
};

export function getLessonTopic(lesson) {
  return CATEGORY_TO_TOPIC[lesson?.thumbnailCategory] || 'Numbers';
}

/**
 * Filters syllabus lessons by grade ('all' or 1..10), topic pill, and case-insensitive search query
 * matching title, chapter name, chapter number, grade label, and topic keywords.
 */
export function filterLessons({
  grade = 'all',
  topic = 'All Topics',
  query = '',
} = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return LESSONS_CATALOG.filter((lesson) => {
    if (grade !== 'all' && lesson.grade !== grade) {
      return false;
    }

    const lessonTopic = getLessonTopic(lesson);
    if (topic !== 'All Topics' && lessonTopic !== topic) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const keywords = CATEGORY_SEARCH_KEYWORDS[lesson.thumbnailCategory] || lessonTopic;
    const haystack = [
      lesson.title,
      lesson.chapterName || '',
      `chapter ${lesson.chapterNumber}`,
      `grade ${lesson.grade}`,
      keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
