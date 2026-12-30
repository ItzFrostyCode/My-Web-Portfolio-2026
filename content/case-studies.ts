/** Team projects: their case study says "we" instead of "I" (e.g. "What we built"). */
export const teamProjects = new Set<string>(["sutura"]);

/**
 * Optional short headline for each project's case-study hero card.
 * Projects not listed here fall back to their subtitle, so new projects work automatically.
 */
export const caseStudyTaglines: Record<string, string> = {
  sutura: "From fitting to finished garment.",
  "laundry-hub": "Find a shop. Track your laundry.",
  "mercedes-amg-gt-showcase": "The art of performance.",
  "ssc-sti-college-davao": "One home for every campus update.",
  "tobbie-llenado-financial-advisor": "Plan for the people who count on you.",
  "gym-subscription-membership-system": "Memberships that keep track of themselves.",
  libratrack: "Borrowing without the paper logbook.",
  "vccc-management-system": "Every delegate, one scan away.",
  "school-library-management-system": "Fines that calculate themselves.",
  securelend: "Lending with books that always balance.",
  "basic-libratrack": "A library database, kept simple.",
};
