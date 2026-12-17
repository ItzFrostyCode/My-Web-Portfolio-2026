import type { Project } from "@/types";
import { sutura } from "./sutura";
import { sscStiCollegeDavao } from "./ssc-sti-college-davao";
import { tobbieLlenadoFinancialAdvisor } from "./tobbie-llenado-financial-advisor";
import { gymSubscriptionMembershipSystem } from "./gym-subscription-membership-system";
import { libratrack } from "./libratrack";
import { vcccManagementSystem } from "./vccc-management-system";
import { schoolLibraryManagementSystem } from "./school-library-management-system";
import { securelend } from "./securelend";
import { basicLibratrack } from "./basic-libratrack";

// Display order: thesis first, then SSC, then Tobbie, then the rest.
export const allProjects: Project[] = [
  sutura,
  sscStiCollegeDavao,
  tobbieLlenadoFinancialAdvisor,
  gymSubscriptionMembershipSystem,
  libratrack,
  vcccManagementSystem,
  schoolLibraryManagementSystem,
  securelend,
  basicLibratrack,
];

export function getProjectById(id: string): Project | undefined {
  return allProjects.find((p) => p.id === id);
}

export {
  sutura,
  sscStiCollegeDavao,
  tobbieLlenadoFinancialAdvisor,
  gymSubscriptionMembershipSystem,
  libratrack,
  vcccManagementSystem,
  schoolLibraryManagementSystem,
  securelend,
  basicLibratrack,
};
