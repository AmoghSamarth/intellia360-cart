import { formatChapterLabel, getLessonTopic } from './catalogData.js';

/**
 * Explicit lesson-specific illustrative previews keyed by lesson ID.
 * Clearly presented as illustrative examples rather than official purchased course text.
 */
const LESSON_SPECIFIC_PREVIEWS = {
  'g8-ch1-algebraic-terms': {
    overview:
      'Introduces how letters (variables) and numbers combine into algebraic terms and expressions in Grade 8 algebra.',
    covers: ['Variables & constants', 'Coefficients', 'Like & unlike terms'],
    exampleExpression: '3x + 2y',
    exampleExplanation:
      'In 3x + 2y, 3 and 2 are coefficients, while x and y are variables representing unknown values. Unlike terms (x and y) stay separate.',
  },
  'g8-ch2-solving-linear-equations': {
    overview:
      'Focuses on finding unknown values that satisfy linear equations by keeping both sides balanced.',
    covers: ['Unknown variables', 'Balancing equations', 'Verifying solutions'],
    exampleExpression: '2x + y = 10',
    exampleExplanation:
      'An equation states that both sides are equal. Substituting known values or isolating a variable reveals values that make 2x + y = 10 true (for example, x = 3, y = 4).',
  },
  'g8-ch3-representing-solutions-on-number-lines': {
    overview:
      'Visualizes ranges of solutions and inequalities along a number line using endpoints and direction arrows.',
    covers: ['Closed vs. open circles', 'Interval direction', 'Reading number lines'],
    exampleExpression: '-1 ≤ x < 1',
    exampleExplanation:
      'A solid dot at -1 shows -1 is included, an open circle at 1 shows 1 is excluded, and the shaded segment covers every value in between.',
  },
  'g8-ch4-direct-proportion': {
    overview:
      'Explores relationships where two quantities increase or decrease together at a constant ratio.',
    covers: ['Constant ratio (y / x = k)', 'Scaling pairs proportionally', 'Proportion graphs'],
    exampleExpression: '2 notebooks = ₹60  →  4 notebooks = ₹120',
    exampleExplanation:
      'When quantity doubles from 2 to 4, total cost doubles proportionally from ₹60 to ₹120 because the unit rate (₹30 per notebook) stays constant.',
  },
  'g8-ch5-percentage-increase-decrease': {
    overview:
      'Calculates relative growth or reduction from an original value expressed out of 100.',
    covers: ['Percent change formula', 'Original vs. new value', 'Real-world comparisons'],
    exampleExpression: '₹100 → ₹120  (+20% increase)',
    exampleExplanation:
      'A rise of ₹20 on an original ₹100 value equals (20 / 100) × 100 = 20% increase.',
  },
  'g8-ch6-cartesian-coordinates': {
    overview:
      'Locates points and plots relationships across quadrants using ordered (x, y) pairs.',
    covers: ['x-axis and y-axis', 'Ordered pairs (x, y)', 'Plotting points'],
    exampleExpression: 'P = (2, 3)',
    exampleExplanation:
      'Start at the origin (0, 0), move 2 units right along the x-axis, and 3 units up along the y-axis to plot point P.',
  },
  'g8-ch7-angles': {
    overview:
      'Examines angle measurements and geometric relationships formed by intersecting and parallel lines.',
    covers: ['Acute, right & obtuse angles', 'Complementary & supplementary pairs', 'Angle reasoning'],
    exampleExpression: 'θ₁ + θ₂ = 180°',
    exampleExplanation:
      'Adjacent angles along a straight line always sum to 180°, allowing an unknown angle to be calculated from its neighbor.',
  },
  'g8-ch8-congruent-figures': {
    overview:
      'Identifies shapes with identical size and shape regardless of rotation or reflection.',
    covers: ['Matching sides & angles', 'Congruence notation (≅)', 'Rigid transformations'],
    exampleExpression: '△ABC ≅ △DEF',
    exampleExplanation:
      'Two triangles are congruent when corresponding sides and corresponding angles match exactly in measure.',
  },
  'g8-ch9-pythagorean-relationships': {
    overview:
      'Relates the three side lengths of a right-angled triangle using squares on its sides.',
    covers: ['Right triangle legs & hypotenuse', 'a² + b² = c²', 'Finding missing sides'],
    exampleExpression: '3² + 4² = 5²  (9 + 16 = 25)',
    exampleExplanation:
      'In a right triangle with legs 3 and 4, the longest side (hypotenuse) has length 5.',
  },
  'g8-ch10-area-and-perimeter': {
    overview:
      'Compares boundary distance (perimeter) and interior surface coverage (area) for 2D shapes.',
    covers: ['Perimeter of boundaries', 'Area unit squares', 'Composite shapes'],
    exampleExpression: 'l = 6, w = 4  →  P = 20, A = 24',
    exampleExplanation:
      'Adding all four sides gives perimeter (20 units), while multiplying length by width gives area (24 square units).',
  },
  'g8-ch11-data-collection': {
    overview:
      'Organizes observations into structured counts and frequency tables for clear interpretation.',
    covers: ['Gathering data systematically', 'Frequency tables', 'Summarizing observations'],
    exampleExpression: 'Tally: ||||  →  Frequency = 4',
    exampleExplanation:
      'Grouping raw counts into organized rows turns scattered responses into readable datasets.',
  },
  'g8-ch12-experimental-probability': {
    overview:
      'Estimates how likely an event is by observing outcomes from repeated trials.',
    covers: ['Trials & outcomes', 'Relative frequency', 'Comparing results'],
    exampleExpression: 'Heads: 7 out of 10 trials  →  7/10',
    exampleExplanation:
      'Experimental probability divides the number of times an outcome occurred by the total number of trials conducted.',
  },
  'g10-ch1-similarity-and-congruence': {
    overview:
      'Distinguishes identical congruent figures from scaled similar figures sharing equal angles and proportional sides.',
    covers: ['Scale factors', 'Corresponding angles', 'Similarity vs. congruence'],
    exampleExpression: 'Sides 3, 4, 5  ~  Sides 6, 8, 10  (×2)',
    exampleExplanation:
      'Doubling every side preserves all angles and produces a similar triangle with scale factor 2.',
  },
};

const CATEGORY_PREVIEW_TEMPLATES = {
  'counting-numbers': {
    overview: (lesson) =>
      `Builds number sense and place-value fluency around "${lesson.title}" in Grade ${lesson.grade}.`,
    covers: ['Number sequence & ordering', 'Place value grouping', 'Reading & writing numbers'],
    exampleExpression: '10, 20, 30, ...',
    exampleExplanation:
      'Grouping numbers by tens, hundreds, or thousands helps count and compare larger quantities accurately.',
  },
  addition: {
    overview: (lesson) =>
      `Develops structured addition strategies for "${lesson.title}" in Grade ${lesson.grade}.`,
    covers: ['Combining quantities', 'Place-value alignment', 'Mental & written sums'],
    exampleExpression: '6 + 4 = 10',
    exampleExplanation:
      'Breaking numbers into parts (number bonds) or aligning place values makes addition clear and reliable.',
  },
  subtraction: {
    overview: (lesson) =>
      `Practices finding differences and taking away quantities in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Part-whole subtraction', 'Comparing differences', 'Checking with addition'],
    exampleExpression: '10 − 4 = 6',
    exampleExplanation:
      'Subtraction reverses addition by finding the remaining part when one part is taken away from the whole.',
  },
  multiplication: {
    overview: (lesson) =>
      `Connects equal groups and repeated addition in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Equal groups & arrays', 'Multiplication facts', 'Number patterns in products'],
    exampleExpression: '3 × 4 = 4 + 4 + 4 = 12',
    exampleExplanation:
      'Three equal groups of 4 items total 12, showing how multiplication speeds up repeated addition.',
  },
  division: {
    overview: (lesson) =>
      `Explores splitting totals into equal shares or groups in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Equal sharing', 'Grouping quantities', 'Quotients & remainders'],
    exampleExpression: '12 ÷ 3 = 4',
    exampleExplanation:
      'Sharing 12 items equally among 3 groups places 4 items in each group.',
  },
  fractions: {
    overview: (lesson) =>
      `Represents parts of a whole and operations on fractions in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Numerator & denominator', 'Visual fraction parts', 'Comparing & operating'],
    exampleExpression: '3/4 of a whole',
    exampleExplanation:
      'A whole split into 4 equal parts with 3 shaded represents the fraction 3/4.',
  },
  decimals: {
    overview: (lesson) =>
      `Extends place value past the decimal point in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Tenths, hundredths & thousandths', 'Decimal place value', 'Connecting to fractions'],
    exampleExpression: '0.25 = 25/100',
    exampleExplanation:
      'Each digit to the right of the decimal point represents a smaller power of ten (tenths, hundredths).',
  },
  percentage: {
    overview: (lesson) =>
      `Explains parts per hundred and real-life percentage comparisons in "${lesson.title}".`,
    covers: ['Parts out of 100', 'Fraction & decimal links', 'Percentage calculations'],
    exampleExpression: '50% = 50/100 = 1/2',
    exampleExplanation:
      'Percent means "out of 100", making it easy to compare proportions across different totals.',
  },
  'ratio-proportion': {
    overview: (lesson) =>
      `Compares quantities side by side using multiplicative relationships in "${lesson.title}".`,
    covers: ['Comparing two quantities', 'Equivalent ratios', 'Scaling evenly'],
    exampleExpression: '2 : 3  =  4 : 6',
    exampleExplanation:
      'Multiplying both parts of a ratio by the same factor keeps the relative comparison unchanged.',
  },
  measurement: {
    overview: (lesson) =>
      `Explores standard and non-standard measurement units in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Comparing lengths & sizes', 'Measurement units', 'Unit conversions'],
    exampleExpression: '1 m = 100 cm',
    exampleExplanation:
      'Consistent units let you measure, compare, and convert lengths accurately.',
  },
  'volume-cubes': {
    overview: (lesson) =>
      `Measures 3D space using unit cubes and solid figures in "${lesson.title}".`,
    covers: ['3D unit cubes', 'Counting space inside solids', 'Volume reasoning'],
    exampleExpression: '2 × 2 × 2 = 8 cubic units',
    exampleExplanation:
      'Stacking unit cubes along length, width, and height fills the interior volume of a solid.',
  },
  time: {
    overview: (lesson) =>
      `Builds fluency reading clocks and calculating durations in "${lesson.title}".`,
    covers: ['Hours & minutes', 'Reading clock faces', 'Elapsed time intervals'],
    exampleExpression: '2:15 PM → 2:45 PM = 30 min',
    exampleExplanation:
      'Tracking start and end times along a clock or timeline reveals how much time has elapsed.',
  },
  'speed-rate': {
    overview: (lesson) =>
      `Connects distance, time, and rate of change in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Rate per unit time', 'Distance & time link', 'Word problem reasoning'],
    exampleExpression: '60 km in 2 hr = 30 km/hr',
    exampleExplanation:
      'Dividing total distance by total time gives the average rate covered per hour.',
  },
  money: {
    overview: (lesson) =>
      `Applies everyday currency values and counting coins or notes in "${lesson.title}".`,
    covers: ['Coins & banknotes', 'Combining money values', 'Making totals'],
    exampleExpression: '₹10 + ₹5 + ₹5 = ₹20',
    exampleExplanation:
      'Grouping currency denominations builds confidence counting and checking everyday totals.',
  },
  patterns: {
    overview: (lesson) =>
      `Identifies repeating and growing rules in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Spotting repeating rules', 'Predicting next terms', 'Visual & number sequences'],
    exampleExpression: '2, 4, 6, 8, ... (+2 each step)',
    exampleExplanation:
      'Finding the rule between consecutive items lets you predict what comes next in the sequence.',
  },
  algebra: {
    overview: (lesson) =>
      `Introduces symbolic expressions and equations in "${lesson.title}" for Grade ${lesson.grade}.`,
    covers: ['Using letters for numbers', 'Building expressions', 'Solving for unknowns'],
    exampleExpression: 'x + 5 = 12  →  x = 7',
    exampleExplanation:
      'Replacing an unknown with a letter allows general rules and missing values to be written clearly.',
  },
  'algebra-terms': {
    overview: (lesson) =>
      `Breaks down terms, coefficients, and variables in "${lesson.title}".`,
    covers: ['Variables & coefficients', 'Algebraic terms', 'Grouping like terms'],
    exampleExpression: '3x + 2y',
    exampleExplanation:
      'Each term combines a number factor and variable letters to represent changing quantities.',
  },
  'number-lines': {
    overview: (lesson) =>
      `Plots numbers, comparisons, and solution ranges along a line in "${lesson.title}".`,
    covers: ['Ordered positions', 'Intervals & endpoints', 'Visual comparisons'],
    exampleExpression: '-1 ≤ x < 1',
    exampleExplanation:
      'Positions further right represent larger values, helping visualize inequalities and bounds.',
  },
  'cartesian-coordinates': {
    overview: (lesson) =>
      `Introduces plotting ordered pairs on horizontal and vertical axes in "${lesson.title}".`,
    covers: ['Horizontal x-axis & vertical y-axis', 'Ordered pairs', 'Graphing points'],
    exampleExpression: '(x, y) = (3, 2)',
    exampleExplanation:
      'Each ordered pair describes a unique position measured across and up from the origin.',
  },
  'geometry-shapes': {
    overview: (lesson) =>
      `Examines sides, vertices, and properties of geometric shapes in "${lesson.title}".`,
    covers: ['Shape attributes', 'Sides & corners', 'Classifying figures'],
    exampleExpression: 'Triangle (3 sides) • Square (4 equal sides)',
    exampleExplanation:
      'Counting sides and checking angles helps distinguish and classify 2D figures.',
  },
  'angles-lines': {
    overview: (lesson) =>
      `Explores lines, intersections, and angle relationships in "${lesson.title}".`,
    covers: ['Line relationships', 'Measuring turns (angles)', 'Geometric properties'],
    exampleExpression: 'Right angle = 90°',
    exampleExplanation:
      'Angles measure the turn between two rays meeting at a vertex.',
  },
  circles: {
    overview: (lesson) =>
      `Studies circular geometry, radii, and curved boundaries in "${lesson.title}".`,
    covers: ['Center & radius', 'Circular boundaries', 'Composite shapes'],
    exampleExpression: 'Diameter = 2 × r',
    exampleExplanation:
      'Every point on a circle sits the same distance (the radius r) from its center.',
  },
  'area-perimeter': {
    overview: (lesson) =>
      `Computes boundary length and enclosed area in "${lesson.title}".`,
    covers: ['Boundary perimeter', 'Surface area', 'Rectangular grids'],
    exampleExpression: 'Area = length × width',
    exampleExplanation:
      'Perimeter traces around the outside edge, while area counts unit squares inside the shape.',
  },
  'congruence-similarity': {
    overview: (lesson) =>
      `Compares matching and scaled geometric figures in "${lesson.title}".`,
    covers: ['Corresponding sides & angles', 'Proportional scaling', 'Geometric proofs'],
    exampleExpression: '△ABC ≅ △DEF',
    exampleExplanation:
      'Comparing side ratios and angle measures reveals whether figures are identical or scaled.',
  },
  'statistics-graphs': {
    overview: (lesson) =>
      `Turns numerical data into visual charts, tables, and summary measures in "${lesson.title}".`,
    covers: ['Reading charts & tables', 'Comparing frequencies', 'Data interpretation'],
    exampleExpression: 'Category A: 4  |  Category B: 7',
    exampleExplanation:
      'Charts and tables make trends, highest values, and comparisons visible at a glance.',
  },
  probability: {
    overview: (lesson) =>
      `Introduces likelihood, chance experiments, and uncertain outcomes in "${lesson.title}".`,
    covers: ['Possible outcomes', 'Measuring likelihood', 'Experimental trials'],
    exampleExpression: 'Likely vs. Unlikely outcomes',
    exampleExplanation:
      'Probability compares how many ways an event can happen against all possible outcomes.',
  },
};

/**
 * Builds unique preview metadata for any of the 83 syllabus lessons using
 * only genuine syllabus fields plus clearly labelled illustrative examples.
 */
export function getLessonPreviewContent(lesson) {
  if (!lesson) return null;

  const specific = LESSON_SPECIFIC_PREVIEWS[lesson.id];
  const template =
    CATEGORY_PREVIEW_TEMPLATES[lesson.thumbnailCategory] ||
    CATEGORY_PREVIEW_TEMPLATES['counting-numbers'];

  const chapterLabel = formatChapterLabel(lesson);
  const topic = getLessonTopic(lesson);

  if (specific) {
    return {
      title: lesson.title,
      gradeLabel: `Grade ${lesson.grade}`,
      chapterLabel,
      topic,
      overview: specific.overview,
      covers: specific.covers,
      exampleExpression: specific.exampleExpression,
      exampleExplanation: specific.exampleExplanation,
      isIllustrativeExample: true,
    };
  }

  const baseOverview =
    typeof template.overview === 'function' ? template.overview(lesson) : template.overview;

  return {
    title: lesson.title,
    gradeLabel: `Grade ${lesson.grade}`,
    chapterLabel,
    topic,
    overview: `${baseOverview} (${chapterLabel}).`,
    covers: template.covers,
    exampleExpression: template.exampleExpression,
    exampleExplanation: template.exampleExplanation,
    isIllustrativeExample: true,
  };
}

export function getLessonPreviewPath(lessonId) {
  return `/lesson/${encodeURIComponent(lessonId)}`;
}

export function parseLessonIdFromPath(pathname = '/') {
  const match = String(pathname).match(/^\/lesson\/([^/?#]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}
